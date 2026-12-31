package sqlite

import (
	"carvanak/internal/shared/partyref"
	"context"
	"database/sql"
	"encoding/json"
	"errors"
)

type checkpoint struct {
	Local, BaseLocal, BaseShared, Shared int64
	Reviewed                             bool
	Party                                string
}
type reviewState struct {
	item    partyref.Review
	prior   checkpoint
	profile partyref.Profile
}

func localParty(ctx context.Context, tx *sql.Tx, id string) (partyref.Profile, error) {
	var p partyref.Profile
	if id == "" {
		return p, nil
	}
	var raw []byte
	err := tx.QueryRowContext(ctx, "SELECT document FROM core_plugin_data WHERE package_id=? AND version>=0", "party:"+id).Scan(&raw)
	if errors.Is(err, sql.ErrNoRows) {
		return p, nil
	}
	if err != nil {
		return p, err
	}
	if json.Unmarshal(raw, &p) != nil || p.ID != id || p.Version < 1 {
		return p, partyref.Conflict
	}
	return p, nil
}
func (d partyLinkStore) review(ctx context.Context, tx *sql.Tx, id string) (reviewState, error) {
	var s reviewState
	a, b := &s.item, &s.prior
	err := tx.QueryRowContext(ctx, "SELECT generation,local,base_local,party,link,shared,base_shared,reviewed FROM party_outbox WHERE module=? AND record=?", d.module, id).Scan(&a.Generation, &b.Local, &b.BaseLocal, &a.Party, &a.Link, &a.Shared, &b.BaseShared, &b.Reviewed)
	if errors.Is(err, sql.ErrNoRows) {
		return s, partyref.Missing
	}
	if err != nil {
		return s, err
	}
	b.Party = a.Party
	b.Shared = a.Shared
	s.profile, err = d.bind(tx).Profile(ctx, id)
	if err != nil {
		return s, err
	}
	a.ID = id
	a.Kind = s.profile.Kind
	remote, err := localParty(ctx, tx, a.Party)
	if err != nil {
		return s, err
	}
	a.Status = partyref.Classify(s.profile, remote, a.Party, b.Local != b.BaseLocal, remote.Version != b.BaseShared, b.Reviewed)
	return s, nil
}

func (d partyLinkStore) Preview(ctx context.Context, after string, revision int64) (partyref.Page, error) {
	return d.Query(ctx, partyref.Filter{After: after}, revision)
}

func (d partyLinkStore) Query(ctx context.Context, filter partyref.Filter, revision int64) (partyref.Page, error) {
	if !filter.Valid() {
		return partyref.Page{}, partyref.Conflict
	}
	page := partyref.Page{Revision: revision, Items: []partyref.Review{}}
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return page, err
	}
	defer tx.Rollback()
	var current int64
	if err = tx.QueryRowContext(ctx, "SELECT max(revision) FROM core_plugin_log").Scan(&current); err != nil {
		return page, err
	}
	if current != revision {
		return page, partyref.Conflict
	}

	// Only trusted, registered adapters supply the projection. No client input
	// is interpolated. Scan in key order and stop after the first extra match.
	stmt := `WITH profiles(id,kind,name) AS (` + d.bind(tx).profileQuery() + `)
 SELECT q.record,q.generation,q.party,q.link,q.shared,q.local<>q.base_local,
 q.base_shared,q.reviewed,p.kind,p.name,remote.document
 FROM party_outbox q JOIN profiles p ON p.id=q.record
 LEFT JOIN core_plugin_data remote ON q.party<>'' AND remote.package_id='party:'||q.party AND remote.version>=0
 WHERE q.module=? AND q.record>?`
	args := []any{d.module, filter.After}
	if filter.ID != "" {
		stmt += " AND q.record=?"
		args = append(args, filter.ID)
	}
	if filter.Party != "" {
		stmt += " AND q.party=?"
		args = append(args, filter.Party)
	}
	if filter.Kind != "" {
		stmt += " AND p.kind=?"
		args = append(args, filter.Kind)
	}
	rows, err := tx.QueryContext(ctx, stmt+" ORDER BY q.record", args...)
	if err != nil {
		return page, err
	}
	defer rows.Close()
	for rows.Next() {
		var item partyref.Review
		var local, remote partyref.Profile
		var changed, reviewed bool
		var base int64
		var raw []byte
		if err = rows.Scan(&item.ID, &item.Generation, &item.Party, &item.Link, &item.Shared, &changed, &base, &reviewed, &item.Kind, &local.Name, &raw); err != nil {
			return page, err
		}
		local.Kind = item.Kind
		if raw != nil && (json.Unmarshal(raw, &remote) != nil || remote.ID != item.Party || remote.Version < 1) {
			return page, partyref.Conflict
		}
		item.Status = partyref.Classify(local, remote, item.Party, changed, remote.Version != base, reviewed)
		if filter.Status != "" && item.Status != filter.Status {
			continue
		}
		if len(page.Items) == 50 {
			page.Next = page.Items[49].ID
			break
		}
		if filter.Compare {
			item.Comparison = &partyref.Comparison{Local: local.Name, Official: remote.Name, SharedKind: remote.Kind, LocalChanged: changed, SharedChanged: remote.Version != base}
		}
		page.Items = append(page.Items, item)
	}
	return page, rows.Err()
}

func (d partyLinkStore) Decide(ctx context.Context, owner [32]byte, c partyref.Decision, creator partyref.Creator) (partyref.Review, error) {
	var zero partyref.Review
	raw, err := json.Marshal(c)
	if err != nil {
		return zero, err
	}
	// Prepare via the signed provider before acquiring the store's only connection.
	// Preparation has no side effects. Recheck all versions inside the transaction.
	var staged partyref.Write
	if c.Action == "create" {
		p, err := d.Profile(ctx, c.ID)
		if err != nil {
			return zero, err
		}
		staged, err = creator.Prepare(ctx, partyref.Write{Module: d.module, Kind: p.Kind, Revision: c.Revision}, "auto", p.Name)
		if err != nil {
			return zero, err
		}
		if staged.Party == "" || len(staged.Document) == 0 {
			return zero, partyref.Unavailable
		}
	}
	tx, err := d.BeginTx(ctx, nil)
	if err != nil {
		return zero, err
	}
	defer tx.Rollback()
	var valid bool
	if err = tx.QueryRowContext(ctx, "SELECT EXISTS(SELECT 1 FROM identity_sessions WHERE hash=? AND expires>unixepoch()) AND (SELECT max(revision) FROM core_plugin_log)=?", owner[:], c.Revision).Scan(&valid); err != nil {
		return zero, err
	}
	if !valid {
		return zero, partyref.Conflict
	}
	var result, command string
	err = tx.QueryRowContext(ctx, "SELECT command,result FROM party_decisions WHERE module=? AND request=?", d.module, c.Request).Scan(&command, &result)
	if err == nil {
		var cached partyref.Review
		if command != string(raw) || json.Unmarshal([]byte(result), &cached) != nil {
			return zero, partyref.Conflict
		}
		return cached, nil
	}
	if !errors.Is(err, sql.ErrNoRows) {
		return zero, err
	}
	s, err := d.review(ctx, tx, c.ID)
	if err != nil {
		return zero, err
	}
	if s.item.Generation != c.Generation {
		return zero, partyref.Conflict
	}
	restore := s.prior
	restore.BaseLocal, restore.BaseShared, restore.Reviewed = s.prior.Local, s.item.Shared, true
	target := s.item.Party
	switch c.Action {
	case "keep":
		if s.item.Status == "broken" {
			return zero, partyref.Conflict
		}
	case "detach":
		if target == "" {
			return zero, partyref.Conflict
		}
		target = ""
	case "link", "create":
		if target != "" {
			return zero, partyref.Conflict
		}
		target = c.Party
		if c.Action == "create" {
			target = staged.Party
			if _, err = tx.ExecContext(ctx, "INSERT INTO core_plugin_data(package_id,document) VALUES(?,?)", "party:"+target, []byte(staged.Document)); err != nil {
				return zero, err
			}
		}
		p, err := localParty(ctx, tx, target)
		if err != nil {
			return zero, err
		}
		if p.ID == "" || p.Kind != s.item.Kind || c.Action == "link" && p.Version != c.Version || c.Action == "create" && (p.Version != 1 || staged.Kind != s.item.Kind) {
			return zero, partyref.Conflict
		}
	case "undo":
		var prior string
		err = tx.QueryRowContext(ctx, "SELECT prior,result FROM party_decisions WHERE module=? AND request=?", d.module, c.Undo).Scan(&prior, &result)
		var prev partyref.Review
		if err != nil || json.Unmarshal([]byte(result), &prev) != nil || prev != s.item || json.Unmarshal([]byte(prior), &restore) != nil {
			return zero, partyref.Conflict
		}
		target = restore.Party
		if target != "" && target != s.item.Party {
			p, err := localParty(ctx, tx, target)
			if err != nil {
				return zero, err
			}
			if p.ID == "" || p.Kind != s.item.Kind || p.Version != restore.Shared {
				return zero, partyref.Conflict
			}
		}
	default:
		return zero, partyref.Conflict
	}
	if target != s.item.Party {
		_, err = tx.ExecContext(ctx, "INSERT INTO module_party_events(module,record,party,version,request,actor) VALUES(?,?,?,?,?,'owner')", d.module, c.ID, target, s.item.Link+1, c.Request)
		if err != nil {
			return zero, partyref.Conflict
		}
	}
	if target == s.item.Party || c.Action == "undo" {
		_, err = tx.ExecContext(ctx, "UPDATE party_outbox SET generation=generation+1,base_local=?,base_shared=?,reviewed=? WHERE module=? AND record=?", restore.BaseLocal, restore.BaseShared, restore.Reviewed, d.module, c.ID)
		if err != nil {
			return zero, err
		}
	}
	next, err := d.review(ctx, tx, c.ID)
	if err != nil {
		return zero, err
	}
	prior, _ := json.Marshal(s.prior)
	out, _ := json.Marshal(next.item)
	_, err = tx.ExecContext(ctx, "INSERT INTO party_decisions(request,module,command,prior,result) VALUES(?,?,?,?,?)", c.Request, d.module, string(raw), string(prior), string(out))
	if err != nil {
		return zero, partyref.Conflict
	}
	return next.item, tx.Commit()
}

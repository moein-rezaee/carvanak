package sqlite

import (
	"database/sql"
)

// Transactional, coalescing outbox. Only the latest generation per consumer
// record is needed: the source of truth is always read again before applying.
func reconcileSchema(tx *sql.Tx) error {
	_, err := tx.Exec(`
CREATE TABLE IF NOT EXISTS party_outbox (
 module TEXT NOT NULL, record TEXT NOT NULL, generation INTEGER NOT NULL DEFAULT 1,
 local INTEGER NOT NULL DEFAULT 1, base_local INTEGER NOT NULL DEFAULT 0,
 party TEXT NOT NULL DEFAULT '', link INTEGER NOT NULL DEFAULT 0,
 shared INTEGER NOT NULL DEFAULT 0, base_shared INTEGER NOT NULL DEFAULT 0,
 reviewed INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(module,record));
CREATE INDEX IF NOT EXISTS party_pending_by_person ON party_outbox(party) WHERE party<>'';
CREATE TABLE IF NOT EXISTS party_decisions(
 request TEXT PRIMARY KEY, module TEXT NOT NULL, command TEXT NOT NULL,
 prior TEXT NOT NULL, result TEXT NOT NULL, created INTEGER NOT NULL DEFAULT(unixepoch()));
CREATE TRIGGER IF NOT EXISTS party_link_outbox AFTER INSERT ON module_party_events BEGIN
 UPDATE party_outbox SET generation=generation+1, party=NEW.party,link=NEW.version,
 base_local=local, reviewed=1, shared=coalesce((SELECT json_extract(CAST(document AS TEXT),'$.version')
 FROM core_plugin_data WHERE package_id='party:'||NEW.party AND version>=0),0)
 WHERE module=NEW.module AND record=NEW.record;
 UPDATE party_outbox SET base_shared=shared WHERE module=NEW.module AND record=NEW.record;
END;
CREATE TRIGGER IF NOT EXISTS party_profile_outbox AFTER UPDATE ON core_plugin_data
 WHEN NEW.package_id GLOB 'party:*' BEGIN
 UPDATE party_outbox SET generation=generation+1, shared=CASE WHEN NEW.version<0 THEN 0
 ELSE coalesce(json_extract(CAST(NEW.document AS TEXT),'$.version'),0) END
 WHERE party<>'' AND party=substr(NEW.package_id,7);
END;`)
	if err != nil {
		return err
	}
	for _, module := range ReferenceConsumers() {
		source := referenceOwners[module](tx)
		if err = source.installOutbox(); err != nil {
			return err
		}
	}
	// Preserve historical links without treating the migration as a new decision.
	_, err = tx.Exec(`UPDATE party_outbox AS q SET (party,link,reviewed,base_local,shared,base_shared)=(
 SELECT e.party,e.version,1,q.local,coalesce(json_extract(CAST(p.document AS TEXT),'$.version'),0),
 coalesce(json_extract(CAST(p.document AS TEXT),'$.version'),0)
 FROM module_party_events e LEFT JOIN core_plugin_data p ON p.package_id='party:'||e.party AND p.version>=0
 WHERE e.module=q.module AND e.record=q.record ORDER BY e.version DESC LIMIT 1)
 WHERE link=0 AND EXISTS(SELECT 1 FROM module_party_events e WHERE e.module=q.module AND e.record=q.record)`)
	return err
}

package sqlite

import (
	"database/sql"
	"errors"
	"path/filepath"
	"testing"
)

func TestModuleStepRollback(t *testing.T) {
	path := filepath.Join(t.TempDir(), "copy.db")
	enabled := func(id string) bool { return id == "identity" }
	step := ModuleMigration{"probe.initial", func(tx *sql.Tx) error {
		_, err := tx.Exec("CREATE TABLE probe_data(n INTEGER); INSERT INTO probe_data VALUES(3)")
		return err
	}}
	stop := errors.New("stop")
	if _, err := OpenEnabled(path, enabled, step, ModuleMigration{"probe.fail", func(*sql.Tx) error { return stop }}); !errors.Is(err, stop) {
		t.Fatal(err)
	}
	for i, plan := range [][]ModuleMigration{{step}, nil, {step}} {
		db, err := OpenEnabled(path, enabled, plan...)
		if err != nil {
			t.Fatal(err)
		}
		if i == 0 {
			if _, err = db.Exec("UPDATE probe_data SET n=5"); err != nil {
				t.Fatal(err)
			}
		}
		var n int
		if err = db.QueryRow("SELECT n FROM probe_data").Scan(&n); err != nil || n != 5 {
			t.Fatal(n, err)
		}
		db.Close()
	}
}

// Compatibility entry for already assembled offline releases.
package main

import (
	"carvanak/cmd/internal/plugindev"
	"log"
	"os"
)

func main() {
	if len(os.Args) != 4 {
		log.Fatal("usage: pack-plugin key.seed directory output.zip")
	}
	_, err := os.Stat(os.Args[1])
	key, err := plugindev.Seed(os.Args[1], os.IsNotExist(err))
	if err != nil {
		log.Fatal(err)
	}
	raw, err := plugindev.Archive(os.Args[2], key)
	if err != nil {
		log.Fatal(err)
	}
	if err = plugindev.Publish(os.Args[3], raw, key); err != nil {
		log.Fatal(err)
	}
}

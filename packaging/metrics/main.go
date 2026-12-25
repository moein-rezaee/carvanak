package main

import (
	"fmt"
	"os"
	"strings"
)

func get(path, key string) string {
	b, e := os.ReadFile(path)
	if e != nil {
		panic(e)
	}
	for _, l := range strings.Split(string(b), "\n") {
		f := strings.Fields(l)
		if len(f) > 1 && f[0] == key {
			return f[1]
		}
	}
	panic(key)
}
func main() {
	_, e := os.Stat("/data/setup.key")
	fmt.Println(get("/proc/1/status", "VmRSS:"), get("/sys/fs/cgroup/cpu.stat", "usage_usec"), get("/proc/1/status", "VmHWM:"), os.IsNotExist(e))
}

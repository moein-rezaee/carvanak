// Keep the desktop review queue and the repeatable browser suite in sync.
const fs = require("node:fs")
const assert = require("node:assert/strict")
const path = require("node:path")
const read = file => fs.readFileSync(path.resolve(__dirname, file), "utf8")
const rows = file => read("../../docs/"+file+".md").split("\n")
  .filter(line => /^\|[DHC]\d{2}(?:\.\d+)?\|/.test(line))
  .map(line => line.split("|").slice(1,4))
const controls = rows("admin-checklist")
const queue = rows("desktop-review-614")
const required = ["D01","D02","D03","D04","D05","H01.1","H01.2","H01.3","H01.4","H01.5","H01.6","H01.7","H02.1","H02.2","H02.3","C01.1","C01.2","C01.3","C01.4"]
const suite = read("desktop-audit.sh").match(/for name in (.+); do/)[1].split(" ")
for (const id of required) {
  const match = list => list.filter(row => row[0]===id)
  assert.equal(match(controls).length,1,id+" checklist")
  assert.equal(match(queue).length,1,id+" review")
  const [,state,criteria] = match(queue)[0]
  assert.ok(state.trim() && criteria.trim(),id)
  for(const test of match(controls)[0][2].split(" و ")){
    assert.ok(suite.includes(test),id+" missing test "+test)
    fs.accessSync(path.join(__dirname,test+"-check.cjs"))
  }
}
console.log("Desktop review coverage",required.length)

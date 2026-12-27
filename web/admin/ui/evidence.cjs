// Browser responses only. APIRequestContext setup/cleanup never counts.
module.exports = (page) => {
  const file = process.env.ADMIN_EVIDENCE
  if (!file) return
  const fs = require('node:fs')
  const checks = JSON.parse(fs.readFileSync(process.env.ADMIN_CHECKS))
  page.on('response', r => {
    const method = r.request().method().toLowerCase()
    if (!r.ok() || method === 'get') return
    const path = new URL(r.url()).pathname
    for (const {key} of checks) {
      const [verb,route] = key.split(' ')
      if (verb===method && new RegExp('^(?:/v1/api|/api/v1)?'+route.replace(/\{\w+\}/g,'[^/]+')+'$').test(path))
        fs.appendFileSync(file, key+'\n')
    }
  })
}

if (require.main === module) {
  const fs = require('node:fs')
  const expected = new Set(JSON.parse(fs.readFileSync(process.argv[2])).map(x=>x.key))
  const seen = new Set(fs.readFileSync(process.argv[3],'utf8').trim().split('\n'))
  const missing = [...expected].filter(key=>!seen.has(key))
  console.log(expected.size-missing.length, '/', expected.size)
  if (missing.length || expected.size !== 94) {
    console.error(missing)
    process.exitCode = 1
  }
}

// Only dispose directories allocated by this process. Never accept a data path.
const fs = require("node:fs");
const { once } = require("node:events");
const path = require("node:path");

module.exports = function testShop() {
  const root = "bin/tmp/shops";
  fs.mkdirSync(root, { recursive: true, mode: 0o700 });
  const dir = fs.mkdtempSync(path.join(root, "test-shop-"));
  async function dispose(server, browser) {
    try {
      await browser?.close();
    } finally {
      if (server?.pid && server.exitCode === null && !server.signalCode) {
        const exited = once(server, "exit");
        server.kill("SIGTERM");
        await exited;
      }
      for (const name of fs.readdirSync(dir)) {
        if (!/\.(png|pdf)$/.test(name)) continue;
        const evidence = path.join("bin/review-evidence", path.basename(dir));
        fs.mkdirSync(evidence, { recursive: true });
        fs.renameSync(path.join(dir, name), path.join(evidence, name));
      }
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
  return { dir, dispose };
};

const { spawn } = require("node:child_process");
const fs = require("node:fs");
fs.mkdirSync("cypress/logs", { recursive: true });
const log = fs.createWriteStream("cypress/logs/runner-" + Date.now() + ".log");
const child = spawn(
  process.execPath,
  [require("node:path").resolve("node_modules/.bin/cypress"), "run", ...process.argv.slice(2)],
  { stdio: ["inherit", "pipe", "pipe"] },
);
for (const stream of [child.stdout, child.stderr])
  stream.on("data", (data) => {
    process.stdout.write(data);
    log.write(data);
  });
child.on("close", (code) =>
  log.end(() => {
    process.exitCode = code ?? 1;
  }),
);

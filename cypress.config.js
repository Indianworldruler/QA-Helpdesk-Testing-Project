const { defineConfig } = require("cypress");
const fs = require("node:fs"),
  path = require("node:path");
const run = new Date().toISOString().replace(/[:.]/g, "-") + "-" + process.pid;
const out = (kind) => path.resolve("cypress", kind, run);
const xml = (s) =>
  String(s ?? "").replace(
    /[<>&"']/g,
    (c) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&apos;",
      })[c],
  );
module.exports = defineConfig({
  video: false,
  trashAssetsBeforeRuns: false,
  screenshotOnRunFailure: true,
  viewportWidth: 1280,
  viewportHeight: 800,
  experimentalInteractiveRunEvents: true,
  e2e: {
    testIsolation: false,
    baseUrl: "http://127.0.0.1:8000/docs/",
    setupNodeEvents(on, config) {
      const specs = new Map();
      for (const k of ["reports", "logs"])
        fs.mkdirSync(out(k), { recursive: true });
      for (const k of ["passed", "failed"])
        fs.mkdirSync(path.resolve("cypress/screenshots", k, run), {
          recursive: true,
        });
      on("after:screenshot", (shot) => {
        const kind = shot.path.includes("(failed)") ? "failed" : "passed";
        const dest = path.resolve(
          "cypress/screenshots",
          kind,
          run,
          path.basename(shot.path),
        );
        fs.renameSync(shot.path, dest);
        return { path: dest };
      });
      on("after:spec", (spec, result) => {
        if (!result) return;
        specs.set(
          spec.relative,
          (result.tests || []).map((t) => ({
            ...t,
            specSeconds: result.stats.duration / 1000,
          })),
        );
        const rows = [...specs.values()].flat();
        const title = (t) => t.title.at(-1),
          seconds = (t) => t.specSeconds;
        const failure = (t) =>
          t.displayError ||
          t.attempts.at(-1)?.error?.message ||
          "Runner did not complete this case";
        const cases = rows
          .map(
            (t) =>
              '<testcase classname="QA Helpdesk.Cypress" name="' +
              xml(title(t)) +
              '" time="' +
              seconds(t) +
              '">' +
              (t.state === "passed"
                ? ""
                : t.state === "failed"
                  ? "<failure>" + xml(failure(t)) + "</failure>"
                  : "<skipped/>") +
              "</testcase>",
          )
          .join("");
        const failed = rows.filter((t) => t.state === "failed").length,
          skipped = rows.filter(
            (t) => !["passed", "failed"].includes(t.state),
          ).length;
        fs.writeFileSync(
          path.join(out("reports"), "junit.xml"),
          '<testsuite name="Cypress" tests="' +
            rows.length +
            '" failures="' +
            failed +
            '" skipped="' +
            skipped +
            '">' +
            cases +
            "</testsuite>",
        );
        fs.writeFileSync(
          path.join(out("reports"), "index.html"),
          '<!doctype html><meta charset="utf-8"><title>QA Helpdesk | Cypress</title><style>body{font:16px system-ui;margin:5%;color:#132f54}table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:12px;border-bottom:1px solid #ccd7e5}pre{white-space:pre-wrap}</style><h1>QA Helpdesk · Cypress</h1><p>' +
            xml(run) +
            " · " +
            rows.length +
            " tests · " +
            failed +
            " failed · " +
            skipped +
            " skipped</p><table><tr><th>Case and testing type</th><th>Result</th><th>Spec seconds</th></tr>" +
            rows
              .map(
                (t) =>
                  "<tr><td>" +
                  xml(title(t)) +
                  (t.state === "failed"
                    ? "<pre>" + xml(failure(t)) + "</pre>"
                    : "") +
                  "</td><td>" +
                  xml(t.state) +
                  "</td><td>" +
                  seconds(t) +
                  "</td></tr>",
              )
              .join("") +
            "</table>",
        );
        fs.appendFileSync(
          path.join(out("logs"), "execution.log"),
          new Date().toISOString() +
            " " +
            spec.relative +
            "\n" +
            result.tests
              .map(
                (t) =>
                  title(t) +
                  " " +
                  t.state +
                  (t.state === "failed" ? " " + failure(t) : ""),
              )
              .join("\n") +
            "\n",
        );
      });
      return config;
    },
  },
});

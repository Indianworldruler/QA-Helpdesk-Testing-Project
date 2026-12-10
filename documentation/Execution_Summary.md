# Execution summary

**QA Helpdesk – Support Ticket Management System**  
**Author:** Parth Sahani

| Suite | Discovered and run | Passed | Failed | Skipped |
|---|---:|---:|---:|---:|
| Cypress 14.5.4, headless Electron | 5 | 5 | 0 | 0 |
| Selenium 4.38.0, TestNG, headless Chrome | 6 | 6 | 0 | 0 |
| Total | 11 | 11 | 0 | 0 |

The recorded runs used a fresh source extraction, the locked npm dependencies, JDK 21, Maven 3.9.9 and a local static target under /qa-helpdesk/. Chrome for Testing headless shell and its matching ChromeDriver were explicitly selected for this restricted Linux environment. The default Mac configuration uses installed Chrome and Selenium Manager. All twelve HTML files and the local styles and modules were served under the repository-style path.

## Evidence in this ZIP

- verification/cypress/reports/ contains the HTML and JUnit XML from the five-spec run. verification/cypress/screenshots/passed/ contains five screenshots. The execution and terminal logs are under verification/cypress/logs/.
- verification/selenium-tests/reports/ contains the ExtentReports HTML and its offline Spark assets. The six relative screenshot links resolve to verification/selenium-tests/screenshots/passed/. The Log4j2 output is in verification/selenium-tests/logs/. TEST-TestSuite.xml records the six passing tests.
- ../screenshots/website/ contains three independent Chrome captures of the home page, normal-user queue and administrator dashboard. These captures show a walkthrough dataset; the automated suite initialises its own fixtures.
- Separate reporter diagnostics targeted an incomplete temporary static directory, using existing single-case selectors. Both runners returned failure and wrote an actual failed screenshot. This exercised failure handling separately from the eleven application outcomes above.

## Additional inspection

The browser walkthrough verified signup and persistence, invalid login, ticket creation, view details, ownership, search, combined filters, clearing filters, administrator status update and persistence, recalculated totals, the registered-user directory, cancellation of deletion and the home page at mobile width. No browser page errors or failed resource responses were observed during that walkthrough.

Groovy parsed the Jenkinsfile successfully. Its temporary static target was started separately and served every deployable file byte-for-byte. The ten declared stages and the XML/report archive paths were checked against the actual outputs. A live Jenkins build, public GitHub Pages deployment and macOS ARM64 execution remain unverified. JMeter performance testing is reserved for Parth's separate 500-user exercise.

## Error analysis

During setup the standard Linux desktop Chrome binary could not create its required local socket. The matching headless shell supported the WebDriver run. The direct Cypress binary download was unavailable; the matching official Cypress distribution and a virtual display were used. A runner error exposed an unexported CLI path, which was corrected and checked with a clean npm installation. Selenium emitted a Chrome DevTools Protocol version warning for the newer browser. The six WebDriver cases completed successfully. No performance or production-security conclusions are drawn from these functional runs.

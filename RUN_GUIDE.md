# Run guide · QA Helpdesk

## 1. Extract and open

Save the ZIP to Downloads. In Finder, double-click it once. The folder containing README.md, Jenkinsfile and docs should be named QA_Helpdesk_Testing_Project. In VS Code select **File → Open Folder** and choose that folder. If Finder adds a suffix, substitute your extracted folder name below.

**Terminal convention for every command below.** Each row names its session. A is standalone macOS Terminal for the temporary static site. B and C are separate VS Code integrated terminals for Cypress and Selenium. D is standalone macOS Terminal for Jenkins. Use a normal macOS shell with your usual PATH, without a project virtual environment. Each row gives its starting directory, exact command and expected outcome. Keep A running throughout local browser and automation checks. B and C run sequentially.

| Session | Start in | Command | Expected outcome |
|---|---|---|---|
| A | Any directory | `cd "$HOME/Downloads/QA_Helpdesk_Testing_Project"` | Shell enters project root |
| B | Any directory | `cd "$HOME/Downloads/QA_Helpdesk_Testing_Project"` | Root containing package.json |
| C | Any directory | `cd "$HOME/Downloads/QA_Helpdesk_Testing_Project/selenium-tests"` | Maven project containing pom.xml |

## 2. Verify the tools

| Session | Directory | Command | Expected outcome |
|---|---|---|---|
| B | Project root | `git --version` | Installed Git version |
| B | Project root | `node -v && npm -v` | Node and npm versions. Node 22 LTS is a suitable choice for the pinned Cypress release |
| A | Project root | `python3 --version` | Python 3 for temporary static hosting |
| C | selenium-tests | `/usr/libexec/java_home -V` | List of installed JDKs |
| C | selenium-tests | `echo "$JAVA_HOME"` | Selected JDK path, or blank if not set |
| C | selenium-tests | `export JAVA_HOME="$(/usr/libexec/java_home -v 21+)" && export PATH="$JAVA_HOME/bin:$PATH"` | Selects an installed JDK 21 or newer for this shell |
| C | selenium-tests | `java -version && javac -version && mvn -version` | Compiler present, Maven reports a compatible JDK (21 or newer) |
| C | selenium-tests | `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --version` | Installed Chrome version |
| C | selenium-tests | `mvn dependency:tree` | Lists selenium-java, TestNG, Log4j2 and ExtentReports with their transitive dependencies |
| C | selenium-tests | `mvn test-compile` | Java test code compiles |

If Git is missing, install the Apple Command Line Tools (B, root, `xcode-select --install`; expect an installation dialogue). Install missing tools only. For Node use the official macOS ARM64 Node 22 installer, which includes npm. For Java choose an ARM64 JDK 21 from Eclipse Adoptium. Chrome and Python provide macOS installers on their official download pages. For Maven, reuse your extracted Apache Maven binary and add its bin directory to PATH. If your existing manual install is under ~/opt/apache-maven-3.10.1, run in C, selenium-tests, `export PATH="$HOME/opt/apache-maven-3.10.1/bin:$PATH"`; then repeat the version check. If absent, extract the Apache Maven 3.9.x binary archive and use its actual bin directory instead. Maven downloads all Java test libraries. Internet access is needed for initial downloads and driver resolution.

## 3. Start the static site

| Session | Directory | Command | Expected outcome |
|---|---|---|---|
| A | Project root | `python3 -m http.server 8000 --bind 127.0.0.1` | Static file server stays open on port 8000 |

Open **http://127.0.0.1:8000/docs/** in Chrome. Use the same host, port and directory throughout. On first admin login the dashboard shows 4 total, 2 open, 1 in progress, 1 resolved and 2 registered normal users. Refresh to verify the totals stay stable. A normal user named user owns HD-1001, HD-1002 and HD-1003. Use a separate browser profile if you want a clean manual run. To intentionally restore the seed in this project only, use Chrome DevTools → Console in the site tab and run `(await import('./js/storage.js')).reset(); location.href='login.html'`. This discards this project's locally entered data.

## 4. Manual walkthrough

Follow the eleven rows in documentation/Test_Case_Documentation.xlsx. The preconditions, data, actions and expected result are given for every row. Use a fresh profile or reset before each case if an earlier edit or deletion changed its fixture. To check administrator status updates, open a ticket from Manage tickets, select Resolved, save and reload. The new status survives the reload and the dashboard count adjusts. Logging in to a different browser starts a separate dataset.

## 5. Cypress

| Session | Directory | Command | Expected outcome |
|---|---|---|---|
| B | Project root | `npm ci` | Installs the exact locked test dependencies |
| B | Project root | `npx cypress install && npx cypress verify` | Downloads the matching ARM64 binary if missing and verifies startup |
| B | Project root | `npx cypress version` | Prints package and binary versions |
| B | Project root | `npm run cy:open` | Select E2E testing, Chrome, then a spec to watch it interactively |
| B | Project root | `npm run cy:run` | Executes all five headless cases and logs runner output |
| B | Project root | `npm run cy:run -- --spec cypress/e2e/TC-05.cy.js` | Runs only TC-05; substitute TC-01, TC-03, TC-06 or TC-09 for another case |
| B | Project root | `npm run cy:run -- --headed --browser chrome --env demoMs=350` | Runs a visible Chrome demonstration, pacing clicks |
| B | Project root | `open "$(ls -td cypress/reports/*/ | head -1)index.html"` | Opens the latest generated HTML report |

Close Cypress GUI before starting another suite. In Finder open cypress/reports/&lt;run&gt;/ for HTML and JUnit XML, cypress/screenshots/passed/ and failed/ for evidence, and cypress/logs/ for logs. Output directories are created during execution. A failure before the runner starts can produce only a runner log. Use headless run mode for the assessed evidence.

## 6. Selenium

| Session | Directory | Command | Expected outcome |
|---|---|---|---|
| C | selenium-tests | `mvn test` | Six independent TestNG cases in headless Chrome |
| C | selenium-tests | `mvn test -Dheadless=false -DdemoMs=350` | Headed Chrome with a short pause before clicks |
| C | selenium-tests | `mvn test '-Dtest=HelpdeskTest#tc07'` | Executes only TC-07. Other method suffixes are 02, 04, 08, 10 and 11 |
| C | selenium-tests | `open "$(ls -td reports/*/ | head -1)ExtentReport.html"` | Opens the latest Spark report |

The pom uses Selenium Manager for driver discovery. Keep Chrome installed in its usual application directory. Each method opens a new profile and closes it after evidence capture. In selenium-tests, inspect reports/&lt;run&gt;/, screenshots/{passed,failed}/&lt;run&gt;/, logs/&lt;run&gt;/selenium-execution.log and target/surefire-reports/TEST-*.xml. Preserve the complete report and screenshot directory tree when sharing HTML. Use the Jenkins archive or copy the XML before another Maven run replaces the current Surefire output.

## 7. Deploy to GitHub Pages

1. Create a GitHub repository. A public repository is suitable for GitHub Free.
2. In VS Code open Source Control, initialise the extracted project as a repository, stage the project files, commit and publish to your GitHub repository. Alternatively upload the extracted files via GitHub. Confirm docs/index.html, docs/.nojekyll, Jenkinsfile and README.md sit at the indicated paths on main. Uploading only the ZIP will not publish the site.
3. In the repository open **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, select **main** and **/docs**, then **Save**.
4. Wait for the Pages deployment to finish. Open the address shown by GitHub, normally https://USERNAME.github.io/REPOSITORY/. Open login.html directly, refresh and use both accounts. Repeat the manual workbook steps in that browser. Stop A with Control-C and reopen the published address to confirm independent hosting.
5. To execute automation against the published copy, replace USERNAME and REPOSITORY in the two commands below.

| Session | Directory | Command | Expected outcome |
|---|---|---|---|
| B | Project root | `CYPRESS_BASE_URL="https://USERNAME.github.io/REPOSITORY/" npm run cy:run` | Five Cypress cases target Pages |
| C | selenium-tests | `mvn test -DbaseUrl="https://USERNAME.github.io/REPOSITORY/"` | Six Selenium cases target Pages |

## 8. Jenkins

Open jenkins/SETUP_GUIDE.md for the WAR launch, required plugins, PATH, Pipeline from SCM settings, sequential test stages, build results and archives.

## 9. Troubleshooting

| Symptom | Check or correction |
|---|---|
| Blank page or JavaScript error | Serve over HTTP. Check Console and Network for the first failed module. Deploy complete docs folder, preserving case and relative paths. |
| Data missing or session lost | Use the same browser profile, origin and path. Private browsing and cleared storage can remove data. Login state belongs to the current tab. |
| Pages 404 or assets missing | Check branch, /docs, index.html and deployment status. Include repository name in the URL and use the exact HTML filename. |
| Cypress binary absent | Use the install and verify row. Check available disk space, network access to the official binary host and matching ARM64 Node. |
| Cypress assertion fails | Read HTML and runner log, open failed screenshot, confirm base URL, then rerun only the affected spec. |
| Selenium timeout or driver startup failure | Check base URL manually, Java/Chrome versions and network permissions for Selenium Manager. Remove incompatible manually pinned ChromeDriver from PATH. |
| Maven unavailable or release 21 unsupported | Check JAVA_HOME, javac and Maven's own Java home in C. Reuse the existing manual Maven path. |
| Extent report or screenshot missing | Run from selenium-tests and inspect the newest timestamped folders. Check writable paths and logs. A driver startup failure cannot yield a browser screenshot. Copy sibling screenshots and spark assets with HTML. |
| Jenkins PATH or build failure | Use jenkins/SETUP_GUIDE.md. Read the first failing stage and its Console Output. Check the agent user's own tool versions, Chrome access and write permissions. |

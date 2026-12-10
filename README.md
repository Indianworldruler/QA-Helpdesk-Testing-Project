# QA Helpdesk – Support Ticket Management System

**Author:** Parth Sahani  
**Project:** End-to-end software testing using Selenium, Cypress, Apache JMeter and Jenkins  
**Repository:** [QA-Helpdesk-Testing-Project](https://github.com/Indianworldruler/QA-Helpdesk-Testing-Project)  
**Website:** [GitHub Pages – QA Helpdesk](https://indianworldruler.github.io/QA-Helpdesk-Testing-Project/) (available once Pages deployment is enabled)

## Index / Table of Contents

1. [Project overview](#1-project-overview)
2. [Website functionality and architecture](#2-website-functionality-and-architecture)
3. [Finalised test cases](#3-finalised-test-cases)
4. [Project folder structure](#4-project-folder-structure)
5. [Prerequisites and installation](#5-prerequisites-and-installation)
6. [Download and open the project](#6-download-and-open-the-project)
7. [Open and run the website](#7-open-and-run-the-website)
8. [Selenium testing](#8-selenium-testing)
9. [Cypress testing](#9-cypress-testing)
10. [Apache JMeter – 500-user load testing](#10-apache-jmeter--500-user-load-testing)
11. [Jenkins CI pipeline](#11-jenkins-ci-pipeline)
12. [Saved testing evidence and results](#12-saved-testing-evidence-and-results)
13. [Deploy the website to GitHub Pages](#13-deploy-the-website-to-github-pages)
14. [Troubleshooting](#14-troubleshooting)
15. [Stopping the tools safely](#15-stopping-the-tools-safely)
16. [Project limitations and conclusion](#16-project-limitations-and-conclusion)

---

## 1. Project overview

QA Helpdesk is an academic support ticket management website designed to demonstrate functional testing, positive and negative testing, authentication, client-side authorisation, CRUD operations, HTTP performance testing and continuous integration.

Normal users can register, log in and manage their own support tickets. Administrators can view registered users, manage the ticket queue, change ticket statuses and delete tickets. The website is intentionally lightweight and can be hosted entirely on GitHub Pages.

| Tool | Purpose | Recorded outcome |
|---|---|---|
| Selenium WebDriver | Java browser automation using TestNG and Page Object Model | 6/6 passed |
| Cypress | JavaScript end-to-end browser testing | 5/5 passed |
| Apache JMeter 5.6.3 | Local HTTP load testing with 500 virtual users | 2,500/2,500 requests succeeded |
| Jenkins | Automated checkout, setup, execution, reporting and artifact archiving | Build #1: SUCCESS; 11/11 passed |

These are recorded results from completed runs, not a guarantee of identical performance or success on every machine. New executions generate their own evidence.

## 2. Website functionality and architecture

### Technology stack

| Component | Technology |
|---|---|
| Website | HTML5, CSS3, vanilla JavaScript (ES modules) |
| Data persistence | Browser localStorage, structured JSON |
| Session management | Browser sessionStorage |
| Hosting | GitHub Pages, static files in `docs/` |
| Selenium | Selenium Java 4.38.0, TestNG 7.10.2, Maven |
| Selenium reporting | ExtentReports 5.1.2 (ExtentSparkReporter) |
| Selenium logging | Log4j2 2.25.2 |
| Cypress | 16.5.1, npm, JavaScript |
| Load testing | Apache JMeter 5.6.3 |
| Continuous integration | Jenkins (verified run used 2.580.2) |

```mermaid
flowchart TD
    U[Administrator / Normal user] --> W[Static website: HTML, CSS, JavaScript]
    W --> D[localStorage: users and tickets]
    W --> S[sessionStorage: login session]
    C[Cypress: 5 cases] --> W
    T[Selenium: 6 cases] --> W
    J[Jenkins pipeline] --> C
    J --> T
    J --> R[JUnit results, HTML reports, logs and screenshots]
    M[JMeter: 500 virtual users] --> H[Local static HTTP file server]
    H --> W
```

There is **no application backend server, `server.js`, Express, external database, Firebase or Supabase**. Node.js is used for Cypress, Java and Maven are used for test automation, and Python provides temporary static-file hosting for local testing only. None of these needs to be running on the visitor's computer for the published GitHub Pages website.

### Website features

| Normal user | Administrator |
|---|---|
| Sign up and log in | Log in and view administrator dashboard |
| View personal dashboard | View all tickets and registered users |
| Create, view and edit own tickets | Update ticket statuses and delete tickets |
| Search and filter tickets | Search and filter the ticket queue |
| Log out | Log out |

Tickets include an ID, subject, description, category, priority, status and owner. Priorities are Low, Medium and High; statuses are Open, In Progress and Resolved. The default dataset contains four tickets across two normal users. Registration always creates a normal-user account.

### Demonstration credentials

| Role | Username | Password |
|---|---|---|
| Administrator | `admin` | `Admin@123` |
| Normal user | `user` | `User@123` |

These credentials are fictional and intentionally visible for academic testing. Do not enter real passwords or personal information. Login and authorisation are client-side simulations, not production security. Data belongs to the current browser/origin and project path; it is not synchronised across devices. Tickets survive page reloads and logout, while login sessions are scoped to the browser tab.

## 3. Finalised test cases

The following 11 functional automation test cases are preserved exactly as finalised.

| Test ID | Test case | Testing type | Tool |
|---|---|---|---|
| TC-01 | New user registration | Functional | Cypress |
| TC-02 | Valid user login | Positive | Selenium |
| TC-03 | Invalid user login | Negative | Cypress |
| TC-04 | Administrator login | Authentication | Selenium |
| TC-05 | Create support ticket | CRUD – Create | Cypress |
| TC-06 | View support ticket | CRUD – Read | Cypress |
| TC-07 | Edit support ticket | CRUD – Update | Selenium |
| TC-08 | Delete support ticket | CRUD – Delete | Selenium |
| TC-09 | Search and filter tickets | Functional | Cypress |
| TC-10 | Restrict unauthorised admin access | Authorisation | Selenium |
| TC-11 | Logout and session validation | Functional | Selenium |

TC-10 checks client-side access restrictions, and TC-11 checks session clearing and protected-page redirects for both roles. A negative test passes when the application correctly rejects invalid credentials or unauthorised access. JMeter is a separate performance workload; Jenkins reruns the same eleven tests and does not introduce additional functional cases.

## 4. Project folder structure

```text
QA-Helpdesk-Testing-Project/
├── README.md
├── RUN_GUIDE.md
├── Jenkinsfile
├── .gitignore
├── package.json
├── package-lock.json
├── cypress.config.js
├── QA_Helpdesk_Load_Test.jmx
├── docs/
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── about.html
│   ├── user-dashboard.html
│   ├── admin-dashboard.html
│   ├── create-ticket.html
│   ├── tickets.html
│   ├── ticket-details.html
│   ├── edit-ticket.html
│   ├── manage-tickets.html
│   ├── manage-users.html
│   ├── .nojekyll
│   ├── css/style.css
│   └── js/                   # app.js, auth.js, storage.js, tickets.js
├── cypress/
│   ├── e2e/                  # TC-01, TC-03, TC-05, TC-06, TC-09
│   ├── fixtures/
│   ├── support/
│   ├── run.cjs
│   ├── screenshots/          # generated: passed/ and failed/
│   ├── logs/                 # generated
│   └── reports/              # generated: HTML and JUnit XML
├── selenium-tests/
│   ├── pom.xml
│   ├── testng.xml
│   ├── src/test/java/helpdesk/
│   ├── src/test/resources/
│   ├── screenshots/          # generated: passed/ and failed/
│   ├── logs/                 # generated
│   ├── reports/              # generated: ExtentReports HTML and assets
│   └── target/surefire-reports/ # generated: Maven/TestNG results
├── jmeter-results/
│   ├── results.jtl
│   ├── jmeter.log
│   └── html-report/
│       ├── index.html
│       ├── statistics.json
│       └── ...               # dashboard assets and charts
├── jenkins/
│   ├── SETUP_GUIDE.md
│   └── static_target.py
├── jenkins-results/
│   └── build-1/
│       ├── cypress/          # archived logs, reports and screenshots
│       └── selenium-tests/   # archived logs, reports, screenshots and XML
├── screenshots/website/
└── documentation/
    ├── Project_Documentation.pdf
    ├── Test_Case_Documentation.xlsx
    ├── Execution_Summary.md
    └── verification/         # original development verification evidence
```

### Folder and file descriptions

| Path | Contents and purpose |
|---|---|
| [`docs/`](docs/) | Entire deployable website: twelve HTML pages, stylesheet and JavaScript modules. `.nojekyll` prevents Jekyll processing. |
| `docs/js/storage.js` | Seed accounts, ticket data, scoped browser storage and reset logic. |
| `docs/js/auth.js` | Client-side authentication and session/role logic. |
| `docs/js/tickets.js`, `docs/js/app.js` | Ticket operations and page rendering/application logic. |
| [`cypress/e2e/`](cypress/e2e/) | Five independent JavaScript test specifications. |
| `cypress/fixtures/`, `cypress/support/` | Demonstration data, reusable commands, per-test initialisation and screenshot handling. |
| `cypress/run.cjs`, `cypress.config.js` | Logged CLI runner, base URL, reporting, screenshots and JUnit generation. |
| `package.json`, `package-lock.json` | Exact npm dependencies and Cypress execution scripts. |
| [`selenium-tests/src/test/java/helpdesk/`](selenium-tests/src/test/java/helpdesk/) | `HelpdeskTest`, `BaseTest`, `Config`, page objects, test data, screenshot helper, listener and reporting utility. |
| `selenium-tests/src/test/resources/` | Log4j2 configuration. |
| `selenium-tests/pom.xml`, `testng.xml` | Maven dependencies, compilation, Surefire and TestNG suite configuration. |
| `QA_Helpdesk_Load_Test.jmx` | Saved complete JMeter test plan; open and execute directly, without rebuilding it. |
| [`jmeter-results/`](jmeter-results/) | Previously generated raw load-test data, execution log and complete HTML performance dashboard. |
| `Jenkinsfile` | Declarative pipeline for both functional test suites, publication, artifact archiving and cleanup. |
| [`jenkins/`](jenkins/) | Jenkins setup guide and temporary static-file server helper used only during local CI. |
| `jenkins-results/build-1/` | Downloaded proof of the successful Jenkins build: both complete test artifact trees. |
| [`screenshots/website/`](screenshots/website/) | Home page, normal-user ticket list and administrator dashboard captures. |
| [`documentation/`](documentation/) | Project report, test case workbook, original execution summary and development evidence. |
| `RUN_GUIDE.md` | Original local execution guide. This README supersedes its older Cypress commands and adds the completed JMeter and Jenkins work. |
| `.gitignore` | Excludes installed dependencies, temporary CI files and routine generated Selenium/Cypress output. Archived evidence is kept separately. |

Generated output folders are created automatically when tests run. They may be absent immediately after cloning. Do not manually create them or upload `node_modules/`. The original development verification evidence used Cypress 14.5.4; the updated project is pinned to 16.5.1, which was used in the successful Jenkins build.

## 5. Prerequisites and installation

The commands in this README target **macOS (Apple Silicon)** using a normal Terminal or VS Code integrated Terminal. The recorded Jenkins build used Node.js 24.4.1, npm 11.4.2, Temurin JDK 21.0.13, Maven 3.10.1, Python 3.12.2 and Git 2.45.2. Those are reference versions, not mandatory exact versions for all tools. Use a Node version compatible with Cypress 16.5.1, JDK 21 and a compatible Maven 3.x release. Use a supported Jenkins LTS release compatible with your Java runtime.

### Required software and installation sources

| Software | Installation if missing | Verification command |
|---|---|---|
| Git | [Git](https://git-scm.com/downloads) or Apple Command Line Tools | `git --version` |
| Node.js and npm | [Node.js](https://nodejs.org/en/download) – macOS ARM64 installer, Node 24 LTS recommended | `node -v` and `npm -v` |
| Python 3 | [Python](https://www.python.org/downloads/macos/) | `python3 --version` |
| Java JDK 21 | [Eclipse Adoptium](https://adoptium.net/) – JDK 21, macOS AArch64 | `java -version` and `javac -version` |
| Apache Maven | [Maven binary distribution](https://maven.apache.org/download.cgi) | `mvn -version` |
| Google Chrome | [Chrome](https://www.google.com/chrome/) – install in Applications | See command below |
| Cypress | Installed from the project's npm lockfile | `npx cypress version` and `npx cypress verify` (after `npm ci`) |
| Selenium / TestNG / ExtentReports / Log4j2 | Installed automatically by Maven from `pom.xml` | `mvn dependency:tree` (in `selenium-tests/`) |
| Apache JMeter 5.6.3 | [Apache archive](https://archive.apache.org/dist/jmeter/binaries/) | `./jmeter --version` (in JMeter `bin/`) |
| Jenkins | [Jenkins downloads](https://www.jenkins.io/download/) – download the WAR distribution | `java -jar jenkins.war --version` (in WAR directory) |
| curl | Included on most macOS systems | `curl --version` |

A browser alone is sufficient for accessing the deployed website; install the remaining tools only if reproducing the tests. Internet access is required for the initial dependency and driver downloads. Reuse tools that are already installed.

**Terminal:** Standalone macOS Terminal. **Directory:** Any. **Environment:** Normal shell, no project-specific virtual environment required.

```bash
git --version
node -v
npm -v
python3 --version
java -version
javac -version
mvn -version
curl --version
/usr/libexec/java_home -V
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --version
```

Expected: installed versions are displayed. If Git is missing, use the same terminal to run `xcode-select --install` and follow the installation dialogue.

### Java and Maven setup on macOS

If Java is not set to JDK 21, install it first and configure the shell that will run Maven or Jenkins. For Maven, download the binary archive, extract it under a location of your choice, and add its actual `bin` directory to PATH.

**Terminal:** Standalone macOS Terminal, or the relevant VS Code test terminal. **Directory:** Any. **Environment:** Normal shell.

```bash
export JAVA_HOME="$(/usr/libexec/java_home -v 21)"
export PATH="$JAVA_HOME/bin:$PATH"
java -version
```

For an existing Maven installation under `~/opt/apache-maven-3.10.1`, use:

```bash
export PATH="$HOME/opt/apache-maven-3.10.1/bin:$PATH"
mvn -version
```

Substitute the actual extracted Maven directory if different. Expected: Maven reports JDK 21 and its installation path. These exports apply to the current shell; repeat them in another shell if needed or configure your own shell startup file. Do not reinstall Maven if the version command already works.

## 6. Download and open the project

### Option A – Clone from GitHub (recommended)

**Terminal:** Standalone macOS Terminal. **Directory:** Desktop. **Environment:** Normal shell.

```bash
cd "$HOME/Desktop"
git clone https://github.com/Indianworldruler/QA-Helpdesk-Testing-Project.git
cd QA-Helpdesk-Testing-Project
pwd
```

Expected: the repository is downloaded and the current directory ends in `QA-Helpdesk-Testing-Project`.

### Option B – Download ZIP

Open the [GitHub repository](https://github.com/Indianworldruler/QA-Helpdesk-Testing-Project), select **Code → Download ZIP**, extract it and open the extracted folder containing `README.md`, `docs/` and `Jenkinsfile`. The extracted name may differ from the clone name.

Open VS Code and select **File → Open Folder**. Choose the project root, not `docs/` or `cypress/` alone.

### Terminal conventions used below

| Session | Terminal type | Starting directory | Role |
|---|---|---|---|
| A | Standalone macOS Terminal | Project root | Temporary static website server |
| B | VS Code integrated Terminal | Project root | Cypress |
| C | Separate VS Code integrated Terminal | `selenium-tests/` | Selenium |
| D | Standalone macOS Terminal | JMeter installation or project root as specified | JMeter |
| E | Standalone macOS Terminal | Jenkins WAR directory | Jenkins controller |

All sessions use the ordinary shell environment; no Conda or Python virtual environment is required. Commands assume the clone is on Desktop. If your folder is elsewhere or was extracted as `QA_Helpdesk_Testing_Project`, substitute its actual path. In a VS Code terminal opened at the project root, `pwd` confirms the directory.

## 7. Open and run the website

### Option A – Open the deployed website

Open [https://indianworldruler.github.io/QA-Helpdesk-Testing-Project/](https://indianworldruler.github.io/QA-Helpdesk-Testing-Project/) in Chrome. If Pages has not yet been enabled, follow [section 13](#13-deploy-the-website-to-github-pages). No local server is required for the deployed website.

### Option B – Serve the website locally for testing

**Terminal:** Session A, standalone macOS Terminal. **Directory:** Project root. **Environment:** Normal shell.

```bash
cd "$HOME/Desktop/QA-Helpdesk-Testing-Project"
python3 -m http.server 8000 --bind 127.0.0.1
```

Expected: Python displays a message indicating that HTTP is being served on `127.0.0.1:8000`. Keep session A running during local Selenium, Cypress and JMeter testing.

Open [http://127.0.0.1:8000/docs/](http://127.0.0.1:8000/docs/) in Chrome. If the root URL shows a directory listing, click `docs/` or use the full URL above. The Python command serves static files only; it is not an application backend.

### Manual verification

1. Open the home page and register a fictional normal user.
2. Verify valid login and rejection of an incorrect password.
3. Log in with `user` / `User@123`; create, view, edit, search and filter tickets.
4. Log out and attempt to open a protected page.
5. Log in with `admin` / `Admin@123`; verify dashboard statistics, registered users and ticket management. Update a ticket status and delete a demonstration ticket.
6. Refresh to check persistence, then log out.

On a fresh browser dataset, the admin dashboard shows four tickets (two Open, one In Progress, one Resolved) and two registered normal users. The seeded normal user `user` owns tickets HD-1001, HD-1002 and HD-1003.

To restore just this application's default data, open Chrome DevTools → Console while on one of its HTML pages and execute the following **only if you want to discard your current demonstration data**:

```javascript
(await import('./js/storage.js')).reset(); location.href='login.html';
```

This is a browser-console command, not a terminal command. Automated tests initialise isolated test data themselves.

## 8. Selenium testing

Selenium uses Java, Maven, TestNG, Selenium Manager, the Page Object Model, explicit waits, meaningful assertions, Log4j2 and Java ExtentReports. A fresh Chrome profile is used for each test. Screenshots are taken before browser teardown and organised by outcome.

### 8.1 Installation and verification

Keep the local website running in session A unless using the published website as the testing target.

**Terminal:** Session C, separate VS Code integrated Terminal. **Directory:** `selenium-tests/`. **Environment:** Normal shell with Java and Maven available.

```bash
cd "$HOME/Desktop/QA-Helpdesk-Testing-Project/selenium-tests"
java -version
mvn -version
mvn dependency:tree
mvn test-compile
```

Expected: Maven resolves the declared Java libraries and compiles the test classes. Selenium is a Maven dependency; there is no standalone Selenium application to install. Selenium Manager resolves ChromeDriver automatically; keep Chrome installed and allow initial driver downloads.

### 8.2 Execute all six tests

**Terminal:** Session C. **Directory:** `selenium-tests/`. **Environment:** Same Java/Maven shell.

Run the visible Chrome demonstration (moderate delay):

```bash
mvn test -Dheadless=false -DdemoMs=500
```

Or run in headless mode (no visible browser, suitable for CI):

```bash
mvn test
```

Run one test, for example TC-07:

```bash
mvn test '-Dtest=HelpdeskTest#tc07'
```

Other method names are `tc02`, `tc04`, `tc08`, `tc10` and `tc11`. A single-case run produces evidence only for that case. Run the full suite for complete results.

To test the published website instead of the local website, use:

```bash
mvn test '-DbaseUrl=https://indianworldruler.github.io/QA-Helpdesk-Testing-Project/' -Dheadless=false -DdemoMs=500
```

The expected full-suite output is:

```text
Tests run: 6, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

### 8.3 Reports, screenshots and logs

| Generated location (relative to `selenium-tests/`) | Contents |
|---|---|
| `screenshots/passed/<run>/` | Six successful screenshots for a fully passing run |
| `screenshots/failed/<run>/` | Failure screenshots, if any |
| `logs/<run>/selenium-execution.log` | Log4j2 execution details, verification steps and errors |
| `reports/<run>/ExtentReport.html` | Java ExtentReports Spark HTML dashboard, test statuses and screenshots |
| `reports/<run>/spark/` | ExtentReports supporting assets |
| `target/surefire-reports/TEST-TestSuite.xml` | Machine-readable test results for Jenkins |

**Terminal:** Session C. **Directory:** `selenium-tests/`. **Environment:** Same shell.

```bash
open "$(ls -td reports/*/ | head -1)ExtentReport.html"
open screenshots/passed
open screenshots/failed
open logs
```

Run these after the tests finish. Keep the report and screenshot trees together when copying evidence; the HTML report refers to relative screenshot paths. A new Maven run can replace the current Surefire XML, so preserve evidence using the archived Jenkins build or a separate copy.

## 9. Cypress testing

Cypress tests registration, invalid login, ticket creation, ticket viewing and search/filter operations. The project uses **Cypress 16.5.1**, pinned in both npm configuration files. The custom runner and configuration generate HTML, JUnit XML, screenshots and logs.

### 9.1 Installation and verification

**Terminal:** Session B, VS Code integrated Terminal. **Directory:** Project root, where `package.json` is located. **Environment:** Normal shell with Node.js and npm.

```bash
cd "$HOME/Desktop/QA-Helpdesk-Testing-Project"
node -v
npm -v
npm ci
npx cypress install
npx cypress verify
npx cypress version
```

Expected: project dependencies are installed in `node_modules/`, the matching Cypress binary is verified, and package/binary versions show `16.5.1`. The initial `npm ci` is essential even when a Cypress binary is already cached. Do not run these commands from inside `cypress/`.

### 9.2 Execute all five tests

Keep session A running for local testing.

**Terminal:** Session B. **Directory:** Project root. **Environment:** Same Node/npm shell.

Run the visible Chrome demonstration:

```bash
npm run cy:run -- --headed --browser chrome --expose demoMs=500
```

Run headlessly in Chrome:

```bash
npm run cy:run -- --headless --browser chrome
```

Run using the default browser (the checked-in Jenkins pipeline uses this mode):

```bash
npm run cy:run
```

Open the interactive Cypress application:

```bash
npm run cy:open
```

Choose **E2E Testing → Chrome**, then select a spec. Use the CLI `cy:run` script for complete assessment evidence, including runner logs. Interactive execution may not produce the same complete run summary.

Run an individual spec, for example TC-05:

```bash
npm run cy:run -- --browser chrome --spec cypress/e2e/TC-05.cy.js
```

Other spec files are `TC-01.cy.js`, `TC-03.cy.js`, `TC-06.cy.js` and `TC-09.cy.js`.

To run against the deployed GitHub Pages site:

```bash
CYPRESS_BASE_URL="https://indianworldruler.github.io/QA-Helpdesk-Testing-Project/" npm run cy:run -- --headless --browser chrome
```

Expected full-suite result: `All specs passed!`, 5 tests, 5 passing, 0 failing, 0 pending and 0 skipped. Use `--expose demoMs=500`, not the outdated `--env demoMs=500` command. The updated support code uses `Cypress.expose` and avoids queuing `cy.wait()` inside an overwritten click command.

### 9.3 Reports, screenshots and logs

| Generated location (relative to project root) | Contents |
|---|---|
| `cypress/screenshots/passed/<run>/` | Five successful screenshots for a fully passing run |
| `cypress/screenshots/failed/<run>/` | Failure screenshots, if any |
| `cypress/logs/<run>/execution.log` | Individual spec and test outcomes |
| `cypress/logs/runner-<timestamp>.log` | Captured CLI output |
| `cypress/reports/<run>/index.html` | Cypress HTML results dashboard |
| `cypress/reports/<run>/junit.xml` | JUnit-compatible results used by Jenkins |

**Terminal:** Session B. **Directory:** Project root. **Environment:** Same shell.

```bash
open "$(ls -td cypress/reports/*/ | head -1)index.html"
open cypress/screenshots/passed
open cypress/screenshots/failed
open cypress/logs
```

The generated report uses a timestamped run directory. If execution fails before the runner begins testing, a runner log may be the only output. Open the relevant saved run folder rather than assuming the newest folder contains a complete report.

## 10. Apache JMeter – 500-user load testing

The complete test plan has already been configured, executed and saved as [`QA_Helpdesk_Load_Test.jmx`](QA_Helpdesk_Load_Test.jmx). **Users only need to open this file in Apache JMeter 5.6.3 and execute it.** There is no need to recreate the requests, assertions or Thread Group.

### 10.1 Installation and verification

If JMeter is already installed, reuse it. Otherwise download `apache-jmeter-5.6.3.tgz` or `.zip` from the [Apache archive](https://archive.apache.org/dist/jmeter/binaries/), extract it into Downloads and make sure Java is installed. The instructions assume `~/Downloads/apache-jmeter-5.6.3`.

**Terminal:** Session D, standalone macOS Terminal. **Directory:** JMeter `bin/`. **Environment:** Normal shell with Java available.

```bash
cd "$HOME/Downloads/apache-jmeter-5.6.3/bin"
java -version
./jmeter --version
```

Expected: Apache JMeter version 5.6.3 is displayed. To open its GUI, run in the same terminal:

```bash
./jmeter
```

### 10.2 Open the saved test plan

1. Start the local static website in session A using section 7. The saved plan targets port 8000 and `/docs/`.
2. In JMeter choose **File → Open**.
3. Select `QA_Helpdesk_Load_Test.jmx` from the project root.
4. Confirm the configuration below. All settings are stored in the JMX file.

| Setting | Saved value |
|---|---|
| Test Plan | QA Helpdesk - 500 User Load Testing |
| Thread Group | QA Helpdesk Load Test |
| Number of Threads | 500 virtual users |
| Ramp-up period | 120 seconds |
| Loop count | 1 |
| On sampler error | Continue |
| Protocol | HTTP |
| Server | 127.0.0.1 |
| Port | 8000 |
| HTTP implementation | HttpClient4 |
| Response Assertion | Response Code equals `200` |
| View Results Tree | Disabled |
| Summary Report | Enabled |
| Aggregate Report | Enabled |

Five HTTP GET requests are executed by each virtual user:

| Request | Method | Path |
|---|---|---|
| Home Page | GET | `/docs/index.html` |
| Login Page | GET | `/docs/login.html` |
| Registration Page | GET | `/docs/signup.html` |
| About Page | GET | `/docs/about.html` |
| User Dashboard Page | GET | `/docs/user-dashboard.html` |

### 10.3 Execute through the JMeter GUI

1. For an initial smoke test, temporarily change the Thread Group to 10 users, 5 seconds ramp-up, 1 loop. Click the green **Start** button.
2. Check Summary Report: 50 total samples and target error rate 0%.
3. Select **Run → Clear All** (broom icon) to clear displayed smoke-test results. This does not change the test configuration.
4. Restore 500 users, 120-second ramp-up and one loop. Keep View Results Tree disabled to minimise memory usage.
5. Select the top-level Test Plan and save it using **File → Save Test Plan As…** if needed. Preserve the supplied JMX file or save your changes separately.
6. Click **Start**. After completion inspect Summary Report and Aggregate Report. The expected sample count is 500 per page and 2,500 overall; the target error rate is 0%.

A full load test is preferably executed in non-GUI mode. Use the GUI to inspect and debug the configuration. The plan introduces 500 users gradually, not 500 simultaneously active users.

### 10.4 Generate a new HTML performance dashboard (non-GUI)

The repository already includes a completed dashboard under `jmeter-results/html-report/`. To reproduce the load test and generate fresh results **without overwriting the saved proof**, use a new output directory.

Keep session A running. Stop any active GUI load test before starting another.

**Terminal:** Session D, standalone macOS Terminal (new session if GUI is still open). **Directory:** Project root. **Environment:** Normal shell with Java configured.

```bash
cd "$HOME/Desktop/QA-Helpdesk-Testing-Project"
RUN_DIR="jmeter-results/run-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$RUN_DIR"
"$HOME/Downloads/apache-jmeter-5.6.3/bin/jmeter" \
  -n \
  -t QA_Helpdesk_Load_Test.jmx \
  -l "$RUN_DIR/results.jtl" \
  -j "$RUN_DIR/jmeter.log" \
  -e \
  -o "$RUN_DIR/html-report"
```

Expected: JMeter executes the saved 500-user plan, records raw samples and creates an HTML dashboard. The output directory must not already contain a report. Open the result in the same terminal (which still has `RUN_DIR` set):

```bash
open "$RUN_DIR/html-report/index.html"
```

To generate a new dashboard from the existing raw result file, without repeating the load test:

```bash
REPORT_DIR="jmeter-results/regenerated-$(date +%Y%m%d-%H%M%S)"
"$HOME/Downloads/apache-jmeter-5.6.3/bin/jmeter" \
  -g jmeter-results/results.jtl \
  -o "$REPORT_DIR"
open "$REPORT_DIR/index.html"
```

### 10.5 Open the existing saved evidence

**Terminal:** Session D. **Directory:** Project root. **Environment:** Normal shell.

```bash
open jmeter-results/html-report/index.html
open jmeter-results
```

| File | Purpose |
|---|---|
| `QA_Helpdesk_Load_Test.jmx` | Complete reusable configuration, not historical sample data |
| `jmeter-results/results.jtl` | Raw recorded samples in CSV format |
| `jmeter-results/jmeter.log` | JMeter execution log |
| `jmeter-results/html-report/index.html` | HTML performance dashboard |
| `jmeter-results/html-report/statistics.json` | Machine-readable dashboard statistics |

The dashboard shows response-time statistics, throughput, errors, percentile graphs and APDEX. The saved JMX configuration itself does not store the previous test results. Keep the whole dashboard folder so its assets remain available.

**Scope and safety:** The recorded test measures local HTTP delivery of five HTML documents. JMeter does not execute the site's JavaScript or browser storage operations, and this plan does not fetch all embedded assets. The dashboard HTTP response is not proof of a logged-in browser session. Do not direct the 500-user workload at GitHub Pages or other shared/public services without explicit authorisation. This is a local performance demonstration, not proof of production server capacity.

## 11. Jenkins CI pipeline

Jenkins automates the execution of the same five Cypress and six Selenium test cases. The supplied `Jenkinsfile` is already configured. A successful build and its actual archived proof have been saved, so users can inspect the evidence without installing or running Jenkins again. Follow the steps below to reproduce the pipeline.

### 11.1 Install and verify Jenkins

Download a compatible Jenkins LTS WAR from [Jenkins downloads](https://www.jenkins.io/download/) if not already installed. Use the supported Java runtime for the selected release. The demonstrated setup used a WAR in `~/jenkins/jenkins.war` and JDK 21.

**Terminal:** Session E, standalone macOS Terminal. **Directory:** Jenkins WAR directory. **Environment:** Normal shell, Java/Maven/Node/npm/Python/Git/curl on PATH.

If installing for the first time, place the downloaded WAR in the expected directory. For example, if the filename in Downloads is exactly `jenkins.war`, run from any directory in session E:

```bash
mkdir -p "$HOME/jenkins"
cp -n "$HOME/Downloads/jenkins.war" "$HOME/jenkins/jenkins.war"
```

Skip this step if Jenkins is already installed. Adjust the source path if your downloaded filename differs.

```bash
cd "$HOME/jenkins"
ls -lh jenkins.war
java -jar jenkins.war --version
command -v git node npm mvn java python3 curl
```

Expected: Jenkins version and all required executable paths are displayed. Configure the shell PATH/JAVA_HOME using section 5 before starting Jenkins if necessary. The job uses these executables from PATH, rather than named Jenkins tool installations.

### 11.2 Start and configure the Jenkins controller

**Terminal:** Session E. **Directory:** `~/jenkins`. **Environment:** Same configured shell.

```bash
java -jar jenkins.war --httpPort=8080 --httpListenAddress=127.0.0.1
```

Open [http://localhost:8080/](http://localhost:8080/) after Jenkins reports that it is fully up and running. Keep session E open during use.

For a new installation, use the initial administrator password displayed by Jenkins or the file path shown on the unlock page. Under the default Jenkins home, the following command reads it locally. Run it in a **separate standalone macOS Terminal**, any directory, normal shell:

```bash
cat "$HOME/.jenkins/secrets/initialAdminPassword"
```

Do not share or commit that password. Select **Install suggested plugins** and create an administrator account. Existing users should simply log in with their existing account.

Under **Manage Jenkins → Plugins → Installed plugins**, verify:

| Plugin | Requirement |
|---|---|
| Pipeline (including Pipeline: Declarative, Basic Steps and Job) | Required |
| Git / Git client | Required for checkout |
| JUnit | Required for test results |
| Pipeline: Stage View | Recommended for stage visualisation |
| HTML Publisher | Optional; the supplied Jenkinsfile archives HTML files without needing this plugin |

Install only missing plugins and apply compatible security updates. Restart Jenkins if required. If the manually launched WAR does not restart automatically, stop it with Control+C in session E and relaunch using the same command. Do not delete `~/.jenkins`.

### 11.3 Create the Pipeline job

From the Jenkins dashboard:

1. Click **New Item**.
2. Enter `QA-Helpdesk-Automation-Pipeline`.
3. Choose **Pipeline** and click **OK**.
4. In the Pipeline configuration, enter the following values:

| Field | Value |
|---|---|
| Definition | Pipeline script from SCM |
| SCM | Git |
| Repository URL | `https://github.com/Indianworldruler/QA-Helpdesk-Testing-Project.git` |
| Credentials | None (for the public repository; configure credentials if private) |
| Branch Specifier | `*/main` |
| Script Path | `Jenkinsfile` |
| Lightweight checkout | Enabled |

Leave unrelated triggers unchanged for a manually initiated build. Click **Save**. The Jenkinsfile defines the build parameters; they do not need to be manually duplicated in the UI.

### 11.4 Execute the pipeline

Click **Build Now** for the first build, or **Build with Parameters** on subsequent builds.

| Parameter | Default | Meaning |
|---|---|---|
| `LOCAL_STATIC` | Checked / true | Starts a temporary static copy of the checked-out website on a free loopback port |
| `BASE_URL` | Empty | Required only when LOCAL_STATIC is false; enter the full published HTTPS directory URL |
| `HEADLESS` | Checked / true | Runs browsers without visible windows |

For testing GitHub Pages instead of the local static copy, uncheck `LOCAL_STATIC` and set `BASE_URL` to `https://indianworldruler.github.io/QA-Helpdesk-Testing-Project/`. Only use this mode once the website is deployed. The pipeline does not execute JMeter; that workload is run separately.

In default local mode, Jenkins starts and stops the testing target automatically using `jenkins/static_target.py`; you do not need to start the separate Python website server. Jenkins uses its own job workspace, not the Desktop project directory.

### 11.5 Pipeline stages

| Stage | Responsibility |
|---|---|
| 1. Checkout source code | Fetches the current source and Jenkinsfile from GitHub |
| 2. Verify required dependencies | Checks Git, Node, npm, Java, Maven, curl and Python in local mode |
| 3. Install Cypress npm dependencies | Runs npm ci, installs/verifies the Cypress binary |
| 4. Prepare website testing target | Starts a temporary local static target or uses configured HTTPS URL |
| 5. Verify website availability | Uses curl and checks for QA Helpdesk in the response |
| 6. Execute Cypress tests | Runs five specs |
| 7. Execute Selenium tests | Runs six TestNG test cases |
| 8. Publish test results | Records both suites' JUnit-compatible XML |
| 9. Archive screenshots, HTML reports and execution logs | Preserves generated testing evidence |
| 10. Clean up temporary testing resources | Stops the temporary static target |

Declarative post-build actions also attempt cleanup. Tests run sequentially to minimise memory consumption; a failed test command marks the build failed while allowing the other suite to run. Concurrent builds of this job are disabled by the Jenkinsfile.

### 11.6 View test results and download proof

Open the build number, for example **#1**, and inspect:

- **Console Output:** Cypress summary, Maven/TestNG summary and final `Finished: SUCCESS`.
- **Stage View / Pipeline Overview:** successful stages displayed in green.
- **Tests / Latest Test Result:** combined results from both suites.
- **Artifacts / Last Successful Artifacts:** Cypress and Selenium reports, logs, screenshots and result XML files.

To download evidence, select **all files in zip** on the artifacts page. The archive contains both suites. Extract it into a separate results folder and preserve the relative directory structure so ExtentReports screenshot links continue to resolve.

For the saved project, the archive from successful build #1 was extracted to `jenkins-results/build-1/` and pushed to GitHub. This is the actual generated evidence, not only a screenshot of Jenkins. The archive contains five Cypress and six Selenium passed-test screenshots, HTML reports, log files and XML results.

If downloading a fresh build, choose a different directory (for example `jenkins-results/build-2/`) so the original proof is not overwritten. Review local paths or other sensitive details before publishing logs to a public repository.

## 12. Saved testing evidence and results

All four tools were successfully executed on the project. The following evidence is preserved separately from source code and is available for review without rerunning the full suite.

### 12.1 Jenkins Build #1 – archived functional test evidence

**Build date:** 10 December 2026. **Result:** SUCCESS. The archived XML files record 5 Cypress tests and 6 Selenium tests, zero failures and zero skipped tests; the Selenium XML also records zero errors. The recorded pipeline Stage View shows a total duration of approximately 41 seconds.

| Evidence | Recorded outcome | Saved location |
|---|---|---|
| Cypress HTML report | 5 passed | [Cypress report](jenkins-results/build-1/cypress/reports/2026-12-10T14-10-15-434Z-30803/index.html) |
| Cypress JUnit XML | 5 tests, 0 failures, 0 skipped | [JUnit XML](jenkins-results/build-1/cypress/reports/2026-12-10T14-10-15-434Z-30803/junit.xml) |
| Cypress screenshots | 5 PNG files | [Passed screenshots](jenkins-results/build-1/cypress/screenshots/passed/2026-12-10T14-10-15-434Z-30803/) |
| Cypress execution logs | Runner and execution logs | [Logs](jenkins-results/build-1/cypress/logs/) |
| Selenium ExtentReports | 6 passed | [ExtentReport.html](jenkins-results/build-1/selenium-tests/reports/2026-12-10T14-10-30.428055Z/ExtentReport.html) |
| Selenium TestNG/Maven XML | 6 tests, 0 errors, 0 failures, 0 skipped | [TEST-TestSuite.xml](jenkins-results/build-1/selenium-tests/target/surefire-reports/TEST-TestSuite.xml) |
| Selenium screenshots | 6 PNG files | [Passed screenshots](jenkins-results/build-1/selenium-tests/screenshots/passed/2026-12-10T14-10-30.428055Z/) |
| Selenium execution logs | Log4j2 log | [selenium-execution.log](jenkins-results/build-1/selenium-tests/logs/2026-12-10T14-10-30.428055Z/selenium-execution.log) |

**Terminal:** VS Code integrated Terminal, project root, normal shell. To open the archived reports directly after cloning/downloading the project:

```bash
open jenkins-results/build-1/cypress/reports/2026-12-10T14-10-15-434Z-30803/index.html
open jenkins-results/build-1/selenium-tests/reports/2026-12-10T14-10-30.428055Z/ExtentReport.html
open jenkins-results/build-1
```

GitHub's source viewer may display HTML as source rather than render an interactive dashboard. Download or clone the repository and open the actual local `index.html` or `ExtentReport.html` in a browser. Jenkins does not need to be running for these saved reports. If the archive folder is missing from a checkout, pull the latest `main` commit or obtain the build #1 artifacts from the maintainer.

### 12.2 JMeter recorded load-test evidence

The original GUI run and the later non-GUI run for HTML report generation are separate executions using the same 500-user configuration. Their exact response times differ slightly.

| Metric | Original GUI run | Saved HTML-dashboard run |
|---|---:|---:|
| Virtual users | 500 | 500 |
| Ramp-up | 120 s | 120 s |
| Total requests | 2,500 | 2,500 |
| Successful requests | 2,500 | 2,500 |
| Failed requests | 0 | 0 |
| Error rate | 0.00% | 0.00% |
| Average response time | 1 ms (displayed) | 1.37 ms |
| Median | 1 ms | 1 ms |
| 90th percentile | 3 ms | 2 ms |
| 95th percentile | 3 ms | 3 ms |
| 99th percentile | 4 ms | 4 ms |
| Maximum response time | 31 ms | 26 ms |
| Throughput | 20.9 requests/s | 20.88 requests/s |

The GUI metrics were recorded from the Summary and Aggregate Report screenshots. The saved dashboard metrics are from `statistics.json`, and `results.jtl` records 2,500 successful samples (500 per page). Values are rounded as indicated.

- [Saved reusable JMeter test plan](QA_Helpdesk_Load_Test.jmx)
- [Raw JMeter results](jmeter-results/results.jtl)
- [JMeter execution log](jmeter-results/jmeter.log)
- [HTML performance dashboard](jmeter-results/html-report/index.html)
- [Dashboard statistics](jmeter-results/html-report/statistics.json)

### 12.3 Website and project documentation

- [Website screenshots](screenshots/website/) – home page, normal-user tickets and administrator dashboard.
- [Project documentation PDF](documentation/Project_Documentation.pdf) – architecture, scope, functionality and testing methodology.
- [Test case documentation Excel workbook](documentation/Test_Case_Documentation.xlsx) – original test cases and Jenkins stage information.
- [Original execution summary](documentation/Execution_Summary.md) and [development verification evidence](documentation/verification/) – the original development runs, retained for reference. The completed JMeter and Jenkins evidence and updated Cypress version are documented in this README.

The root `.gitignore` intentionally excludes routine generated Cypress/Selenium outputs and installed dependencies. The `jenkins-results/build-1/` archive retains reproducible proof separately. Generated outputs from new local runs are not automatically committed to GitHub.

## 13. Deploy the website to GitHub Pages

The website is already designed for GitHub Pages. For the repository owner or a user deploying their own fork:

1. Open the repository in GitHub and ensure the extracted source files, not just a ZIP, are present in the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and directory **/docs**.
5. Click **Save** and check the Pages deployment status.
6. Open the URL supplied by GitHub. For this repository it is `https://indianworldruler.github.io/QA-Helpdesk-Testing-Project/`.
7. Verify registration, login, ticket CRUD, filtering, admin access restrictions and logout. No local Python process, Jenkins controller or other backend is required to remain running.

For a fork or renamed repository, use its own Pages URL when configuring test base URLs. The website uses relative navigation and asset paths. Browser data created at localhost does not automatically migrate to the published site.

## 14. Troubleshooting

| Problem | Solution |
|---|---|
| Local website displays a directory listing | Use `http://127.0.0.1:8000/docs/`, not only the root URL. |
| Connection refused / Cypress base URL unavailable | Start the temporary Python server from the project root and check the host, port and path. |
| Port 8000 or 8080 already in use | Identify the existing service; reuse the correct service or stop only your own process. If changing the website port, update the test base URLs and JMeter HTTP Request Defaults consistently. |
| GitHub Pages 404 | Check `main` and `/docs`, verify `docs/index.html` exists and check the Pages deployment status. |
| Unexpected login/ticket data | Use a separate browser profile or the intentional scoped reset in section 7. Do not clear unrelated browser storage. |
| `mvn: command not found` | Add the actual Maven bin directory to PATH and verify `mvn -version`. |
| Java compilation or invalid target release | Verify JDK 21 and JAVA_HOME in the Selenium/Jenkins shell. |
| ChromeDriver startup issue | Verify Chrome, internet access for Selenium Manager and the browser/driver compatibility. |
| CDP version or SLF4J warning | These warnings appeared in a successful run; inspect actual test outcomes before changing dependencies. If tests fail, diagnose the reported failure. |
| `Cannot find module ...node_modules/.bin/cypress` | Run `npm ci` from the project root. A cached Cypress application alone is not the project's local npm dependency. |
| Cypress `cy.type()` / `cy.wait()` promise conflict | Use the current `cypress/support/e2e.js` and locked dependencies. Do not restore the older command overwrite implementation. |
| Cypress `* is not a valid URL` with older browser integration | Use the updated pinned Cypress 16.5.1 and verify the matching binary; prefer Chrome for local runs. |
| Cypress Electron deprecation notice | It did not prevent the recorded build. Use `--browser chrome` in local commands; a future CI upgrade may require updating the Jenkins browser selection. |
| No report or screenshot | Check the runner log, ensure the suite started and completed, and inspect the correct run directory. Failed startup may not generate full reports. |
| ExtentReports screenshot not visible | Keep `reports/` and `screenshots/` in the same preserved directory tree. Open the extracted HTML locally. |
| JMeter fails all requests | Confirm the local server is running from the project root; verify `127.0.0.1`, port `8000`, `/docs/` paths and response code assertion. |
| JMeter results count includes older run | Use Clear All before a new GUI run and new result files for CLI runs. |
| JMeter HTML output directory error | Generate into a new/empty output directory; use the timestamped commands in section 10. |
| Jenkins cannot find Node/Maven/Java | Launch Jenkins from a shell with the required PATH and JAVA_HOME; verify the commands in session E before launch. |
| Jenkins stuck restarting after plugin updates | Stop the manually launched WAR with Control+C and restart it using the original command. Do not delete Jenkins home. |
| Jenkins checkout or branch error | Verify the repository URL, `*/main` branch, root `Jenkinsfile` and credentials if the repository is private. |
| Jenkins no test reports / failed build | Review the relevant stage in Console Output; confirm dependency setup, website availability and XML generation. Do not bypass failures. |
| Jenkins HTML preview is restricted | Download archived artifacts as ZIP and open the extracted report locally; do not disable Jenkins browser security policies just to view reports. |

## 15. Stopping the tools safely

- Selenium closes Chrome automatically after each test. Cypress run mode closes the test browser after execution; close the interactive Cypress application when finished.
- For JMeter, finish or safely stop the load test, save the JMX plan, and preserve the result file and HTML dashboard before closing the GUI. The JMX alone does not retain measured results.
- For Jenkins, ensure the build has completed and required artifacts have been saved. Close the browser interface and press **Control+C** in session E to stop the manually launched WAR. Jenkins configuration and archived build data remain under its Jenkins home.
- Once all local tests are finished, press **Control+C** in session A to stop the temporary Python static server.

Closing these local tools does not stop the deployed GitHub Pages website. They can be reopened later using the commands above.

## 16. Project limitations and conclusion

The project demonstrates an end-to-end academic QA workflow with functional automation, repeatable test data, automatic screenshots, structured logs, HTML reports, HTTP load testing and continuous integration.

The website is a static client-side application, so its authentication and authorisation are educational simulations. It does not use a shared backend or production database. The JMeter workload validates local static HTML delivery under the specified ramp-up and request count, not browser execution, real concurrent authenticated sessions or GitHub Pages production capacity. Jenkins executes the functional automation suites; deployment is configured separately through GitHub Pages.

The recorded results were **6/6 Selenium tests passed, 5/5 Cypress tests passed, 2,500/2,500 JMeter requests successful and Jenkins Build #1 completed successfully with all 11 functional tests passed**. The reusable source code, saved JMX test plan, archived execution evidence and documentation allow users to inspect and reproduce the project.

---

**Author:** Parth Sahani  
**Project:** QA Helpdesk – Support Ticket Management System

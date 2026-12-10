# Jenkins on macOS

Use a separate standalone macOS Terminal, session D, in your ordinary login shell. These instructions assume the existing WAR is at ~/jenkins/jenkins.war. Adjust that path if your copy is elsewhere.

| Start in | Command in session D | Expected behaviour |
|---|---|---|
| Any directory | `cd "$HOME/jenkins"` | Opens the existing WAR directory |
| ~/jenkins | `ls -lh jenkins.war && java -jar jenkins.war --version` | Displays file details and Jenkins version |
| ~/jenkins | `command -v git node npm mvn java python3 curl` | Absolute executable paths for the agent |
| ~/jenkins | `java -jar jenkins.war --httpPort=8080` | Starts Jenkins. Leave D open and visit http://localhost:8080 |

If a controller is already running, use its existing interface. If the WAR requests a supported Java runtime, select a supported LTS JDK for that WAR. Use a JDK 21 or newer for the Maven tests. Reuse your existing administrator account.

1. **Plugins.** Under Manage Jenkins → Plugins verify Pipeline (including Declarative Pipeline and Pipeline: Basic Steps), Git and JUnit. Jenkins core archives files. HTML Publisher is optional for an extra report tab. The supplied pipeline opens reports via archives and uses the shell PATH for Maven and Node.
2. **Agent tools.** Run on a macOS or Linux agent with Git, Node/npm, Java/Maven, Chrome, curl and Python 3 for local mode. For a Mac WAR launched from D, set the working shell's PATH before launching. For a separately started agent use Manage Jenkins → Nodes → agent → Configure → Node Properties → Environment variables. Set JAVA_HOME to the installed JDK and PATH+QA to the absolute bin directories you found, colon-separated. Managed tool installations can also be configured in Manage Jenkins → Tools; this Jenkinsfile resolves executables through PATH. Check Chrome is accessible to the agent account. Headless mode fits an unattended agent.
3. **Job.** Create New Item → Pipeline. Under Pipeline select Pipeline script from SCM, SCM Git, enter repository URL, select credentials only for a private repository, branch */main, script path Jenkinsfile. Save.
4. **Run.** Choose Build Now once to load parameters. On subsequent runs choose Build with Parameters. LOCAL_STATIC=true serves docs on a free loopback port under /qa-helpdesk/. To use GitHub Pages set LOCAL_STATIC=false and provide its full HTTPS directory URL. HEADLESS defaults to true. The two suites run sequentially.
5. **Inspect.** Open the build → Console Output for stage commands and errors. Test Result shows JUnit-compatible results from each suite. Under Artifacts, download the archive and extract it. Open the Cypress HTML and the Selenium ExtentReport.html with sibling screenshots and spark assets in place. Browser security policies in Jenkins can limit direct HTML previews.
6. **Failure handling.** A test command returning non-zero marks its stage and build failed while permitting the other suite to run. Missing result XML also marks the build failed. Infrastructure errors before the suites may prevent execution; inspect availability and dependency stages first. The final cleanup and post-always handler stop the temporary server. Jenkins runs in its dedicated job workspace and clears that workspace at checkout.
7. **Common failures.** For missing commands compare the agent's PATH with D. If Cypress cannot install, check binary download access. If the static target fails, inspect .ci/http.log in the workspace. For remote 404s use the full repository path. For XML errors check that the runner started and emitted reports. For a headful display error, select HEADLESS or use a logged-in desktop agent.

The workbook lists all ten stages and their expected outputs. The Jenkinsfile prepares continuous integration. Publishing the site is configured independently through GitHub Pages.

pipeline {
  agent any
  options { skipDefaultCheckout(true); disableConcurrentBuilds() }
  parameters {
    booleanParam(name: 'LOCAL_STATIC', defaultValue: true, description: 'Serve docs from the build workspace')
    string(name: 'BASE_URL', defaultValue: '', description: 'Published HTTPS website directory when local mode is off')
    booleanParam(name: 'HEADLESS', defaultValue: true, description: 'Run browsers headlessly')
  }
  stages {
    stage('Checkout source code') { steps { deleteDir(); checkout scm } }
    stage('Verify required dependencies') { steps {
      sh 'git --version && node --version && npm --version && java -version && mvn -version && curl --version'
      script { if (params.LOCAL_STATIC) { sh 'python3 --version' } }
    } }
    stage('Install Cypress npm dependencies') { steps {
      catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') { sh 'npm ci && npx cypress install && npx cypress verify' }
    } }
    stage('Prepare website testing target') { steps { script {
      if (params.LOCAL_STATIC) {
        sh '''mkdir -p .ci
          JENKINS_NODE_COOKIE=qa-helpdesk-static nohup python3 jenkins/static_target.py > .ci/http.log 2>&1 < /dev/null &
          echo $! > .ci/pid
          for i in 1 2 3 4 5; do test -s .ci/url && break; sleep 1; done
          test -s .ci/url'''
        env.TARGET_URL = readFile('.ci/url').trim()
      } else {
        if (!(params.BASE_URL ==~ /https:\/\/[^\s]+/)) { error('Enter a published HTTPS website directory') }
        env.TARGET_URL = params.BASE_URL.trim().replaceAll('/+$','') + '/'
      }
    } } }
    stage('Verify website availability') { steps { sh 'curl --fail --silent --show-error "${TARGET_URL}index.html" | grep -F "QA Helpdesk"' } }
    stage('Execute Cypress tests') { steps {
      catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') { sh '''mode=--headless
        if [ "$HEADLESS" = false ]; then mode=--headed; fi
        CYPRESS_BASE_URL="$TARGET_URL" npm run cy:run -- "$mode"''' }
    } }
    stage('Execute Selenium tests') { steps { dir('selenium-tests') {
      catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') { sh 'mvn -B test "-DbaseUrl=$TARGET_URL" "-Dheadless=$HEADLESS"' }
    } } }
    stage('Publish test results') { steps {
      catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') { junit 'cypress/reports/*/junit.xml' }
      catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') { junit 'selenium-tests/target/surefire-reports/TEST-*.xml' }
    } }
    stage('Archive screenshots, HTML reports and execution logs') { steps {
      archiveArtifacts artifacts: 'cypress/reports/**,cypress/screenshots/**,cypress/logs/**,selenium-tests/reports/**,selenium-tests/screenshots/**,selenium-tests/logs/**,selenium-tests/target/surefire-reports/TEST-*.xml', allowEmptyArchive: false
    } }
    stage('Clean up temporary testing resources') { steps { script { stopStaticTarget() } } }
  }
  post { always { script { stopStaticTarget() } } }
}
def stopStaticTarget() {
  sh '''if test -f .ci/pid; then
    pid=$(cat .ci/pid)
    case "$(ps -p "$pid" -o command= || true)" in *jenkins/static_target.py*) kill "$pid" || true ;; esac
    rm -f .ci/pid .ci/url
  fi'''
}

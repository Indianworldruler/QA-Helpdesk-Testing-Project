package helpdesk;

import org.testng.*;

public class EvidenceListener implements IInvokedMethodListener, IExecutionListener {
  @Override
  public void afterInvocation(IInvokedMethod invoked, ITestResult r) {
    if (!invoked.isTestMethod()) return;
    BaseTest suite = (BaseTest) r.getInstance();
    String title = r.getMethod().getDescription();
    try {
      if (suite.driver != null)
        Report.test.addScreenCaptureFromPath(
            Screenshot.capture(suite.driver, title, r.isSuccess() ? "passed" : "failed"));
    } catch (Exception e) {
      Report.log.error("Screenshot failed", e);
      if (r.isSuccess()) {
        r.setStatus(ITestResult.FAILURE);
        r.setThrowable(e);
      }
    }
    if (r.isSuccess()) Report.test.pass("All verifications passed");
    else if (r.getStatus() == ITestResult.SKIP) Report.test.skip("Skipped");
    else {
      Report.test.fail(r.getThrowable());
      Report.log.error(title, r.getThrowable());
    }
    Report.log.info(
        "Completed {} status={}",
        title,
        r.isSuccess() ? "PASS" : r.getStatus() == ITestResult.SKIP ? "SKIP" : "FAIL");
    Report.report.flush();
  }

  @Override
  public void onExecutionFinish() {
    Report.report.flush();
  }
}

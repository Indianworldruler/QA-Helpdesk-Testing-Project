package helpdesk;

import java.lang.reflect.Method;
import java.util.Map;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.*;
import org.testng.*;
import org.testng.annotations.*;

@Listeners(EvidenceListener.class)
public class BaseTest {
  WebDriver driver;
  LoginPage login;
  UserDashboardPage user;
  AdminDashboardPage admin;
  TicketPage tickets;

  @BeforeMethod
  public void start(Method method) throws java.io.IOException {
    String title = method.getAnnotation(Test.class).description();
    Report.test = Report.report.createTest(title);
    Report.log.info("Started {}", title);
    for (String state : new String[] {"passed", "failed"})
      java.nio.file.Files.createDirectories(
          java.nio.file.Path.of("screenshots", state, Config.RUN));
    ChromeOptions opts = new ChromeOptions();
    if (Config.headless()) opts.addArguments("--headless=new");
    opts.addArguments("--window-size=1360,900", "--disable-dev-shm-usage");
    if (Boolean.getBoolean("sandboxDisabled")) opts.addArguments("--no-sandbox");
    if (System.getProperty("chromeBinary") != null)
      opts.setBinary(System.getProperty("chromeBinary"));
    opts.setExperimentalOption(
        "prefs",
        Map.of(
            "credentials_enable_service",
            false,
            "profile.password_manager_enabled",
            false,
            "profile.password_manager_leak_detection",
            false));
    Report.step("Initialise Chrome with a fresh temporary profile");
    try {
      driver = new ChromeDriver(opts);
    } catch (RuntimeException ex) {
      Report.log.error("Browser initialisation failed", ex);
      Report.test.fail(ex);
      Report.report.flush();
      throw ex;
    }
    login = new LoginPage(driver);
    user = new UserDashboardPage(driver);
    admin = new AdminDashboardPage(driver);
    tickets = new TicketPage(driver);
  }

  void equal(Object actual, Object expected, String check) {
    Report.step("Verify " + check);
    Assert.assertEquals(actual, expected, check);
    Report.step("Passed: " + check);
  }

  @AfterMethod(alwaysRun = true)
  public void finish(ITestResult result) {
    try {
      if (result.getStatus() == ITestResult.SKIP && Report.test != null)
        Report.test.skip("Test skipped during setup");
    } finally {
      if (driver != null) {
        driver.quit();
        driver = null;
      }
      Report.report.flush();
    }
  }
}

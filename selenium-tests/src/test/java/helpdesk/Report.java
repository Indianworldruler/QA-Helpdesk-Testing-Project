package helpdesk;

import com.aventstack.extentreports.*;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import java.nio.file.*;
import org.apache.logging.log4j.*;

final class Report {
  static {
    System.setProperty("helpdesk.run", Config.RUN);
  }

  static final Logger log = LogManager.getLogger("Helpdesk");
  static final ExtentReports report = new ExtentReports();
  static ExtentTest test;

  static {
    try {
      Path dir = Files.createDirectories(Path.of("reports", Config.RUN));
      ExtentSparkReporter spark =
          new ExtentSparkReporter(dir.resolve("ExtentReport.html").toString());
      spark.config().setDocumentTitle("QA Helpdesk – Support Ticket Management System");
      spark.config().setReportName("QA Helpdesk – Support Ticket Management System");
      spark.config().setOfflineMode(true);
      report.attachReporter(spark);
    } catch (Exception e) {
      throw new ExceptionInInitializerError(e);
    }
  }

  static void step(String msg) {
    log.info(msg);
    test.info(msg);
  }
}

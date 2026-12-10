package helpdesk;

import java.nio.file.*;
import org.openqa.selenium.*;

final class Screenshot {
  static String capture(WebDriver driver, String title, String group) throws Exception {
    Path dir = Files.createDirectories(Path.of("screenshots", group, Config.RUN));
    Path file =
        dir.resolve(
            title.replaceAll("[^A-Za-z0-9]+", "-") + "-" + System.currentTimeMillis() + ".png");
    Files.write(file, ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES));
    Report.log.info("Screenshot saved {}", file);
    return Path.of("reports", Config.RUN).relativize(file).toString().replace('\\', '/');
  }
}

package helpdesk;

import java.time.Duration;
import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;

class Page {
  final WebDriver driver;
  final WebDriverWait wait;

  Page(WebDriver d) {
    driver = d;
    wait = new WebDriverWait(d, Duration.ofSeconds(12));
  }

  void open(String page) {
    Report.step("Navigate to " + page);
    driver.get(Config.base().resolve(page).toString());
  }

  WebElement id(String id) {
    return wait.until(ExpectedConditions.visibilityOfElementLocated(By.id(id)));
  }

  void click(By locator) {
    Config.pace();
    wait.until(ExpectedConditions.elementToBeClickable(locator)).click();
  }

  void text(String id, String value) {
    WebElement field = id(id);
    field.clear();
    field.sendKeys(value);
  }

  String heading() {
    return wait.until(ExpectedConditions.visibilityOfElementLocated(By.tagName("h1"))).getText();
  }

  void route(String page) {
    wait.until(ExpectedConditions.urlContains("/" + page));
  }

  void refresh() {
    Report.step("Reload the page");
    driver.navigate().refresh();
  }
}

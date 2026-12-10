package helpdesk;

import org.openqa.selenium.*;

class AdminDashboardPage extends Page {
  AdminDashboardPage(WebDriver d) {
    super(d);
  }

  String stat(String label) {
    return wait.until(
            org.openqa.selenium.support.ui.ExpectedConditions.visibilityOfElementLocated(
                By.cssSelector("[data-stat='" + label + "']")))
        .getText();
  }

  boolean hasLink(String title) {
    return driver.findElement(By.linkText(title)).isDisplayed();
  }
}

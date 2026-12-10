package helpdesk;

import org.openqa.selenium.*;

class UserDashboardPage extends Page {
  UserDashboardPage(WebDriver d) {
    super(d);
  }

  String identity() {
    return id("identity").getAttribute("textContent");
  }

  boolean adminLinksAbsent() {
    return driver
        .findElements(
            By.cssSelector(
                "aside a[href='manage-users.html'],aside a[href='manage-tickets.html'],aside"
                    + " a[href='admin-dashboard.html']"))
        .isEmpty();
  }
}

package helpdesk;

import org.openqa.selenium.*;
import org.openqa.selenium.support.ui.*;

class TicketPage extends Page {
  TicketPage(WebDriver d) {
    super(d);
  }

  void choose(String list, String id) {
    open(list);
    Report.step("Open ticket " + id);
    click(By.cssSelector("[data-ticket='" + id + "'] a"));
    route("ticket-details.html");
  }

  void edit() {
    Report.step("Edit subject, description and priority");
    click(By.linkText("Edit ticket"));
    text("subject", "Updated VPN request");
    text("description", "Connection drops on reconnect.");
    new Select(id("priority")).selectByVisibleText("Medium");
    click(By.id("submit"));
    route("ticket-details.html");
  }

  void delete() {
    Report.step("Delete ticket and confirm the dialogue");
    click(By.id("delete"));
    wait.until(ExpectedConditions.alertIsPresent()).accept();
    route("manage-tickets.html");
  }

  boolean absent(String ticket) {
    id("results");
    return driver.findElements(By.cssSelector("[data-ticket='" + ticket + "']")).isEmpty();
  }
}

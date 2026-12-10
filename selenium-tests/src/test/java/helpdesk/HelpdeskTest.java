package helpdesk;

import org.testng.annotations.Test;

public class HelpdeskTest extends BaseTest {
  @Test(description = "TC-02 | Valid user login | Positive")
  public void tc02() {
    login.signIn(TestData.USER);
    equal(user.heading(), "My dashboard", "normal-user dashboard");
    equal(user.identity(), "user", "signed-in username");
  }

  @Test(description = "TC-04 | Administrator login | Authentication")
  public void tc04() {
    login.signIn(TestData.ADMIN);
    equal(admin.heading(), "Administrator dashboard", "administrator dashboard");
    equal(
        admin.hasLink("Registered users") && admin.hasLink("Manage tickets"),
        true,
        "administrator navigation");
    String[] labels = {"Total tickets", "Open", "In Progress", "Resolved", "Registered users"};
    String[] counts = {"4", "2", "1", "1", "2"};
    for (int i = 0; i < labels.length; i++) equal(admin.stat(labels[i]), counts[i], labels[i]);
  }

  @Test(description = "TC-07 | Edit support ticket | CRUD – Update")
  public void tc07() {
    login.signIn(TestData.USER);
    tickets.choose("tickets.html", TestData.TICKET);
    tickets.edit();
    equal(tickets.id("notice").getText(), "Ticket updated successfully.", "update confirmation");
    tickets.refresh();
    equal(tickets.id("subject").getText(), "Updated VPN request", "saved subject");
    equal(
        tickets.id("description").getText(), "Connection drops on reconnect.", "saved description");
    equal(tickets.id("priority").getText(), "Medium", "saved priority");
  }

  @Test(description = "TC-08 | Delete support ticket | CRUD – Delete")
  public void tc08() {
    login.signIn(TestData.ADMIN);
    tickets.choose("manage-tickets.html", TestData.TICKET);
    tickets.delete();
    equal(tickets.id("notice").getText(), "Ticket deleted successfully.", "deletion confirmation");
    equal(tickets.absent(TestData.TICKET), true, "ticket removed from queue");
    tickets.refresh();
    equal(tickets.absent(TestData.TICKET), true, "deletion persists");
  }

  @Test(description = "TC-10 | Restrict unauthorised admin access | Authorisation")
  public void tc10() {
    login.signIn(TestData.USER);
    equal(user.adminLinksAbsent(), true, "admin navigation hidden");
    user.open("admin-dashboard.html");
    user.route("user-dashboard.html");
    equal(
        user.id("notice").getText().contains("restricted"), true, "direct admin navigation denied");
    equal(user.identity(), "user", "normal user retained");
  }

  @Test(description = "TC-11 | Logout and session validation | Functional")
  public void tc11() {
    for (String role : new String[] {TestData.USER, TestData.ADMIN}) {
      login.signIn(role);
      login.signOut();
      equal(login.sessionCleared(), true, role + " session cleared");
      login.open(role.equals("admin") ? "admin-dashboard.html" : "user-dashboard.html");
      login.route("login.html");
      equal(login.heading(), "Log in to QA Helpdesk", role + " protected page redirects");
    }
  }
}

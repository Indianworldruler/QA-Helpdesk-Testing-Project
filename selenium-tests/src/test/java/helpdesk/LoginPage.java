package helpdesk;

import org.openqa.selenium.*;

class LoginPage extends Page {
  LoginPage(WebDriver d) {
    super(d);
  }

  void signIn(String name) {
    open("login.html");
    Report.step("Enter demonstration credentials and submit the login form");
    text("username", name);
    text("password", TestData.password(name));
    click(By.id("submit"));
    route(name.equals(TestData.ADMIN) ? "admin-dashboard.html" : "user-dashboard.html");
  }

  void signOut() {
    Report.step("Log out");
    click(By.id("logout"));
    route("login.html");
  }

  boolean sessionCleared() {
    return Boolean.TRUE.equals(
        ((JavascriptExecutor) driver)
            .executeScript(
                "return sessionStorage.getItem('qahelpdesk.v1:'+new"
                    + " URL('.',location.href).pathname+':session')===null"));
  }
}

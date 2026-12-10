package helpdesk;

final class TestData {
  static final String USER = "user", ADMIN = "admin", TICKET = "HD-1001";

  static String password(String user) {
    return ADMIN.equals(user) ? "Admin@123" : "User@123";
  }
}

package helpdesk;

import java.net.URI;

final class Config {
  static final String RUN = java.time.Instant.now().toString().replace(':', '-');

  static URI base() {
    return URI.create(
        System.getProperty("baseUrl", "http://127.0.0.1:8000/docs/").replaceAll("/+$", "") + "/");
  }

  static boolean headless() {
    return Boolean.parseBoolean(System.getProperty("headless", "true"));
  }

  static void pace() {
    long ms = Long.getLong("demoMs", 0L);
    if (ms > 0)
      try {
        Thread.sleep(ms);
      } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
        throw new IllegalStateException(e);
      }
  }
}

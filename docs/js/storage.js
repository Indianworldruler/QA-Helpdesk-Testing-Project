const scope = "qahelpdesk.v1:" + new URL("../", import.meta.url).pathname;
export const dbKey = scope + ":data",
  sessionKey = scope + ":session";
const samples = [
  [
    "VPN connection fails",
    "My VPN disconnects when I join the office network.",
    "Network",
    "High",
    "Open",
    "u1",
  ],
  [
    "Password reset email",
    "The password reset email arrived after a delay.",
    "Account",
    "Medium",
    "Resolved",
    "u1",
  ],
  [
    "Printer queue paused",
    "The printer queue pauses after the first page.",
    "Hardware",
    "Low",
    "In Progress",
    "u1",
  ],
  [
    "Monitor flickers",
    "The external display flickers when connected.",
    "Hardware",
    "High",
    "Open",
    "u2",
  ],
];
function initialData() {
  return {
    users: [
      { id: "a1", username: "admin", password: "Admin@123", role: "admin" },
      { id: "u1", username: "user", password: "User@123", role: "user" },
      { id: "u2", username: "alex", password: "Alex@123", role: "user" },
    ],
    tickets: samples.map(
      ([subject, description, category, priority, status, owner], i) => ({
        id: "HD-" + (1001 + i),
        subject,
        description,
        category,
        priority,
        status,
        owner,
      }),
    ),
    next: 1005,
  };
}
export function read() {
  if (localStorage.getItem(dbKey) === null) save(initialData());
  return JSON.parse(localStorage.getItem(dbKey));
}
export function save(data) {
  localStorage.setItem(dbKey, JSON.stringify(data));
}
export function reset() {
  sessionStorage.removeItem(sessionKey);
  localStorage.removeItem(dbKey);
  return read();
}

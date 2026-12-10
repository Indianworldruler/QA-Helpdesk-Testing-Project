import { read, save, sessionKey } from "./storage.js";
export function current() {
  const session = JSON.parse(sessionStorage.getItem(sessionKey));
  return (
    session &&
    read().users.find((u) => u.id === session.id && u.role === session.role)
  );
}
export function login(name, password) {
  const user = read().users.find(
    (u) =>
      u.username.toLowerCase() === name.trim().toLowerCase() &&
      u.password === password,
  );
  if (!user) throw Error("Incorrect username or password.");
  sessionStorage.setItem(
    sessionKey,
    JSON.stringify({ id: user.id, role: user.role }),
  );
  return user;
}
export function register(name, password) {
  name = name.trim();
  if (!/^[a-z0-9_]{3,30}$/i.test(name))
    throw Error("Use 3–30 letters, numbers or underscores for your username.");
  if (password.length < 8)
    throw Error("Use at least 8 characters for your password.");
  const d = read();
  if (d.users.some((u) => u.username.toLowerCase() === name.toLowerCase()))
    throw Error("This username is already registered.");
  d.users.push({
    id: crypto.randomUUID(),
    username: name,
    password,
    role: "user",
  });
  save(d);
}
export function logout() {
  sessionStorage.removeItem(sessionKey);
}
export function dashboard(u) {
  return u.role === "admin" ? "admin-dashboard.html" : "user-dashboard.html";
}

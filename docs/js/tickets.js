import { read, save } from "./storage.js";
import { current } from "./auth.js";
export const categories = [
    "Account",
    "Hardware",
    "Network",
    "Software",
    "Other",
  ],
  priorities = ["Low", "Medium", "High"],
  statuses = ["Open", "In Progress", "Resolved"];
export function visible() {
  const u = current();
  return read().tickets.filter(
    (t) => u && (u.role === "admin" || u.id === t.owner),
  );
}
export function findTicket(id) {
  return visible().find((t) => t.id === id);
}
export function saveTicket(id, fields) {
  const u = current();
  if (u?.role !== "user") throw Error("Access denied.");
  const { subject, description, category, priority } = fields;
  if (
    !subject.trim() ||
    !description.trim() ||
    subject.trim().length > 100 ||
    description.trim().length > 2000 ||
    !categories.includes(category) ||
    !priorities.includes(priority)
  )
    throw Error("Please complete all ticket fields within the stated limits.");
  const d = read();
  let ticket;
  if (id) {
    ticket = d.tickets.find((t) => t.id === id && t.owner === u.id);
    if (!ticket) throw Error("Ticket unavailable.");
  } else {
    ticket = { id: "HD-" + d.next++, owner: u.id, status: "Open" };
    d.tickets.unshift(ticket);
  }
  Object.assign(ticket, {
    subject: subject.trim(),
    description: description.trim(),
    category,
    priority,
  });
  save(d);
  return ticket.id;
}
export function administer(id, status) {
  if (current()?.role !== "admin")
    throw Error("Administrator access required.");
  const d = read(),
    index = d.tickets.findIndex((t) => t.id === id);
  if (index < 0) throw Error("Ticket unavailable.");
  if (status === null) d.tickets.splice(index, 1);
  else if (statuses.includes(status)) d.tickets[index].status = status;
  else throw Error("Unknown status.");
  save(d);
}

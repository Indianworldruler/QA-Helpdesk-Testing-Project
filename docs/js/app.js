import { read } from "./storage.js";
import { current, login, logout, register, dashboard } from "./auth.js";
import {
  visible,
  findTicket,
  saveTicket,
  administer,
  categories,
  priorities,
  statuses,
} from "./tickets.js";

const page = document.body.dataset.page,
  main = document.querySelector("main"),
  user = current();
const params = new URLSearchParams(location.search),
  id = params.get("id");
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const link = (url, label, cls = "") =>
  '<a class="' + cls + '" href="' + url + '">' + label + "</a>";
const options = (items) =>
  items.map((x) => "<option>" + esc(x) + "</option>").join("");
const admin = user?.role === "admin",
  listPage = admin ? "manage-tickets.html" : "tickets.html";
const publicPages = ["index", "login", "signup", "about"],
  adminPages = ["admin-dashboard", "manage-tickets", "manage-users"];
function redirect(url) {
  location.replace(url);
}
function note(text, bad = false) {
  const el = document.querySelector("#notice");
  el.textContent = text;
  el.className = bad ? "notice error" : "notice";
}
function chip(value) {
  return (
    '<span class="chip ' +
    esc(value.toLowerCase().replace(/ /g, "-")) +
    '">' +
    esc(value) +
    "</span>"
  );
}
function heading(title, sub = "") {
  return (
    "<h1>" +
    title +
    "</h1>" +
    (sub ? '<p class="subtitle">' + sub + "</p>" : "")
  );
}
function ticketRows(items) {
  return (
    '<div class="table-scroll"><table><thead><tr><th>Ticket</th><th>Category</th><th>Priority</th><th>Status</th></tr></thead><tbody>' +
    items
      .map(
        (t) =>
          '<tr data-ticket="' +
          esc(t.id) +
          '"><td><small>' +
          esc(t.id) +
          "</small>" +
          link(
            "ticket-details.html?id=" + encodeURIComponent(t.id),
            esc(t.subject),
          ) +
          "</td><td>" +
          esc(t.category) +
          "</td><td>" +
          chip(t.priority) +
          "</td><td>" +
          chip(t.status) +
          "</td></tr>",
      )
      .join("") +
    "</tbody></table></div>" +
    (!items.length
      ? '<p class="empty">No tickets match your selection.</p>'
      : "")
  );
}
function formPage(title, body, button) {
  return (
    heading(title) +
    '<form id="entry">' +
    body +
    '<button class="primary" id="submit">' +
    button +
    "</button></form>"
  );
}
const input = (label, key, type = "text", attrs = "") =>
  "<label>" +
  label +
  '<input required id="' +
  key +
  '" name="' +
  key +
  '" type="' +
  type +
  '" ' +
  attrs +
  "></label>";
const select = (label, key, values) =>
  "<label>" +
  label +
  '<select id="' +
  key +
  '" name="' +
  key +
  '">' +
  options(values) +
  "</select></label>";
function onSubmit(fn) {
  document.querySelector("#entry").onsubmit = (e) => {
    e.preventDefault();
    try {
      fn(Object.fromEntries(new FormData(e.target)));
    } catch (err) {
      note(err.message, true);
    }
  };
}
function render() {
  read();
  if (!publicPages.includes(page)) {
    if (!user) return redirect("login.html?message=login");
    if (
      (adminPages.includes(page) && !admin) ||
      (!adminPages.includes(page) && page !== "ticket-details" && admin)
    )
      return redirect(dashboard(user) + "?message=denied");
  }
  document.querySelector("#header").innerHTML =
    link("index.html", '<b class="mark">Q</b> QA Helpdesk', "brand") +
    "<nav>" +
    link("about.html", "About") +
    (user
      ? link(dashboard(user), "Dashboard") +
        '<button id="logout">Log out</button>'
      : link("login.html", "Log in", "nav-pill")) +
    "</nav>";
  document.querySelector("#logout")?.addEventListener("click", () => {
    logout();
    redirect("login.html?message=logout");
  });
  if (!publicPages.includes(page)) {
    const sidebar = document.createElement("aside");
    sidebar.innerHTML =
      '<div class="side-title">Workspace</div>' +
      link(dashboard(user), "Overview") +
      link(listPage, admin ? "Manage tickets" : "My tickets") +
      (admin
        ? link("manage-users.html", "Registered users")
        : link("create-ticket.html", "Create a ticket")) +
      '<div class="identity"><small>Signed in as</small><strong id="identity">' +
      esc(user.username) +
      "</strong></div>";
    sidebar.querySelectorAll("a").forEach((a) => {
      if (a.pathname === location.pathname) a.className = "active";
    });
    main.before(sidebar);
    document.body.classList.add("workspace");
  }
  main.innerHTML =
    '<div id="notice" role="status"></div><div id="content"></div>';
  const content = document.querySelector("#content");
  const messages = {
    denied:
      "Administrator access restricted or page unavailable for your role.",
    login: "Log in to access your workspace.",
    logout: "You have logged out.",
    registered: "Registration successful. Log in to continue.",
    created: "Ticket created successfully.",
    edited: "Ticket updated successfully.",
    deleted: "Ticket deleted successfully.",
  };
  if (messages[params.get("message")]) note(messages[params.get("message")]);
  if (page === "index") {
    content.innerHTML =
      '<section class="hero"><div><p class="kicker">SUPPORT WORKSPACE</p><h1>A clear view of<br>every ticket.</h1><p>Raise a support request, track its progress and find your updates in one place.</p><div class="actions">' +
      link(
        user ? dashboard(user) : "login.html",
        user ? "Open dashboard" : "Log in to workspace",
        "primary",
      ) +
      link("signup.html", "Create an account", "secondary") +
      '</div></div><div class="preview" aria-label="Example support ticket"><div class="receipt"><div class="receipt-top">SUPPORT TICKET <b>HD-1001</b></div><h2>VPN connection fails</h2><p>Network support</p><hr><dl><dt>Priority</dt><dd>' +
      chip("High") +
      "</dd><dt>Status</dt><dd>" +
      chip("Open") +
      '</dd></dl><div class="barcode"></div></div></div></section><div class="home-foot"><strong>Ticket lifecycle</strong><span>Open</span><i>→</i><span>In Progress</span><i>→</i><span>Resolved</span></div>';
    return;
  }
  if (page === "about") {
    content.innerHTML =
      heading(
        "About QA Helpdesk",
        "A browser-based support desk built for software testing.",
      ) +
      '<section class="panel"><h2>How the workspace works</h2><p>Users raise and manage their own requests. Administrators review the queue, update statuses and remove tickets.</p><h2>Demonstration data</h2><p>Accounts and tickets stay in this browser. The active session belongs to this tab. Use fictional details for this academic demonstration.</p><p>Project author · Parth Sahani</p></section>';
    return;
  }
  if (["login", "signup"].includes(page)) {
    const signup = page === "signup";
    content.className = "form-card";
    content.innerHTML =
      formPage(
        signup ? "Create an account" : "Log in to QA Helpdesk",
        input(
          "Username",
          "username",
          "text",
          'autocomplete="username" maxlength="30"',
        ) +
          input(
            "Password",
            "password",
            "password",
            signup
              ? 'minlength="8" autocomplete="new-password"'
              : 'autocomplete="current-password"',
          ) +
          (signup
            ? input(
                "Confirm password",
                "confirm",
                "password",
                'autocomplete="new-password"',
              )
            : ""),
        signup ? "Create account" : "Log in",
      ) +
      "<p>" +
      link(
        signup ? "login.html" : "signup.html",
        signup ? "Already registered? Log in" : "Create an account",
      ) +
      "</p>";
    onSubmit((f) => {
      if (signup) {
        if (f.password !== f.confirm) throw Error("Passwords must match.");
        register(f.username, f.password);
        redirect("login.html?message=registered");
      } else redirect(dashboard(login(f.username, f.password)));
    });
    return;
  }
  if (page.endsWith("dashboard")) {
    const tickets = visible(),
      items = [
        ["Total tickets", tickets.length],
        ...statuses.map((s) => [
          s,
          tickets.filter((t) => t.status === s).length,
        ]),
      ];
    if (admin)
      items.push([
        "Registered users",
        read().users.filter((u) => u.role === "user").length,
      ]);
    content.innerHTML =
      heading(
        admin ? "Administrator dashboard" : "My dashboard",
        admin
          ? "An overview of the support queue."
          : "An overview of your support requests.",
      ) +
      '<div class="stats">' +
      items
        .map(
          ([label, count]) =>
            "<div><small>" +
            label +
            '</small><strong data-stat="' +
            label +
            '">' +
            count +
            "</strong></div>",
        )
        .join("") +
      '</div><section class="panel"><div class="panel-head"><h2>Recent tickets</h2>' +
      link(listPage, "View all tickets") +
      "</div>" +
      ticketRows(
        [...tickets]
          .sort((a, b) =>
            b.id.localeCompare(a.id, undefined, { numeric: true }),
          )
          .slice(0, 5),
      ) +
      "</section>";
    return;
  }
  if (page === "manage-users") {
    content.innerHTML =
      heading("Registered users") +
      '<section class="panel"><table><thead><tr><th>Username</th><th>Tickets</th></tr></thead><tbody>' +
      read()
        .users.filter((u) => u.role === "user")
        .map(
          (u) =>
            "<tr><td>" +
            esc(u.username) +
            "</td><td>" +
            visible().filter((t) => t.owner === u.id).length +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></section>";
    return;
  }
  if (["tickets", "manage-tickets"].includes(page)) {
    content.innerHTML =
      heading(admin ? "Manage tickets" : "My tickets") +
      '<section class="panel"><div class="filters"><label>Search<input id="search" type="search" placeholder="Ticket ID or subject"></label>' +
      select("Status", "status", ["All statuses", ...statuses]) +
      select("Priority", "priority", ["All priorities", ...priorities]) +
      '<button id="reset">Reset</button></div><div id="results"></div></section>';
    const search = document.querySelector("#search"),
      status = document.querySelector("#status"),
      priority = document.querySelector("#priority");
    function update() {
      const q = search.value.trim().toLowerCase();
      document.querySelector("#results").innerHTML = ticketRows(
        visible().filter(
          (t) =>
            (t.id + " " + t.subject).toLowerCase().includes(q) &&
            (!status.selectedIndex || status.value === t.status) &&
            (!priority.selectedIndex || priority.value === t.priority),
        ),
      );
    }
    search.oninput = status.onchange = priority.onchange = update;
    document.querySelector("#reset").onclick = () => {
      search.value = "";
      status.selectedIndex = priority.selectedIndex = 0;
      update();
    };
    update();
    return;
  }
  const ticket = id && findTicket(id);
  if (page !== "create-ticket" && !ticket) {
    content.innerHTML =
      heading("Ticket unavailable") + link(listPage, "Return to tickets");
    return;
  }
  if (["edit-ticket", "create-ticket"].includes(page)) {
    const edit = page === "edit-ticket";
    content.className = "panel ticket-form";
    content.innerHTML = formPage(
      edit ? "Edit ticket" : "Create a ticket",
      input("Subject", "subject", "text", 'maxlength="100"') +
        '<label>Description<textarea id="description" name="description" required maxlength="2000" rows="5"></textarea></label>' +
        select("Category", "category", categories) +
        select("Priority", "priority", priorities),
      edit ? "Save changes" : "Create ticket",
    );
    if (edit)
      for (const key of ["subject", "description", "category", "priority"])
        document.getElementById(key).value = ticket[key];
    onSubmit((f) => {
      const saved = saveTicket(edit ? id : null, f);
      redirect(
        edit
          ? "ticket-details.html?id=" +
              encodeURIComponent(saved) +
              "&message=edited"
          : "tickets.html?message=created",
      );
    });
    return;
  }
  content.innerHTML =
    '<p class="kicker">' +
    esc(ticket.id) +
    '</p><h1 id="subject">' +
    esc(ticket.subject) +
    '</h1><section class="panel"><h2>Description</h2><p class="description" id="description">' +
    esc(ticket.description) +
    "</p><dl>" +
    ["category", "priority", "status"]
      .map(
        (k) =>
          "<dt>" + k + '</dt><dd id="' + k + '">' + esc(ticket[k]) + "</dd>",
      )
      .join("") +
    '</dl><div class="actions">' +
    (admin
      ? select("Update status", "new-status", statuses) +
        '<button id="update-status">Save status</button><button class="danger" id="delete">Delete ticket</button>'
      : link(
          "edit-ticket.html?id=" + encodeURIComponent(id),
          "Edit ticket",
          "primary",
        )) +
    link(listPage, "Back to tickets") +
    "</div></section>";
  if (admin) {
    const s = document.querySelector("#new-status");
    s.value = ticket.status;
    document.querySelector("#update-status").onclick = () => {
      administer(id, s.value);
      document.querySelector("#status").textContent = s.value;
      note("Status updated successfully.");
    };
    document.querySelector("#delete").onclick = () => {
      if (
        confirm(
          "Delete " + ticket.id + "? This removes the ticket permanently.",
        )
      ) {
        administer(id, null);
        redirect("manage-tickets.html?message=deleted");
      }
    };
  }
}
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
render();

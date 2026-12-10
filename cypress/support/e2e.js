Cypress.Commands.add("page", (file) =>
  cy.visit(new URL(file, Cypress.config("baseUrl").replace(/\/?$/, "/")).href),
);
Cypress.Commands.add("signIn", (name, password) => {
  cy.page("login.html");
  cy.get("#username").type(name);
  cy.get("#password").type(password, { log: false });
  cy.get("#submit").click();
  cy.get("#identity").should("have.text", name);
});
beforeEach(() => {
  cy.page("index.html");
  cy.window().then((w) => {
    const prefix = "qahelpdesk.v1:" + new URL(".", w.location.href).pathname;
    w.localStorage.removeItem(prefix + ":data");
    w.sessionStorage.removeItem(prefix + ":session");
  });
  cy.reload();
  cy.fixture("demo").as("demo");
});
afterEach(function () {
  if (this.currentTest.state === "passed")
    cy.screenshot(this.currentTest.title.replace(/[^A-Za-z0-9 -]/g, ""), {
      capture: "viewport",
    });
});

const demoMs = Number(Cypress.expose("demoMs") || 0);

if (demoMs > 0) {
  Cypress.Commands.overwrite("click", (original, ...args) =>
    Cypress.Promise.delay(demoMs)
      .then(() => original(...args))
  );
}

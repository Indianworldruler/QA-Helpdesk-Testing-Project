describe("QA Helpdesk", () => {
  it("TC-03 | Invalid user login | Negative", function () {
    const d = this.demo;
    cy.page("login.html");
    cy.get("#username").type(d.username);
    cy.get("#password").type("incorrect", { log: false });
    cy.get("#submit").click();
    cy.get("#notice").should("contain", "Incorrect username or password");
    cy.page("user-dashboard.html");
    cy.url().should("include", "login.html");
    cy.get("#identity").should("not.exist");
  });
});

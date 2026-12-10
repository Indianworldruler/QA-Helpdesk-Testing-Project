describe("QA Helpdesk", () => {
  it("TC-01 | New user registration | Functional", function () {
    const d = this.demo;
    cy.page("signup.html");
    cy.get("#username").type(d.uniqueUser);
    cy.get("#password,#confirm").each((el) =>
      cy.wrap(el).type("Student@123", { log: false }),
    );
    cy.get("#submit").click();
    cy.get("#notice").should("contain", "Registration successful");
    cy.reload();
    cy.signIn(d.uniqueUser, "Student@123");
    cy.url().should("include", "user-dashboard.html");
  });
});

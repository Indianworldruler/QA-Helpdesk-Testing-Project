describe("QA Helpdesk", () => {
  it("TC-05 | Create support ticket | CRUD – Create", function () {
    const d = this.demo;
    cy.signIn(d.username, d.password);
    cy.contains("aside a", "Create a ticket").click();
    cy.get("#subject").type("Audio output missing");
    cy.get("#description").type("The headset has no audio output.");
    cy.get("#category").select("Hardware");
    cy.get("#priority").select("High");
    cy.get("#submit").click();
    cy.get("#notice").should("contain", "Ticket created successfully");
    cy.contains("tbody tr", "Audio output missing")
      .should("contain", "High")
      .and("contain", "Open");
  });
});

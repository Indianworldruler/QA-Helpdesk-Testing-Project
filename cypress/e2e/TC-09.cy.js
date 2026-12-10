describe("QA Helpdesk", () => {
  it("TC-09 | Search and filter tickets | Functional", function () {
    const d = this.demo;
    cy.signIn(d.username, d.password);
    cy.contains("aside a", "My tickets").click();
    const ids = () =>
      cy
        .get("tbody tr")
        .then((rows) => Array.from(rows, (r) => r.dataset.ticket));
    ids().as("original");
    cy.get("#search").type("VPN");
    cy.get("tbody tr").should("have.length", 1).and("contain", d.subject);
    cy.get("#search").clear();
    cy.get("#status").select("In Progress");
    cy.get("#priority").select("Low");
    cy.get("tbody tr")
      .should("have.length", 1)
      .and("contain", "Printer queue paused");
    cy.get("#priority").select("High");
    cy.get("tbody tr").should("not.exist");
    cy.get("#reset").click();
    cy.get("@original").then((original) =>
      ids().should("deep.equal", original),
    );
  });
});

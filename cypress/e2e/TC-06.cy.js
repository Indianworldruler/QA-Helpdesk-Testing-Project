describe("QA Helpdesk", () => {
  it("TC-06 | View support ticket | CRUD – Read", function () {
    const d = this.demo;
    cy.signIn(d.username, d.password);
    cy.contains("aside a", "My tickets").click();
    cy.window()
      .then((w) => {
        const key =
          "qahelpdesk.v1:" + new URL(".", w.location.href).pathname + ":data";
        return JSON.parse(w.localStorage.getItem(key)).tickets.find(
          (t) => t.id === d.seed,
        );
      })
      .as("stored");
    cy.contains("tbody a", d.subject).click();
    cy.get("@stored").then((ticket) => {
      for (const field of [
        "subject",
        "description",
        "category",
        "priority",
        "status",
      ])
        cy.get("#" + field).should("have.text", ticket[field]);
    });
  });
});

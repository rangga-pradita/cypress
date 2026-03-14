describe("User E2E Testing", () => {

  beforeEach(() => {
    cy.visit("/");
  });

  it("should fetch 10 users", () => {

    cy.intercept("GET", "https://jsonplaceholder.typicode.com/users").as("getUsers");

    cy.contains("Ambil User").click();

    cy.wait("@getUsers");

    cy.get(".user-item").should("have.length", 10);

  });

 it("should show error when form empty", () => {
  cy.visit("http://localhost:5173");

  cy.contains("Buat User").click();

  cy.contains("Masukan data user!").should("exist");
});

  it("should create user successfully", () => {
  cy.visit("http://localhost:5173");

  cy.get(".name-input").type("Admin");
  cy.get(".email-input").type("admin@gmail.com");
  cy.get(".phone-input").type("081234");

  cy.contains("Buat User").click();

  cy.contains("Berhasil membuat user!").should("exist");
});

});
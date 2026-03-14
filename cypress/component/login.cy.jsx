import LoginForm from "../../src/components/login";

describe("Login Component Test", () => {

  it("renders title", () => {

    cy.mount(<LoginForm />);

    cy.contains("Hello Jayjay Cypress Student").should("exist");

  });

  it("shows validation error", () => {

    cy.mount(<LoginForm />);

    cy.contains("Buat User").click();

    cy.contains("Masukan data user!").should("exist");

  });

});
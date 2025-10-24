// NOTE: Would fail on real site due to CAPTCHA, so stubbed in mocks

describe("Canva Login Page", () => {
  const loginUrl = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  beforeEach(() => {
      cy.visit(loginUrl);
  });

  it("should render login form correctly", () => {
      cy.get("input[name='username']").should("be.visible");
      cy.get("input[name='password']").should("be.visible");
      cy.get("button[type='submit']").should("be.visible").and("not.be.disabled");
  });

  it("should enable login button when fields are empty", () => {
    cy.get("button[type='submit']").should("be.enabled");
  });

    it("should show validation error for invalid username", () => {
      cy.get("input[name='username']").type("invalidUsername");
    cy.get("input[name='password']").type("Password123");
    cy.get("button[type='submit']").click();

        cy.contains("Invalid credentials").should("be.visible");
  });

  it("should show error on wrong credentials", () => {
      cy.get("input[name='username']").type("Admin");
    cy.get("input[name='password']").type("WrongPass123");
    cy.get("button[type='submit']").click();

      cy.contains("Invalid credentials").should("be.visible");
  });

    it("should allow login button when valid username & password provided", () => {
      cy.get("input[name='username']").type("Admin");
    cy.get("input[name='password']").type("admin123");
    cy.get("button[type='submit']").should("not.be.disabled");
  });
});
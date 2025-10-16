describe("Login Page", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173"); // adjust to your dev server
  });

  it("renders login form", () => {
    cy.get("input[placeholder='Email']").should("exist");
    cy.get("input[placeholder='Password']").should("exist");
  });

  it("logs in successfully", () => {
    cy.intercept("POST", "/api/login", {
      statusCode: 200,
      body: { user: { id: 1 }, token: "fake-token" },
    }).as("loginRequest");

    cy.get("input[placeholder='Email']").type("test@example.com");
    cy.get("input[placeholder='Password']").type("password123");
    cy.contains("Submit").click();

    cy.wait("@loginRequest");
    cy.url().should("include", "/home/1");
  });
});

describe("login", () => {
  it("Deve logar com sucesso", () => {
    cy.start();
    cy.submitLogin("papito@webdojo.com", "katana123");

    cy.contains("h1", "Dashboard").should("be.visible");
    cy.get("[data-cy='user-name']").should("be.visible").and("have.text", "Fernando Papito");
    cy.get("[data-cy='welcome-message']").should("be.visible").and("have.text", "Olá QA, esse é o seu Dojo para aprender Automação de Testes.");
  });

  it("Não deve logar com senha inválida", () => {
    cy.start();
    cy.submitLogin("papito@webdojo.com", "senhaErrada");
    cy.contains("Acesso negado! Tente novamente.").should("be.visible");
  });

  it("Não deve logar com usuário inválido", () => {
    cy.start();
    cy.submitLogin("emailinvalido@hotmail.com", "katana123");
    cy.contains("Acesso negado! Tente novamente.").should("be.visible");
  });
});

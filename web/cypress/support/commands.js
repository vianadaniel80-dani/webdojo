// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })

//Inicialização do teste
Cypress.Commands.add("start", () => {
  cy.viewport(1440, 900);
  cy.visit("http://localhost:3000");
});

//Submeter Login de Entrada
Cypress.Commands.add("submitLogin", (email, senha) => {
  cy.get("#email").type(email);
  cy.get("#password").type(senha);

  cy.contains("button", "Entrar").click();
});

//Redirecionamento para as páginas a partir da tela de Dashboard
Cypress.Commands.add("goTo", (buttonName, pageTitle) => {
  cy.contains("button", buttonName).click();
  cy.contains("h1", pageTitle).should("be.visible");
});

//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

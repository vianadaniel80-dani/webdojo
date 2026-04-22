describe("Página Consultoria", () => {
  it("Realizando acesso a página de Consultoria", () => {
    cy.start();
    cy.submitLogin("papito@webdojo.com", "katana123");

    cy.goTo("Formulários", "Consultoria");

    cy.get("input[placeholder='Digite seu nome completo']").type("Fernando Papito");
    cy.get("input[placeholder='Digite seu email']").type("fernando@teste.com");
    cy.get("input[placeholder='(00) 00000-0000'").type("11969967889").should("have.value", "(11) 96996-7889");
    cy.contains("label", "Tipo de Consultoria").parent().find("select").select("Individual");
    cy.contains("label", "Pessoa Física").find("input").check();
    cy.contains("label", "CPF").parent().find("input[type='text']").type("942.550.990-57").should("have.value", "942.550.990-57");

    const channelsDiscovery = ["Instagram", "LinkedIn", "YouTube", "Udemy", "Indicação de Amigo"];

    channelsDiscovery.forEach((channel) => {
      cy.contains("label", channel).find("input[type='checkbox']").check();
    });

    cy.get("input[type='file']").selectFile("./cypress/fixtures/documentoTeste.pdf", { force: true });

    // cy.get("textarea[placeholder='Descreva mais detalhes sobre sua necessidade']").type("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam lacinia metus odio, ut aliquam ligula cursus a. Cras efficitur ipsum et massa tincidunt, id tincidunt nulla placerat. Maecenas tempor magna at auctor elementum. In tristique auctor arcu, sed venenatis magna ultrices et. Duis urna ex, fringilla et accumsan ut, eleifend at libero. Suspendisse mollis ipsum quis eros mattis sollicitudin.");
    cy.get("textarea[placeholder='Descreva mais detalhes sobre sua necessidade']").type("Texto teste 123");

    const technologies = ["Cypress", "Selenium", "WebDriverIO", "RobotFramework", "PlayWrite"];

    technologies.forEach((tecnlogia) => {
      cy.contains("label", "Tecnologias").parent().find("input").type(tecnlogia).type("{enter}");
      cy.contains("label", "Tecnologias").parent().contains("span", tecnlogia).should("be.visible");
    });

    cy.contains("label", "termos de uso").find("input").check();
    cy.contains("button", "Enviar formulário").click();
    cy.contains("p", "Sua solicitação de consultoria foi enviada com sucesso! Em breve, nossa equipe entrará em contato através do email fornecido.").should("be.visible");
  });
});

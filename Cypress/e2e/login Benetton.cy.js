describe('Login Benetton', () => {
  it('deve preencher login, senha e clicar no botão de login', () => {
    cy.visit('https://it.benetton.com/log-in?rurl=1');

    // 1. Preenche o e-mail
    cy.get('#login-form-email').type('fabiolasollner@gmail.com');

    // 2. Preenche a senha
    cy.get('#login-form-password').type('Mf132409');

    // 3. Clica no botão "ACCEDI"
    // O Cypress vai procurar o <button> que contém o texto 'ACCEDI'
    cy.contains('button', 'Accedi').click();

    // 4. (Opcional) Aceita cookies se a barra aparecer
    // cy.contains('ACCETTA TUTTI I COOKIE').click();
  });
});
 describe('Login Benetton', () => {
  it('deve exibir mensagem de erro ao tentar login com credenciais inválidas', () => {
    cy.visit('https://it.benetton.com/log-in?rurl=1');

    cy.get('#login-form-email').type('usuario.invalido@exemplo.com');
    cy.get('#login-form-password').type('SenhaErrada123');
    cy.contains('button', 'Accedi').click();

    cy.get('.alert.alert-danger', { timeout: 10000 })
      .should('be.visible')
      .invoke('text')
      .then((text) => {
        expect(text).to.match(/Login o password (errati|non validi)/);
      });
  });
});

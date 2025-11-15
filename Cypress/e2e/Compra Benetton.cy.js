// Ignorar erros de scripts externos
Cypress.on('uncaught:exception', (err) => {
  return false;
});

describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://it.benetton.com/log-in?rurl=1')
  })
});

it('Compra Benetton', function() {
  cy.visit('https://it.benetton.com/log-in?rurl=1', { timeout: 120000 });
  
  cy.get('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll').click({ force: true });
  cy.get('#login-form-email').click().type('fabiolasollner@gmail.com');
  cy.get('[name="loginPassword"]').click().type('Mf132409');
  cy.get('#login [name="login-form"] button.btn').click();

  cy.get('i.icon-hamburger').click();
  cy.get('a[data-gtm-label2="KIDS"] span').click();
  cy.get('#bambino-6---14-anni-menu-trigger span.menu-item-title').click();
  cy.get('#bambino-6---14-anni-menu-target div:nth-child(3) > div.content-col-items > div:nth-child(1) > div.content-item-title > a.no-tab').click();

  cy.get('#product-search-results img[alt="Giubbotto imbottito in nylon sfumato Bambino"]')
    .scrollIntoView()
    .click({ force: true });

  cy.get('div.ub-emb-mobile.ub-emb-visible > button.ub-emb-close')
    .scrollIntoView()
    .click({ force: true });

  cy.get('ul.default-attribute-panel.attribute-list li:nth-child(2) button.btn').click();
  cy.get('#maincontent div.attributes button.add-to-cart').click();
  cy.get('#atc-feedback-popover a.checkout-btn').click();

  // ✅ Correção aplicada aqui
  cy.get('#checkout-app div.checkout-sidebar')
    .scrollIntoView()
    .click({ force: true });

  cy.get('#shipToAddress label').click();
  cy.get('#radio-shipToAddress').check();
});


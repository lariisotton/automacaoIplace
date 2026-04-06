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


Cypress.Commands.add('loginByApi', () => {
  return cy.request('POST', Cypress.env('auth_api_url'), {
    username: Cypress.env('auth_user'),
    password: Cypress.env('auth_pass'),
    requestOTP: false,
    siteId: Cypress.env('site_id')
  }).then((resp) => {
    const token = resp.body?.data?.access_token;
    expect(token).to.be.a('string').and.not.be.empty;

    cy.setCookie('access_token', token);
  });
});

Cypress.Commands.add('clearCart', () => {
  cy.log('Limpando carrinho...');
  return cy.getCookie('access_token').then((cookie) => {
    const token = cookie.value;
    const siteId = Cypress.env('site_id');
    const baseUrl = Cypress.env('base_url');

    return cy.request({
      method: 'GET',
      url: `${baseUrl}/ccstore/v1/orders/current/items`,
      headers: {
        'accept': 'application/json',
        'authorization': `Bearer ${token}`,
        'x-ccsite': siteId
      }
    }).then((response) => {
      const items = response.body.items || [];
      cy.log(`Encontrados ${items.length} itens no carrinho`);
      if (items.length > 0) {
        const commerceItemIds = items.map(item => item.commerceItemId);
        cy.log(`Removendo ${commerceItemIds.length} itens do carrinho`);

        return cy.request({
          method: 'POST',
          url: `${baseUrl}/ccstore/v1/orders/current/items/delete`,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            'x-ccsite': siteId
          },
          body: {
            commerceItemIds: commerceItemIds
          }
        }).then(() => {
          cy.log('Carrinho limpo com sucesso');
        });
      } else {
        cy.log('Carrinho já estava vazio');
      }
    });
  });
});
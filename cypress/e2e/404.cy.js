describe('template spec', () => {



  it('Testar em 404', () => {
    cy.visit('https://a7799514c1tst-store.occa.ocs.oraclecloud.com/occ-live/iplacesite/gjghjg', {
      failOnStatusCode: false,
      auth: {
        username: Cypress.env('username'),
        password: Cypress.env('password'),
      },

    });
    cy.get('[id="404"]')
      .first()
      .within(() => {
        cy.contains('404').should('be.visible');
        cy.contains('Página não encontrada').should('be.visible');
        cy.contains('Continuar comprando').should('be.visible');
      });
  })
})
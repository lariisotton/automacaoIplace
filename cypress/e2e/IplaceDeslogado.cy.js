describe('Acessar Iplace Deslogado', () => {

    beforeEach(() => {
        cy.viewport(1920, 1080);

        cy.visit('https://a7799514c1tst-store.occa.ocs.oraclecloud.com/occ-live/iplacesite/home', {
            auth: {
                username: Cypress.env('username'),
                password: Cypress.env('password'),
            },
        });
        cy.wait(5000);
            Cypress.on('uncaught:exception', () => false);
    });

    it('fazer busca | adicionar produto ao carrinho', () => {

        cy.wait(3000);
        cy.get('input[data-test="header-busca"]')
            .should('be.visible')
            .click()
            .type('acessorios')
            .type('{enter}');

        cy.wait(5000); 

        cy.get('[data-test="btn-aceitar"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(5000);

        cy.get('[data-test="comprar-agora-categoria"]')
            .first()
            .should('be.visible')
            .click();
        
        cy.wait(5000);

        cy.get('[data-test="btn-adicionar-ao-carrinho"]')
            .should('be.visible')
            .click();

        cy.wait(4000);

        cy.get('[data-test="ir-ao-carrinho"]')
            .should('be.visible')
            .click();
    });

    // it('Categoria | adicionar produto ao carrinho', () => {
    //     cy.get('[data-test="header-subcategoria"]')
    //         .eq(2)
    //         .click({ force: true });

    //     cy.wait(4000);

    //     cy.get('[data-test="btn-aceitar"]')
    //         .should('be.visible')
    //         .and('not.be.disabled')
    //         .click();

    //     cy.wait(4000);

    //     cy.get('[data-test="btn-colecao-comprar"]')
    //         .first()
    //         .click();

    //     cy.wait(4000);

    //     cy.contains('button', 'Comprar')
    //         .first()
    //         .should('be.visible')
    //         .click();
    
    // });
});
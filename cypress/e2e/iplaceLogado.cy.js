describe('Iplace Logado', () => {

    beforeEach(() => {
        cy.viewport(1920, 1080);
        cy.loginByApi().then(() => {
            cy.clearCart();
            cy.visit('https://a7799514c1tst-store.occa.ocs.oraclecloud.com/occ-live/iplacesite/home', {
                auth: {
                    username: Cypress.env('username'),
                    password: Cypress.env('password'),
                },
            });
            cy.wait(5000);
            Cypress.on('uncaught:exception', () => false);

        });
    });

    it('fazer busca | fechar pedido pix', () => {
        cy.intercept('POST', '**/ccstore/v1/orders/current/**').as('createOrder');

        cy.wait(3000);
        cy.get('input[data-test="header-busca"]')
            .should('be.visible')
            .click()
            .type('iphone 17')
            .type('{enter}')
            .wait(5000);

        cy.log('Busca realizada com sucesso');

        cy.wait(5000);

        cy.get('[data-test="comprar-agora-categoria"]')
            .first()
            .should('be.visible')
            .click();

        cy.wait(5000);

        cy.get('[data-test="btn-adicionar-ao-carrinho"]')
            .should('be.visible')
            .click();

        cy.wait(5000);
        cy.log('adicionado ao carrinho com sucesso');

        cy.get('[data-test="finalizar-compra-minicart"]')
            .should('be.visible')
            .click();

        cy.wait(3000);
        cy.log('Produto adicionado ao carrinho');
        
        cy.wait(3000);
        cy.get('[data-test="continuar-para-pagamento"]')
            .should('be.visible') 
            .click();

        cy.wait(3000);
        cy.log('Continuando para a página de pagamento');

        cy.get('[data-test="metodo-pix"]')
            .should('be.visible')
            .click();

        cy.wait(3000);
        cy.log('Método de pagamento Pix selecionado');

        cy.get('[data-test="finalizar-pix"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait('@createOrder');
        
        cy.log('Pedido finalizado com sucesso');
        
        cy.wait(7000);
        
        cy.wait('@createOrder');
        
        // cy.get('[data-test="txt-confirmacao-compra"]')
        //     .should('contain.text', 'Obrigado por comprar na iPlace');

        // cy.wait(3000);

    });

    it('categoria | fechar pedido cartão de crédito', () => {
        cy.get('[data-test="header-subcategoria"]')
            .eq(2)
            .click({ force: true });

        cy.wait(3000);

        cy.get('[data-test="btn-colecao-comprar"]')
            .first()
            .click();

        cy.wait(3000);

        cy.contains('button', 'Comprar')
            .first()
            .click();

        cy.wait(3000);

        cy.get('[data-test="btn-adicionar-ao-carrinho"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(3000);

        cy.get('[data-test="finalizar-compra-minicart"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(3000);

        cy.get('[data-test="continuar-para-pagamento"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(5000);

        cy.get('[data-test="metodo-cartao"]')
            .should('be.visible')
            .click();

        cy.get('[data-test="numero-cartao"]')
            .should('be.visible')
            .type('4111111111111111');

        cy.get('[data-test="nome-cartao"]')
            .should('be.visible')
            .type('Larissa Teste');

        cy.get('[data-test="cpf-cartao"]')
            .should('be.visible')
            .type('976.361.690-53');

        cy.get('[data-test="mes-vencimento-cartao"]')
            .should('be.visible')
            .select('12');

        cy.get('[data-test="ano-vencimento-cartao"]')
            .select('2045');

        cy.get('[data-test="cvv"]')
            .should('be.visible')
            .type('123');

        cy.get('[data-test="salvar-dados-cartao"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(10000);

        // cy.get('[data-test="txt-confirmacao-compra"]')
        //     .should('contain.text', 'Obrigado por comprar na iPlace');

        // cy.wait(3000);
    });

    it.only('categoria | fechar pedido dois cartões', () => {
        cy.get('[data-test="header-subcategoria"]')
            .eq(5)
            .click({ force: true });

        cy.wait(3000);

        cy.get('[data-test="btn-colecao-comprar"]')
            .first()
            .click();

        cy.wait(3000);

        cy.contains('button', 'Comprar')
            .first()
            .click();

        cy.wait(3000);

        cy.get('[data-test="btn-adicionar-ao-carrinho"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(3000);

        cy.get('[data-test="finalizar-compra-minicart"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(3000);

        cy.get('[data-test="continuar-para-pagamento"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(5000);

        cy.get('[data-test="metodo-dois-cartoes"]')
            .should('be.visible')
            .click();

        cy.wait(5000);

        cy.get('[data-test="valor-cartao1"]')
            .should('be.visible')
            .type('500,00');

        cy.wait(3000);

            cy.get('[data-test="informar-dados-cartao1"]')
            .should('be.visible')
            .click();

        cy.get('[data-test="numero-cartao1"]')
            .should('be.visible')
            .type('4111111111111111');

        cy.get('[data-test="nome-cartao1"]')
            .should('be.visible')
            .type('Larissa Teste');

        cy.get('[data-test="cpf-cartao1"]')
            .should('be.visible')
            .type('976.361.690-53');

        cy.get('[data-test="mes-vencimento-cartao1"]')
            .should('be.visible')
            .select('12');

        cy.get('[data-test="ano-vencimento-cartao1"]')
            .select('2045');

        cy.get('[data-test="cvv-cartao1"]')
            .should('be.visible')
            .type('123');

        cy.get('[data-test="btn-confirmar-valor-cartao1"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(3000);

        cy.get('[data-test="btn-informar-cartao2"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(3000);

        cy.get('[data-test="numero-cartao-cartao2"]')
            .should('be.visible')
            .type('4716469218792111');

        cy.get('[data-test="nome-cartao-cartao2"]')
            .should('be.visible')
            .type('Larissa Teste');

        cy.get('[data-test="cpf-cartao-cartao2"]')
            .should('be.visible')
            .type('976.361.690-53');

        cy.get('[data-test="mes-vencimento-cartao2"]')
            .should('be.visible')
            .select('12');

        cy.get('[data-test="ano-vencimento-cartao2"]')
            .select('2045');

        cy.get('[data-test="cvv-cartao2"]')
            .should('be.visible')
            .type('123');

        cy.get('[data-test="btn-finalizar-compra-dois-cartoes"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(10000);

        // cy.get('[data-test="txt-confirmacao-compra"]')
        //     .should('contain.text', 'Obrigado por comprar na iPlace');

        // cy.wait(3000);
    });

    it.only('categoria | fechar pedido pix e cartão', () => {
        cy.wait(3000);
        cy.get('input[data-test="header-busca"]')
            .should('be.visible')
            .click()
            .type('watch')
            .type('{enter}');

        cy.wait(5000); 

        cy.get('[data-test="comprar-agora-categoria"]')
            .eq(7)
            .click();

        cy.wait(5000);

        cy.get('[data-test="btn-adicionar-ao-carrinho"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(3000);

        cy.get('[data-test="ir-ao-carrinho"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(5000);

        // inicio da validação de valores no carrinho
        const toNumber = (text) => {
            const normalized = text.replace(/[\.\sR$]/g, '').replace(',', '.');
            const match = normalized.match(/\d+(?:\.\d+)?/g);
            if (!match) {
                return NaN;
            }
            const numString = match.join('');
            return parseFloat(numString);
        };

        cy.get('[data-test="valor-produto"]')
            .invoke('text')
            .then((valorProdutoText) => {
                const valorProdutoNumber = toNumber(valorProdutoText);

                cy.get('[data-test="valor-total-carrinho"]')
                    .invoke('text')
                    .then((valorTotalText) => {
                        const valorTotalNumber = toNumber(valorTotalText);

                        expect(valorProdutoNumber, 'valor do produto').to.be.a('number');
                        expect(valorTotalNumber, 'valor total').to.be.a('number');

                        cy.log(`Valor do produto: ${valorProdutoNumber}`);
                        cy.log(`Valor total do carrinho: ${valorTotalNumber}`);

                        expect(valorProdutoNumber).to.equal(valorTotalNumber);
                    });
            });
        
        // fim da validação de valores no carrinho

        cy.get('[data-test="btn-carrinho-fechar"]')
            .should('be.visible')
            .click();

        cy.wait(5000);

        cy.get('[data-test="continuar-para-pagamento"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();        

        cy.wait(5000);

        cy.get('[data-test="metodo-pix-cartao"]')
            .should('be.visible')
            .click();

        cy.wait(5000);

        cy.get('[data-test="valor-cartao-pix"]')
            .should('be.visible')
            .clear()
            .type('100,00');

        cy.get('[data-test="informar-dados-cartaopix"]')
            .should('be.visible')
            .click();

        cy.get('[data-test="numero-cartaopix"]')
            .should('be.visible')
            .type('4111111111111111');

        cy.get('[data-test="nome-cartaopix"]')
            .should('be.visible')
            .type('Larissa Teste');

        cy.get('[data-test="cpf-cartaopix"]')
            .should('be.visible')
            .type('976.361.690-53');

        cy.get('[data-test="mes-vencimento-cartaopix"]')
            .should('be.visible')
            .select('12');

        cy.get('[data-test="ano-vencimento-cartaopix"]')
            .select('2045');

        cy.get('[data-test="cvv-cartaopix"]')
            .should('be.visible')
            .type('123');

        cy.wait(5000);

        cy.get('[data-test="btn-confirmar-dados-cartaopix"]')
            .should('be.visible')
            .and('not.be.disabled')
            .click();

        cy.wait(5000);

        cy.contains('button', 'Finalizar compra')
            .should('be.visible')
            .click();

        cy.wait(10000); 
    });

    it('categoria | fechar pedido voucher', () => {
        cy.wait(3000);
        
        const voucher = Cypress.env('voucher_code');
        
        if (voucher) {
            cy.get('input[data-test="header-busca"]')
                .should('be.visible')
                .click()
                .type('watch')
                .type('{enter}');

            cy.wait(5000);

            cy.get('[data-test="comprar-agora-categoria"]')
                .eq(7)
                .click();

            cy.wait(5000);

            cy.get('[data-test="btn-adicionar-ao-carrinho"]')
                .should('be.visible')
                .and('not.be.disabled')
                .click();

            cy.wait(3000);

            cy.get('[data-test="ir-ao-carrinho"]')
                .should('be.visible')
                .and('not.be.disabled')
                .click();

            cy.wait(5000);

            cy.get('[data-test="btn-carrinho-fechar"]')
                .should('be.visible')
                .click();

            cy.wait(5000);

            cy.get('[data-test="continuar-para-pagamento"]')
                .should('be.visible')
                .and('not.be.disabled')
                .click();

            cy.wait(5000);

            cy.get('[data-test="metodo-voucher"]')
                .should('be.visible')
                .click();

            cy.wait(5000);

            cy.get('input[type="text"]')
                .first()
                .should('be.visible')
                .clear()
                // .type('T1818720');
                .type(voucher)
                .type('{enter}');

            cy.wait(5000);

            cy.get('[data-test="btn-finalizar-pedido-voucher"]')
                .should('be.visible')
                .and('not.be.disabled')
                .click();

            cy.contains('div', 'Pix').click();

            

            cy.get('[data-test="finalizar-pix"]')
                .should('be.visible')
                .and('not.be.disabled')
                .click();

            // cy.wait(10000);
        } else {
            cy.log('Voucher não encontrado. Verifique as variáveis de ambiente.');
        }
    });

});
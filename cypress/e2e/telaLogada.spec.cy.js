describe('Validações com usuário logado - tela de compra', () => {

    it('Deve logar com usuário válido, selecionar mochila e visualizar detalhes', () => {
        cy.visit('https://www.saucedemo.com/')
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
        cy.get('.app_logo').contains('Swag Labs')
        cy.get('.app_logo').contains('Sauce Labs Backpack').click()
        cy.get('.app_logo').contains('Sauce Labs Backpack')
        cy.get('.app_logo').contains('$29.99')
    });
});
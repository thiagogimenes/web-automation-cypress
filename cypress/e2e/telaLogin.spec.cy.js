const { baseUrl } = '..\..\..\cypress.config.js';

describe('Deve fazer login no site', () => {

  it('Deve logar com uma senha válida', () => {

    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('.app_logo').contains('Swag Labs')
  })

  it('Não deve logar com senha inválida', () => {

    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('123')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').contains('Username and password do not match any user in this service')
  })

  it('Não deve logar com usuário bloqueado', () => {

    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('locked_out_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').contains('Epic sadface: Sorry, this user has been locked out.')
  });
})
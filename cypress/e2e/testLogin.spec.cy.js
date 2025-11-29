describe('Deve fazer login no site', () => {
  it('passes', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('.app_logo').contains('Swag Labs')
  })
})

describe('Deve falhar login', () => {
  it('passes', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('123')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').contains('Username and password do not match any user in this service')
  })
})
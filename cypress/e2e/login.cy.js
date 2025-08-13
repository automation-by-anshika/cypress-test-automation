describe('Saucedemo Login Feature Tests', () => {
 beforeEach(() => {
    cy.visit('/');
  });

  it('1. should login successfully with valid credentials', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('2. should show error for invalid password', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('wrong_password');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Epic sadface');
  });

  it('3. should show error when username is empty', () => {
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Username is required');
  });

  it('4. should show error when password is empty', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Password is required');
  });

  it('5. should show error when both fields are empty', () => {
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Username is required');
  });

  it('6. should ensure password input is masked', () => {
    cy.get('#password').should('have.attr', 'type', 'password');
  });

  it('7. should show error with invalid username', () => {
    cy.get('#user-name').type('invalid_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Epic sadface');
  });

  it('8. should verify login is case sensitive', () => {
    cy.get('#user-name').type('Standard_User'); // wrong case
    cy.get('#password').type('Secret_Sauce');   // wrong case
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Epic sadface');
  });

  it('9. should clear fields on page refresh', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.reload();
    cy.get('#user-name').should('have.value', '');
    cy.get('#password').should('have.value', '');
  });

  it('10. should not allow simple SQL injection', () => {
    cy.get('#user-name').type("standard_user' OR '1'='1");
    cy.get('#password').type('anything');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Epic sadface');
  });
});

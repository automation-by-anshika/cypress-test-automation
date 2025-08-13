describe('Saucedemo Login Extended Test Suite', () => {
  const baseUrl = 'https://www.saucedemo.com/';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('TC_LOGIN_001 - Login from incognito (simulated fresh cookies)', () => {
    cy.clearCookies();
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('TC_LOGIN_002 - Simulate multiple browsers sessions (sequential)', () => {
    // Session 1: Chrome simulated
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');

    // Clear session to simulate another browser
    cy.clearCookies();
    cy.visit(baseUrl);

    // Session 2: Firefox simulated
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
  });

  it('TC_LOGIN_003 - Verify password masking', () => {
    cy.get('#password').should('have.attr', 'type', 'password');
  });

  it('TC_LOGIN_004 - Login using Enter key', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce{enter}');
    cy.url().should('include', '/inventory.html');
  });

  it('TC_LOGIN_005 - SQL Injection attempt should fail', () => {
    cy.get('#user-name').type("' OR '1'='1");
    cy.get('#password').type("' OR '1'='1");
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Epic sadface');
  });

  it('TC_LOGIN_006 - Handle long input strings gracefully', () => {
    const longInput = 'a'.repeat(500);
    cy.get('#user-name').type(longInput);
    cy.get('#password').type(longInput);
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'Epic sadface');
  });

  it('TC_LOGIN_007 - Copy-paste behavior in password', () => {
    cy.window().then((win) => {
      win.navigator.clipboard.writeText('secret_sauce');
    });
    cy.get('#password').invoke('val', 'secret_sauce').should('have.value', 'secret_sauce');
  });

  it('TC_LOGIN_008 - Session check after logout', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').click();
    cy.url().should('eq', baseUrl);

    cy.go('back');
    cy.url().should('eq', baseUrl);
  });


});
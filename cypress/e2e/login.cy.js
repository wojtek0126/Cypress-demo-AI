const VALID_EMAIL = 'qa.tester@lokey.com';
const VALID_PASSWORD = 'Passw0rd!';

const fillAndSubmit = (email, password) => {
  if (email !== undefined) cy.get('[data-cy=email]').type(email, { delay: 0 });
  if (password !== undefined) cy.get('[data-cy=password]').type(password, { delay: 0, log: false });
  cy.get('[data-cy=submit]').click();
};

const expectStayOnLogin = () => {
  cy.location('pathname').should('not.include', 'success.html');
};

describe('Basic form testing - login screen', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('TC01 displays the app title and login form', () => {
    cy.title().should('eq', 'Basic form testing');
    cy.contains('h1', 'Basic form testing');
    cy.get('[data-cy=email]').should('be.visible');
    cy.get('[data-cy=password]').should('be.visible').and('have.attr', 'type', 'password');
    cy.get('[data-cy=submit]').should('be.visible').and('contain', 'Submit');
    cy.get('[data-cy=email-error]').should('be.empty');
    cy.get('[data-cy=password-error]').should('be.empty');
  });

  it('TC02 redirects to the success screen when all fields are valid', () => {
    fillAndSubmit(VALID_EMAIL, VALID_PASSWORD);
    cy.location('pathname').should('include', 'success.html');
    cy.get('[data-cy=success-message]').should('have.text', 'Submit successful');
  });

  it('TC03 shows required errors when submitting an empty form', () => {
    fillAndSubmit();
    cy.get('[data-cy=email-error]').should('have.text', 'Email is required');
    cy.get('[data-cy=password-error]').should('have.text', 'Password is required');
    expectStayOnLogin();
  });

  it('TC04 does not show errors before submit', () => {
    cy.get('[data-cy=email]').type('invalid');
    cy.get('[data-cy=password]').type('short');
    cy.get('[data-cy=email-error]').should('be.empty');
    cy.get('[data-cy=password-error]').should('be.empty');
  });

  describe('Email validation', () => {
    ['plainaddress', 'missing-at.com', 'user@', 'user@domain', '@domain.com', 'user name@domain.com'].forEach(
      (email) => {
        it(`TC05 rejects invalid email format: "${email}"`, () => {
          if (email.includes(' ')) {
            // Chrome strips trailing spaces during typing; paste the complete invalid address.
            cy.get('[data-cy=email]').invoke('val', email).trigger('input');
            fillAndSubmit(undefined, VALID_PASSWORD);
          } else {
            fillAndSubmit(email, VALID_PASSWORD);
          }
          cy.get('[data-cy=email-error]').should('have.text', 'Email format is invalid');
          cy.get('[data-cy=password-error]').should('be.empty');
          expectStayOnLogin();
        });
      }
    );

    it('TC06 accepts an email of exactly 50 characters', () => {
      const email = `${'a'.repeat(40)}@lokey.com`;
      expect(email).to.have.length(50);
      fillAndSubmit(email, VALID_PASSWORD);
      cy.location('pathname').should('include', 'success.html');
    });

    it('TC07 rejects an email longer than 50 characters', () => {
      const email = `${'a'.repeat(41)}@lokey.com`;
      expect(email).to.have.length(51);
      fillAndSubmit(email, VALID_PASSWORD);
      cy.get('[data-cy=email-error]').should('have.text', 'Email must be at most 50 characters');
      expectStayOnLogin();
    });
  });

  describe('Password validation', () => {
    it('TC08 accepts a password of exactly 8 characters', () => {
      fillAndSubmit(VALID_EMAIL, 'Abcdef1!');
      cy.location('pathname').should('include', 'success.html');
    });

    it('TC09 rejects a password shorter than 8 characters', () => {
      fillAndSubmit(VALID_EMAIL, 'Abcde1!');
      cy.get('[data-cy=password-error]').should('have.text', 'Password must be at least 8 characters');
      expectStayOnLogin();
    });

    it('TC10 accepts a password of exactly 200 characters', () => {
      const password = `Aa1!${'a'.repeat(196)}`;
      expect(password).to.have.length(200);
      fillAndSubmit(VALID_EMAIL, password);
      cy.location('pathname').should('include', 'success.html');
    });

    it('TC11 rejects a password longer than 200 characters', () => {
      const password = `Aa1!${'a'.repeat(197)}`;
      expect(password).to.have.length(201);
      fillAndSubmit(VALID_EMAIL, password);
      cy.get('[data-cy=password-error]').should('have.text', 'Password must be at most 200 characters');
      expectStayOnLogin();
    });

    [
      { id: 'TC12', rule: 'uppercase letter', password: 'passw0rd!', message: 'Password must contain at least one uppercase letter' },
      { id: 'TC13', rule: 'lowercase letter', password: 'PASSW0RD!', message: 'Password must contain at least one lowercase letter' },
      { id: 'TC14', rule: 'number', password: 'Password!', message: 'Password must contain at least one number' },
      { id: 'TC15', rule: 'special character', password: 'Passw0rd1', message: 'Password must contain at least one special character' }
    ].forEach(({ id, rule, password, message }) => {
      it(`${id} rejects a password without a ${rule}`, () => {
        fillAndSubmit(VALID_EMAIL, password);
        cy.get('[data-cy=password-error]').should('have.text', message);
        cy.get('[data-cy=email-error]').should('be.empty');
        expectStayOnLogin();
      });
    });
  });

  it('TC16 shows errors for both fields at the same time', () => {
    fillAndSubmit('not-an-email', 'weak');
    cy.get('[data-cy=email-error]').should('have.text', 'Email format is invalid');
    cy.get('[data-cy=password-error]').should('have.text', 'Password must be at least 8 characters');
    expectStayOnLogin();
  });

  it('TC17 clears error messages after correcting fields and resubmitting', () => {
    fillAndSubmit('not-an-email', 'weak');
    cy.get('[data-cy=email-error]').should('not.be.empty');
    cy.get('[data-cy=email]').clear().type(VALID_EMAIL);
    cy.get('[data-cy=password]').clear().type(VALID_PASSWORD, { log: false });
    cy.get('[data-cy=submit]').click();
    cy.location('pathname').should('include', 'success.html');
  });

  it('TC18 submits the form with the Enter key', () => {
    cy.get('[data-cy=email]').type(VALID_EMAIL);
    cy.get('[data-cy=password]').type(`${VALID_PASSWORD}{enter}`, { log: false });
    cy.location('pathname').should('include', 'success.html');
  });
});

describe('Basic form testing - success screen', () => {
  it('TC19 displays the success message and navigates back to login', () => {
    cy.visit('/success.html');
    cy.title().should('eq', 'Basic form testing');
    cy.get('[data-cy=success-message]').should('have.text', 'Submit successful');
    cy.get('[data-cy=back-link]').click();
    cy.get('[data-cy=email]').should('be.visible');
  });
});

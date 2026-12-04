# Cypress-demo-AI
Small cypress Demo for Lokey

## Basic form testing

A small static app with a mock login screen (email + password + Submit) and a submit successful screen,
covered by a Cypress regression suite that runs in GitHub Actions.

- App: `public/` (`index.html` – login screen, `success.html` – submit successful screen, `validation.js` – validation rules)
- Test cases: [`TEST_CASES.md`](TEST_CASES.md)
- Cypress specs: `cypress/e2e/login.cy.js`
- CI: `.github/workflows/cypress.yml`

### Validation rules

- **Email** – required, valid email format, max 50 characters
- **Password** – required, 8–200 characters, at least one uppercase letter, one lowercase letter, one number and one special character

### Running locally

```bash
npm install
npm start        # serves the app on http://localhost:8080
npm run cy:open  # interactive Cypress runner (app must be running)
npm test         # starts the app and runs the Cypress regression suite headlessly
```

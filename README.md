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

### Recruiter E2E demo

The login page's **Watch Cypress E2E demo** link opens a prerecorded Cypress regression run in a new tab.
Recruiters can play, pause, seek, or watch fullscreen without installing anything or triggering CI.
The recording is served as a static file from `public/media/login-e2e.mp4`; it is not a live test run.

To refresh the recording locally:

```bash
npm run demo:record
mkdir -p public/media
cp cypress/videos/login.cy.js.mp4 public/media/login-e2e.mp4
```

Alternatively, maintainers can manually run **Cypress regression** from the Actions tab with
**Record the login suite for the recruiter demo** enabled and download
the `cypress-demo-recording` artifact. Copy its MP4 to the same path and commit it to update the demo.
Only this maintainer recording step runs tests in CI; watching the published demo never does.

### GitHub Pages deployment

The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the `public/` directory to GitHub Pages after each push to `main`. The expected site URL is <https://wojtek0126.github.io/Cypress-demo-AI/>.

To enable deployment, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The first deployment runs after that setting is enabled and a commit is pushed to `main` (or the workflow is started manually).

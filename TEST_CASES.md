# Basic form testing – test cases

Application under test: **Basic form testing** – a mock login screen (`public/index.html`) and a submit successful screen (`public/success.html`).

## Requirements

| Field    | Rules                                                                                                                           |
|----------|---------------------------------------------------------------------------------------------------------------------------------|
| Email    | Required, valid email format, max 50 characters                                                                                 |
| Password | Required, min 8 characters, max 200 characters, at least one uppercase letter, one lowercase letter, one number and one special character |

Validation errors are displayed under the related field after clicking **Submit**. When all validations pass the user is redirected to the submit successful screen.

Valid test data used below: email `qa.tester@lokey.com`, password `Passw0rd!`.

## Test cases

All test cases below are automated in `cypress/e2e/login.cy.js` and run in CI (`.github/workflows/cypress.yml`) as the regression suite.

| ID   | Title                                          | Steps                                                                         | Expected result                                                                        |
|------|------------------------------------------------|-------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| TC01 | Login screen is displayed                      | Open the app                                                                  | Title "Basic form testing", email field, masked password field and Submit button visible; no errors |
| TC02 | Successful submit                              | Enter valid email and password, click Submit                                  | Redirected to submit successful screen showing "Submit successful"                     |
| TC03 | Empty form                                     | Click Submit without filling fields                                           | "Email is required" and "Password is required" shown; user stays on login screen       |
| TC04 | No errors before submit                        | Type invalid values, do not submit                                            | No error messages displayed                                                            |
| TC05 | Invalid email format                           | Enter e.g. `plainaddress`, `user@`, `user@domain`, `@domain.com`, `user name@domain.com` with valid password, Submit | "Email format is invalid" shown; no redirect                         |
| TC06 | Email boundary – 50 characters                 | Enter valid 50-char email and valid password, Submit                          | Redirected to submit successful screen                                                 |
| TC07 | Email boundary – 51 characters                 | Enter valid-format 51-char email and valid password, Submit                   | "Email must be at most 50 characters" shown; no redirect                               |
| TC08 | Password boundary – 8 characters               | Enter valid email and `Abcdef1!`, Submit                                      | Redirected to submit successful screen                                                 |
| TC09 | Password boundary – 7 characters               | Enter valid email and `Abcde1!`, Submit                                       | "Password must be at least 8 characters" shown; no redirect                            |
| TC10 | Password boundary – 200 characters             | Enter valid email and valid 200-char password, Submit                         | Redirected to submit successful screen                                                 |
| TC11 | Password boundary – 201 characters             | Enter valid email and otherwise valid 201-char password, Submit               | "Password must be at most 200 characters" shown; no redirect                           |
| TC12 | Password without uppercase letter              | Enter valid email and `passw0rd!`, Submit                                     | "Password must contain at least one uppercase letter" shown; no redirect               |
| TC13 | Password without lowercase letter              | Enter valid email and `PASSW0RD!`, Submit                                     | "Password must contain at least one lowercase letter" shown; no redirect               |
| TC14 | Password without number                        | Enter valid email and `Password!`, Submit                                     | "Password must contain at least one number" shown; no redirect                         |
| TC15 | Password without special character             | Enter valid email and `Passw0rd1`, Submit                                     | "Password must contain at least one special character" shown; no redirect              |
| TC16 | Both fields invalid                            | Enter `not-an-email` and `weak`, Submit                                       | Errors shown for both fields simultaneously; no redirect                               |
| TC17 | Correcting errors                              | Submit invalid data, then correct both fields and Submit again                | Redirected to submit successful screen                                                 |
| TC18 | Submit with Enter key                          | Enter valid data and press Enter in password field                            | Redirected to submit successful screen                                                 |
| TC19 | Submit successful screen                       | Open `success.html`, click "Back to login"                                    | "Submit successful" shown; link returns to login screen                                |

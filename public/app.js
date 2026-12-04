(function () {
  var form = document.getElementById('login-form');
  var email = document.getElementById('email');
  var password = document.getElementById('password');
  var emailError = document.getElementById('email-error');
  var passwordError = document.getElementById('password-error');

  function showError(input, errorEl, message) {
    errorEl.textContent = message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.classList.toggle('invalid', Boolean(message));
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var emailMessage = window.LoginValidation.validateEmail(email.value.trim());
    var passwordMessage = window.LoginValidation.validatePassword(password.value);

    showError(email, emailError, emailMessage);
    showError(password, passwordError, passwordMessage);

    if (!emailMessage && !passwordMessage) {
      window.location.assign('success.html');
    }
  });
})();

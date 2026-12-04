(function (root) {
  var EMAIL_MAX_LENGTH = 50;
  var PASSWORD_MIN_LENGTH = 8;
  var PASSWORD_MAX_LENGTH = 200;
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var MESSAGES = {
    emailRequired: 'Email is required',
    emailFormat: 'Email format is invalid',
    emailMaxLength: 'Email must be at most ' + EMAIL_MAX_LENGTH + ' characters',
    passwordRequired: 'Password is required',
    passwordMinLength: 'Password must be at least ' + PASSWORD_MIN_LENGTH + ' characters',
    passwordMaxLength: 'Password must be at most ' + PASSWORD_MAX_LENGTH + ' characters',
    passwordUppercase: 'Password must contain at least one uppercase letter',
    passwordLowercase: 'Password must contain at least one lowercase letter',
    passwordNumber: 'Password must contain at least one number',
    passwordSpecial: 'Password must contain at least one special character'
  };

  function validateEmail(value) {
    if (!value) return MESSAGES.emailRequired;
    if (value.length > EMAIL_MAX_LENGTH) return MESSAGES.emailMaxLength;
    if (!EMAIL_PATTERN.test(value)) return MESSAGES.emailFormat;
    return '';
  }

  function validatePassword(value) {
    if (!value) return MESSAGES.passwordRequired;
    if (value.length < PASSWORD_MIN_LENGTH) return MESSAGES.passwordMinLength;
    if (value.length > PASSWORD_MAX_LENGTH) return MESSAGES.passwordMaxLength;
    if (!/[A-Z]/.test(value)) return MESSAGES.passwordUppercase;
    if (!/[a-z]/.test(value)) return MESSAGES.passwordLowercase;
    if (!/[0-9]/.test(value)) return MESSAGES.passwordNumber;
    if (!/[^A-Za-z0-9\s]/.test(value)) return MESSAGES.passwordSpecial;
    return '';
  }

  root.LoginValidation = {
    MESSAGES: MESSAGES,
    validateEmail: validateEmail,
    validatePassword: validatePassword
  };
})(window);

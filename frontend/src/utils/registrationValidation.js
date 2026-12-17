/**
 * Frontend Patient Registration Validation
 * Validates name, email, 10-digit Indian mobile number, and password.
 */
export function validateRegistrationForm(values) {
  const errors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = 'Please enter your full name.';
  } else if (name.length < 2 || name.length > 100) {
    errors.name = 'Full name must be between 2 and 100 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = 'Please enter your 10-digit mobile number.';
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!values.password) {
    errors.password = 'Please enter a password.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

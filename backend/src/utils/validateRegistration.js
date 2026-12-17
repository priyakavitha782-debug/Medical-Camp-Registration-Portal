/**
 * Patient Registration Input Validation
 * Validates name, email, phone, and password before MySQL insertion.
 */
export function validateRegistrationPayload(payload = {}) {
  const errors = {};

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const phone =
    typeof payload.phone === 'string'
      ? payload.phone.trim()
      : String(payload.phone ?? '').trim();
  const password = typeof payload.password === 'string' ? payload.password : '';

  if (!name) {
    errors.name = 'Please enter your full name.';
  } else if (name.length < 2 || name.length > 100) {
    errors.name = 'Full name must be between 2 and 100 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!phone) {
    errors.phone = 'Please enter your 10-digit mobile number.';
  } else if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!password) {
    errors.password = 'Please enter a password.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitizedData: {
      name,
      email,
      phone,
      password,
    },
  };
}

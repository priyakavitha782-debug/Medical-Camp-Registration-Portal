import { useState } from 'react';
import {
  AlertCircle,
  Loader2,
  Lock,
  Mail,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { validateRegistrationForm } from '../../utils/registrationValidation';
import { submitRegistration } from '../../services/registrationApi';
import './RegistrationForm.css';

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  password: '',
};

/**
 * Patient Registration Form
 * Preserves existing healthcare UI/CSS, validates inputs, and submits to POST /api/registrations.
 */
function RegistrationForm({ onSuccess }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    const nextValue =
      name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;

    setValues((prev) => ({ ...prev, [name]: nextValue }));

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }

    if (serverError) {
      setServerError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setServerError('');

    const validationErrors = validateRegistrationForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      password: values.password,
    };

    try {
      setIsSubmitting(true);
      const result = await submitRegistration(payload);
      onSuccess(result);
    } catch (error) {
      if (error.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setErrors(error.fieldErrors);
      }
      setServerError(error.message || 'Unable to submit registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="reg-form-card" onSubmit={handleSubmit} noValidate>
      <div className="reg-form-card__header">
        <h3>Patient Registration Form</h3>
        <p>Create your patient account to register for upcoming medical camps.</p>
      </div>

      {serverError && (
        <div className="reg-server-error" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="reg-form-grid">
        {/* Full Name */}
        <div className="form-group form-group--full">
          <label htmlFor="name" className="form-label">
            Full Name <span className="form-required">*</span>
          </label>
          <div className="form-input-wrap">
            <User size={18} className="form-input-icon" aria-hidden="true" />
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g., Aarav Sharma"
              value={values.name}
              onChange={handleChange}
              className={`form-control ${errors.name ? 'form-control--error' : ''}`}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              disabled={isSubmitting}
              required
            />
          </div>
          {errors.name && (
            <p id="name-error" className="form-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address <span className="form-required">*</span>
          </label>
          <div className="form-input-wrap">
            <Mail size={18} className="form-input-icon" aria-hidden="true" />
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g., aarav@example.com"
              value={values.email}
              onChange={handleChange}
              className={`form-control ${errors.email ? 'form-control--error' : ''}`}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              disabled={isSubmitting}
              required
            />
          </div>
          {errors.email && (
            <p id="email-error" className="form-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="phone" className="form-label">
            Phone Number <span className="form-required">*</span>
          </label>
          <div className="form-input-wrap">
            <Phone size={18} className="form-input-icon" aria-hidden="true" />
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile number"
              value={values.phone}
              onChange={handleChange}
              className={`form-control ${errors.phone ? 'form-control--error' : ''}`}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              disabled={isSubmitting}
              required
            />
          </div>
          {errors.phone && (
            <p id="phone-error" className="form-error" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="form-group form-group--full">
          <label htmlFor="password" className="form-label">
            Password <span className="form-required">*</span>
          </label>
          <div className="form-input-wrap">
            <Lock size={18} className="form-input-icon" aria-hidden="true" />
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Minimum 6 characters"
              value={values.password}
              onChange={handleChange}
              className={`form-control ${errors.password ? 'form-control--error' : ''}`}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'password-error' : undefined}
              disabled={isSubmitting}
              required
            />
          </div>
          {errors.password && (
            <p id="password-error" className="form-error" role="alert">
              {errors.password}
            </p>
          )}
        </div>
      </div>

      <div className="reg-form-card__footer">
        <button
          type="submit"
          className="btn btn-primary reg-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="spin-icon" aria-hidden="true" />
              Registering Patient...
            </>
          ) : (
            <>
              <Send size={18} aria-hidden="true" />
              Complete Registration
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default RegistrationForm;

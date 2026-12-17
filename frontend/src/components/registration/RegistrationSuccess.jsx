import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, RefreshCw } from 'lucide-react';
import './RegistrationSuccess.css';

/**
 * Confirmation screen shown only after a successful MySQL-backed registration response.
 */
function RegistrationSuccess({ user, message, onRegisterAnother }) {
  return (
    <div className="reg-success-card" role="status" aria-live="polite">
      <div className="reg-success-card__icon" aria-hidden="true">
        <CheckCircle2 size={44} />
      </div>

      <h2 className="reg-success-card__title">Registration Successful</h2>
      <p className="reg-success-card__message">
        {message || 'Your patient registration has been completed successfully.'}
      </p>

      <div className="reg-success-summary">
        <div className="reg-success-summary__item">
          <span>Patient Name</span>
          <strong>{user.name}</strong>
        </div>
        <div className="reg-success-summary__item">
          <span>Email Address</span>
          <strong>{user.email}</strong>
        </div>
      </div>

      <div className="reg-success-card__actions">
        <Link to="/" className="btn btn-secondary">
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Home
        </Link>
        <button type="button" className="btn btn-primary" onClick={onRegisterAnother}>
          <RefreshCw size={17} aria-hidden="true" />
          Register Another Patient
        </button>
      </div>
    </div>
  );
}

export default RegistrationSuccess;

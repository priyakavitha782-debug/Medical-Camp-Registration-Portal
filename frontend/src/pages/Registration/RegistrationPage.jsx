import { useState } from 'react';
import { ClipboardCheck, Info, ShieldCheck } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import RegistrationForm from '../../components/registration/RegistrationForm';
import RegistrationSuccess from '../../components/registration/RegistrationSuccess';
import './RegistrationPage.css';

/**
 * Patient Registration Page
 * Connects the React form to POST /api/registrations backed by MySQL (`users` table).
 */
function RegistrationPage() {
  const [confirmation, setConfirmation] = useState(null);

  const handleSuccess = (result) => {
    setConfirmation({
      user: result.user,
      message: result.message,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegisterAnother = () => {
    setConfirmation(null);
  };

  return (
    <div className="page-enter">
      <PageHeader
        badge="Patient Registration"
        icon={ClipboardCheck}
        title="Camp Registration"
        description="Register as a patient to access community medical camps and keep your contact details ready for check-in."
      />

      <section className="registration-section">
        <div className="container">
          <div className="reg-layout">
            <div className="reg-main">
              {confirmation ? (
                <RegistrationSuccess
                  user={confirmation.user}
                  message={confirmation.message}
                  onRegisterAnother={handleRegisterAnother}
                />
              ) : (
                <RegistrationForm onSuccess={handleSuccess} />
              )}
            </div>

            <aside className="reg-sidebar">
              <div className="reg-info-box">
                <div className="reg-info-box__icon" aria-hidden="true">
                  <ShieldCheck size={20} />
                </div>
                <h3>Quick Registration Tips</h3>
                <ul>
                  <li>Enter your full name as you would like it on check-in.</li>
                  <li>Use a valid, unique email address for your patient account.</li>
                  <li>Provide a valid 10-digit Indian mobile number.</li>
                  <li>Choose a password with at least 6 characters.</li>
                </ul>
              </div>

              <div className="reg-notice" role="note">
                <Info size={20} className="reg-notice__icon" aria-hidden="true" />
                <div>
                  <h4 className="reg-notice__title">Secure MySQL Storage</h4>
                  <p className="reg-notice__text">
                    Patient registrations are validated, password-hashed with bcrypt, and
                    stored securely in the <strong>medical_camp_db</strong> MySQL database.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default RegistrationPage;

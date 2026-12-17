import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CalendarDays, CheckCircle2, Clock, Info, MapPin, X } from 'lucide-react';
import './CampDetailModal.css';

/**
 * Accessible modal displaying detailed sample information for a selected medical camp.
 */
function CampDetailModal({ camp, onClose }) {
  useEffect(() => {
    if (!camp) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [camp, onClose]);

  if (!camp) return null;

  return createPortal(
    <div
      className="camp-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="camp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="camp-modal-title"
      >
        <button
          type="button"
          className="camp-modal__close"
          onClick={onClose}
          aria-label="Close camp details"
        >
          <X size={20} />
        </button>

        <div className="camp-modal__hero">
          <img src={camp.image} alt={camp.imageAlt} className="camp-modal__image" />
          <span className="camp-modal__category">{camp.category}</span>
        </div>

        <div className="camp-modal__content">
          <h2 id="camp-modal-title" className="camp-modal__title">
            {camp.name}
          </h2>

          <div className="camp-modal__meta-grid">
            <div className="camp-modal__meta-item">
              <CalendarDays size={18} aria-hidden="true" />
              <div>
                <span>Camp Date</span>
                <strong>{camp.date}</strong>
              </div>
            </div>
            <div className="camp-modal__meta-item">
              <MapPin size={18} aria-hidden="true" />
              <div>
                <span>Camp Location</span>
                <strong>{camp.location}</strong>
              </div>
            </div>
            <div className="camp-modal__meta-item">
              <Clock size={18} aria-hidden="true" />
              <div>
                <span>Sample Timing</span>
                <strong>{camp.timing}</strong>
              </div>
            </div>
          </div>

          <p className="camp-modal__desc">{camp.fullDescription}</p>

          <div className="camp-modal__services">
            <h3>Key Camp Services</h3>
            <ul>
              {camp.services.map((service) => (
                <li key={service}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="camp-modal__note" role="note">
            <Info size={18} aria-hidden="true" />
            <p>
              <strong>Demonstration Data (Level 2):</strong> This is sample camp information.
              Online registration will be enabled in Levels 3 &amp; 4.
            </p>
          </div>

          <div className="camp-modal__footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default CampDetailModal;

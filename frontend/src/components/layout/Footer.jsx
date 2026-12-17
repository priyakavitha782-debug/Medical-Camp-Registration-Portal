import { Link } from 'react-router-dom';
import { HeartPulse, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

/**
 * Consistent healthcare portal footer with navigation links
 * and placeholder contact details (no invented official details).
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Brand Column */}
        <div className="footer__brand-col">
          <Link to="/" className="footer__brand">
            <span className="footer__logo-box" aria-hidden="true">
              <HeartPulse size={20} strokeWidth={2.3} />
            </span>
            <div>
              <p className="footer__brand-name">Medical Camp Registration Portal</p>
              <p className="footer__brand-org">Sysslan IT Solutions</p>
            </div>
          </Link>
          <p className="footer__description">
            A modern healthcare access platform designed to help communities discover
            medical outreach camps and prepare for smooth, paperless registration.
          </p>
        </div>

        {/* Navigation Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Quick Navigation</h3>
          <ul className="footer__links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/camp-details">Camp Details</Link>
            </li>
            <li>
              <Link to="/registration">Registration</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact Placeholders Column */}
        <div className="footer__col">
          <h3 className="footer__heading">Contact Information</h3>
          <ul className="footer__contact-list">
            <li>
              <Mail size={16} aria-hidden="true" />
              <span>Email Placeholder (Available upon official setup)</span>
            </li>
            <li>
              <Phone size={16} aria-hidden="true" />
              <span>Phone Placeholder (Available upon official setup)</span>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>Location Placeholder (Sysslan IT Solutions)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            &copy; {currentYear} Medical Camp Registration Portal &middot; Sysslan IT Solutions
          </p>
          <p className="footer__phase-note">Level 1 &ndash; Project Setup &amp; Basic Pages</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

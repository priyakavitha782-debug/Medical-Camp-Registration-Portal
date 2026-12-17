import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';
import './ContactPage.css';

const CONTACT_PLACEHOLDERS = [
  {
    icon: Mail,
    label: 'Email Information',
    value: '[Official Email Address Placeholder]',
    note: 'Official support and camp coordination email details will be placed here.',
  },
  {
    icon: Phone,
    label: 'Phone Information',
    value: '[Official Phone Number Placeholder]',
    note: 'Official helpline or office telephone contact will be placed here.',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: '[Organization Office Location Placeholder]',
    note: 'Official Sysslan IT Solutions office or coordination center address will be placed here.',
  },
];

/**
 * Level 1 Contact Page:
 * Displays contact heading, short introduction, and clean placeholders
 * for email, phone, and location without inventing official contact details.
 */
function ContactPage() {
  return (
    <div className="page-enter">
      <PageHeader
        badge="Portal Support • Level 1"
        icon={Building2}
        title="Contact Us"
        description="Have questions about upcoming community medical camps or how the registration portal works? This section provides the official contact layout for Sysslan IT Solutions."
      />

      <section className="contact-section">
        <div className="container">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Official Contact Information"
            subtitle="Below are the structured placeholders for email, phone, and location details. Official contact details can be updated here once confirmed by the organization."
            align="left"
          />

          <div className="contact-grid">
            {CONTACT_PLACEHOLDERS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.label} className="contact-card">
                  <div className="contact-card__icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <h3 className="contact-card__label">{item.label}</h3>
                  <p className="contact-card__value">{item.value}</p>
                  <p className="contact-card__note">{item.note}</p>
                </article>
              );
            })}
          </div>

          <div className="contact-org-banner">
            <div className="contact-org-banner__icon" aria-hidden="true">
              <Building2 size={24} />
            </div>
            <div>
              <h3>Sysslan IT Solutions &mdash; Medical Camp Registration Portal</h3>
              <p>
                This contact page uses explicit placeholders in Level 1 to avoid displaying
                unverified contact details while maintaining a clean, accessible layout across
                desktop, tablet, and mobile devices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Stethoscope } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';
import CampCard from '../../components/camps/CampCard';
import CampDetailModal from '../../components/camps/CampDetailModal';
import { CAMPS_DATA } from '../../data/campsData';
import './CampDetailsPage.css';

/**
 * Level 2 Camp Details Page:
 * Displays multiple sample medical camp cards using reusable CampCard components
 * and a modal detail view when clicking "View Details".
 */
function CampDetailsPage() {
  const [selectedCamp, setSelectedCamp] = useState(null);

  return (
    <div className="page-enter">
      <PageHeader
        badge="Camp Directory • Level 2"
        icon={Stethoscope}
        title="Camp Details"
        description="Explore community medical camps across general health, vision, dental, diabetes awareness, blood donation, and women's wellness."
      />

      <section className="camp-details-section">
        <div className="container">
          {/* Clear Sample Data Notice */}
          <div className="phase-notice" role="note">
            <Info size={20} className="phase-notice__icon" aria-hidden="true" />
            <div>
              <h2 className="phase-notice__title">Sample Medical Camp Listings (Demonstration)</h2>
              <p className="phase-notice__text">
                The camps shown below are <strong>sample demonstration entries</strong> for Level 2
                to showcase the camp directory layout. They do not represent real scheduled
                medical events.
              </p>
            </div>
          </div>

          <SectionHeading
            eyebrow="Available Camps"
            title="Explore Medical Camp Programs"
            subtitle="Select any camp card below and click View Details to inspect its schedule, venue, and key services."
            align="left"
          />

          {/* Responsive Camp Cards Grid */}
          <div className="camps-grid">
            {CAMPS_DATA.map((camp) => (
              <CampCard key={camp.id} camp={camp} onViewDetails={setSelectedCamp} />
            ))}
          </div>

          {/* Call-to-Action Banner */}
          <div className="camp-details-cta">
            <div>
              <h3>Interested in Upcoming Registration?</h3>
              <p>
                Visit the Registration page to see how online participant sign-up will work in
                Levels 3 &amp; 4, or contact us with general questions.
              </p>
            </div>
            <div className="camp-details-cta__actions">
              <Link to="/registration" className="btn btn-primary">
                Registration Overview
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CampDetailModal camp={selectedCamp} onClose={() => setSelectedCamp(null)} />
    </div>
  );
}

export default CampDetailsPage;

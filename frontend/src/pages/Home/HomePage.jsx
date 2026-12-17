import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Users,
} from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import CampCard from '../../components/camps/CampCard';
import CampDetailModal from '../../components/camps/CampDetailModal';
import { CAMPS_DATA } from '../../data/campsData';
import heroImage from '../../assets/hero-medical-camp.jpg';
import './HomePage.css';

const ABOUT_PILLARS = [
  {
    icon: Stethoscope,
    title: 'What Is a Medical Camp?',
    description:
      'A medical camp is an organized community health event where doctors, nurses, and healthcare volunteers bring basic check-ups, screenings, and medical advice directly to local neighborhoods.',
  },
  {
    icon: HeartHandshake,
    title: 'Why Are Medical Camps Conducted?',
    description:
      'Medical camps make preventive healthcare accessible to everyone—especially families who may face distance, cost, or scheduling barriers—helping detect health concerns early and spread health awareness.',
  },
  {
    icon: Users,
    title: 'How Can People Participate?',
    description:
      'Anyone in the community can participate by checking upcoming camp dates and locations, registering online ahead of time, and visiting the camp venue with basic identification on the scheduled day.',
  },
];

const PARTICIPATION_STEPS = [
  {
    step: '01',
    title: 'Browse Upcoming Camps',
    description: 'View camp dates, locations, and general details to find a medical camp near you.',
  },
  {
    step: '02',
    title: 'Prepare & Register Online',
    description: 'Submit your basic participant details online to reserve your spot before arriving.',
  },
  {
    step: '03',
    title: 'Attend Your Health Check-up',
    description: 'Arrive at the camp venue smoothly with faster check-in and reduced waiting times.',
  },
];

const ONLINE_BENEFITS = [
  {
    icon: Clock,
    title: 'Shorter Waiting Times',
    description:
      'Pre-registering online helps reduce crowded paper queues so visitors can see healthcare staff faster.',
  },
  {
    icon: CalendarCheck,
    title: 'Better Camp Planning',
    description:
      'Medical teams can estimate visitor turnout in advance and prepare enough doctors, kits, and seating.',
  },
  {
    icon: Smartphone,
    title: 'Easy Access Anywhere',
    description:
      'Patients and family members can check camp schedules and prepare from any phone, tablet, or computer.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear & Organized Records',
    description:
      'Digital registration minimizes handwritten mistakes and helps keep participant check-ins well structured.',
  },
];

/**
 * Level 1 Homepage:
 * Features the Hero section, Medical Camp Introduction (What/Why/How),
 * Participation flow, Online Registration benefits, and Call-to-Action.
 */
function HomePage() {
  const [selectedCamp, setSelectedCamp] = useState(null);
  const featuredCamps = CAMPS_DATA.slice(0, 3);

  return (
    <div className="page-enter">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="hero__bg-glow" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="badge-pill">
              <CheckCircle2 size={15} aria-hidden="true" />
              Community Healthcare Access &bull; Sysslan IT Solutions
            </span>

            <h1 className="hero__title">Medical Camp Registration Portal</h1>

            <p className="hero__tagline">
              Connecting communities with trusted preventive care through simple, organized
              online medical camp discovery and registration.
            </p>

            <p className="hero__intro">
              Explore upcoming community health camps, learn how preventive outreach works,
              and get ready for fast, paperless registration designed for patients, families,
              and healthcare coordinators.
            </p>

            <div className="hero__actions">
              <Link to="/camp-details" className="btn btn-primary">
                Explore Camp Details
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/registration" className="btn btn-secondary">
                <ClipboardList size={18} aria-hidden="true" />
                Registration Guide
              </Link>
            </div>

            <div className="hero__highlights" aria-label="Portal highlights">
              <div className="hero__highlight-item">
                <strong>Accessible Care</strong>
                <span>Clear camp info for every community member</span>
              </div>
              <div className="hero__highlight-item">
                <strong>Guided Process</strong>
                <span>Simple steps from discovery to check-in</span>
              </div>
            </div>
          </div>

          <div className="hero__media">
            <div className="hero__image-card">
              <img
                src={heroImage}
                alt="Doctors and nurses assisting community members at a bright, organized medical camp"
                className="hero__image"
              />
              <div className="hero__floating-card">
                <div className="hero__floating-icon" aria-hidden="true">
                  <Stethoscope size={20} />
                </div>
                <div>
                  <p className="hero__floating-title">Preventive Health Outreach</p>
                  <p className="hero__floating-sub">Organized check-ups &amp; smooth check-in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Medical Camps Section */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="About Medical Camps"
            title="Understanding Community Medical Camps"
            subtitle="Medical camps bring essential health screenings and doctor consultations closer to people who need them—making healthcare welcoming, simple, and accessible."
          />

          <div className="pillars-grid">
            {ABOUT_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="info-card">
                  <div className="info-card__icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <h3 className="info-card__title">{item.title}</h3>
                  <p className="info-card__text">{item.description}</p>
                </article>
              );
            })}
          </div>

          {/* Simple 3-Step Participation Guide */}
          <div className="steps-panel">
            <div className="steps-panel__header">
              <h3>Simple 3-Step Participation Flow</h3>
              <p>Designed so first-time visitors can participate with confidence.</p>
            </div>
            <div className="steps-grid">
              {PARTICIPATION_STEPS.map((item) => (
                <div key={item.step} className="step-item">
                  <span className="step-item__num">{item.step}</span>
                  <div>
                    <h4 className="step-item__title">{item.title}</h4>
                    <p className="step-item__desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Explore Available Medical Camps Section (Level 2 Integration) */}
      <section className="section section--camps-preview">
        <div className="container">
          <SectionHeading
            eyebrow="Sample Camp Directory"
            title="Explore Available Medical Camps"
            subtitle="Preview a selection of sample medical camp programs below, or view the complete directory for all six camps."
          />

          <div className="home-camps-grid">
            {featuredCamps.map((camp) => (
              <CampCard key={camp.id} camp={camp} onViewDetails={setSelectedCamp} />
            ))}
          </div>

          <div className="home-camps-footer">
            <Link to="/camp-details" className="btn btn-primary">
              View All Camps
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Online Registration Section */}
      <section className="section section--tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Digital Convenience"
            title="Why Choose Online Registration?"
            subtitle="Moving from manual paper sign-ups to online registration improves the experience for both patients and medical volunteers."
          />

          <div className="benefits-grid">
            {ONLINE_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article key={benefit.title} className="benefit-card">
                  <div className="benefit-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3 className="benefit-card__title">{benefit.title}</h3>
                  <p className="benefit-card__text">{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Bottom Call-To-Action Banner */}
      <section className="section section--cta">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__content">
              <h2>Ready to Explore Upcoming Medical Camps?</h2>
              <p>
                Check the Camp Details section to see how camp information is organized, or
                visit the Contact page for portal inquiries.
              </p>
            </div>
            <div className="cta-banner__actions">
              <Link to="/camp-details" className="btn btn-secondary">
                View Camp Details
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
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

export default HomePage;

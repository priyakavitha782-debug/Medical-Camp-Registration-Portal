import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import './CampCard.css';

/**
 * Reusable medical camp card displaying image, category, name, date,
 * location, short description, and a View Details button.
 */
function CampCard({ camp, onViewDetails }) {
  return (
    <article className="camp-card">
      <div className="camp-card__media">
        <img
          src={camp.image}
          alt={camp.imageAlt}
          className="camp-card__image"
          loading="lazy"
        />
        <span className="camp-card__badge">{camp.category}</span>
      </div>

      <div className="camp-card__body">
        <h3 className="camp-card__title">{camp.name}</h3>

        <ul className="camp-card__meta" aria-label="Camp schedule and venue">
          <li>
            <CalendarDays size={16} aria-hidden="true" />
            <span>{camp.date}</span>
          </li>
          <li>
            <MapPin size={16} aria-hidden="true" />
            <span>{camp.location}</span>
          </li>
        </ul>

        <p className="camp-card__desc">{camp.shortDescription}</p>

        <div className="camp-card__actions">
          <button
            type="button"
            className="btn btn-primary camp-card__btn"
            onClick={() => onViewDetails(camp)}
          >
            View Details
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default CampCard;

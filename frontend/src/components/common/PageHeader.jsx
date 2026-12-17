import './PageHeader.css';

/**
 * Consistent inner-page banner header used on Camp Details, Registration, and Contact pages.
 */
function PageHeader({ badge, title, description, icon: Icon }) {
  return (
    <section className="page-header">
      <div className="page-header__bg-pattern" aria-hidden="true" />
      <div className="container page-header__inner">
        {badge && (
          <div className="page-header__badge">
            {Icon && <Icon size={16} aria-hidden="true" />}
            <span>{badge}</span>
          </div>
        )}
        <h1 className="page-header__title">{title}</h1>
        <p className="page-header__description">{description}</p>
      </div>
    </section>
  );
}

export default PageHeader;

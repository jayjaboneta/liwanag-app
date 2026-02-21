export default function PageHero({ badge, title, description }) {
  return (
    <section className="page-hero">
      <div className="hero-sun"></div>
      <div className="container">
        <div className="page-hero-inner">
          {badge && (
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              {badge}
            </div>
          )}
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}

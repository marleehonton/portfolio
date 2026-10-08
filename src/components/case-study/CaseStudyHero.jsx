function CaseStudyHero({ title, subtitle, heroImage, heroAlt, imageClassName = "" }) {
  return (
    <header className="case-study-hero">
      <a href="/#work" className="case-study-back">
        ← Back to work
      </a>
      <p className="eyebrow">Case Study</p>
      <h1 className="case-study-title">{title}</h1>
      {subtitle && <p className="case-study-subtitle">{subtitle}</p>}
      {heroImage && (
        <figure className="case-study-hero-media">
          <img src={heroImage} alt={heroAlt || title} className={imageClassName} />
        </figure>
      )}
    </header>
  );
}

export default CaseStudyHero;

function CaseStudyFigure({ src, alt, className = "" }) {
  return (
    <figure className={`case-study-figure ${className}`.trim()}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

export default CaseStudyFigure;

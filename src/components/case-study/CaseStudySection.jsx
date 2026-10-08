import ScrollReveal from "../ScrollReveal";

function CaseStudySection({ heading, intro, children, className = "" }) {
  return (
    <section className={`case-study-section ${className}`.trim()}>
      {heading || intro ? (
        <ScrollReveal>
          {heading ? <h2 className="case-study-heading">{heading}</h2> : null}
          {intro ? <p className="case-study-lead">{intro}</p> : null}
        </ScrollReveal>
      ) : null}
      {children ? <ScrollReveal className="case-study-section-body">{children}</ScrollReveal> : null}
    </section>
  );
}

export default CaseStudySection;

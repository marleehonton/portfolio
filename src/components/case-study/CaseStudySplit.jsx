import { Panel } from "../../design-system";

function CaseStudySplit({ heading, children, media, card = false, className = "" }) {
  const content = (
    <div className={`case-study-split ${heading ? "case-study-split--with-heading" : ""} ${className}`.trim()}>
      <div className="case-study-split-copy">
        {heading ? <h2 className="case-study-heading">{heading}</h2> : null}
        {children}
      </div>
      <div className="case-study-split-media">{media}</div>
    </div>
  );

  if (card) {
    return <Panel className="case-study-split-card">{content}</Panel>;
  }

  return content;
}

export default CaseStudySplit;

import { Panel } from "../../design-system";

function CaseStudyCallout({ label, title, children, className = "" }) {
  return (
    <Panel className={`case-study-callout ${className}`.trim()}>
      {label ? <p className="case-study-callout-label">{label}</p> : null}
      {title ? <p className="case-study-callout-title">{title}</p> : null}
      {children ? <div className="case-study-callout-body">{children}</div> : null}
    </Panel>
  );
}

export default CaseStudyCallout;

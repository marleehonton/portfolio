import { Children, cloneElement, createContext, isValidElement, useContext } from "react";
import { Panel } from "../../design-system";

const PointGridVariantContext = createContext("list");

const columnClasses = {
  1: "case-study-point-grid--1",
  2: "case-study-point-grid--2",
  3: "case-study-point-grid--3"
};

function CaseStudyPointGrid({ columns = 2, variant = "list", className = "", children }) {
  const columnClass = columnClasses[columns] || columnClasses[2];
  const variantClass = variant === "card" ? "case-study-point-grid--cards" : "";
  const items = Children.toArray(children).map((child) =>
    isValidElement(child) ? cloneElement(child) : child
  );

  return (
    <PointGridVariantContext.Provider value={variant}>
      <div className={`case-study-point-grid ${columnClass} ${variantClass} ${className}`.trim()}>
        {items}
      </div>
    </PointGridVariantContext.Provider>
  );
}

function CaseStudyPoint({ label, title, children }) {
  const variant = useContext(PointGridVariantContext);

  const content = (
    <>
      {label ? <p className="case-study-point-label">{label}</p> : null}
      <h3 className="case-study-point-title">{title}</h3>
      <div className="case-study-point-body">{children}</div>
    </>
  );

  if (variant === "card") {
    return <Panel className="case-study-point case-study-point--card">{content}</Panel>;
  }

  return <article className="case-study-point">{content}</article>;
}

export { CaseStudyPoint, CaseStudyPointGrid };
export default CaseStudyPointGrid;

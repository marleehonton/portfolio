import CaseStudyCallout from "./CaseStudyCallout";
import CaseStudyMeta from "./CaseStudyMeta";

function ProjectSnapshot({ items }) {
  const impact = items.find((item) => item.label === "Impact");
  const rest = items.filter((item) => item.label !== "Impact");

  return (
    <div className="case-study-snapshot">
      {impact ? <CaseStudyCallout label={impact.label} title={impact.value} /> : null}
      {rest.length > 0 ? <CaseStudyMeta items={rest} /> : null}
    </div>
  );
}

export default ProjectSnapshot;

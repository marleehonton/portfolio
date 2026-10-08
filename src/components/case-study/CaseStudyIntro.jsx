import { Panel } from "../../design-system";
import ScrollReveal from "../ScrollReveal";

const DEFAULT_PREVIEW = "/images/prx-intro-preview-placeholder.svg";

function CaseStudyIntro({
  title,
  summary,
  stats = [],
  meta = [],
  previewImage = DEFAULT_PREVIEW,
  previewAlign = "end",
  className = ""
}) {
  const summaryParagraphs = Array.isArray(summary) ? summary : [summary];

  return (
    <header className={`case-study-intro ${className}`.trim()}>
      <ScrollReveal className="case-study-intro-layout">
        <Panel className="case-study-intro-main-panel">
          <div className="case-study-intro-main-inner">
            <div className="case-study-intro-content">
              <p className="eyebrow">Case Study</p>
              <h1 className="case-study-intro-title">{title}</h1>
              <div className="case-study-intro-summary">
                {summaryParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              {meta.length > 0 ? (
                <dl className="case-study-intro-timeline">
                  {meta.map((item) => (
                    <div key={item.label} className="case-study-intro-meta-item">
                      <dt className="case-study-intro-meta-label">{item.label}</dt>
                      <dd className="case-study-intro-meta-value">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {stats.length > 0 ? (
                <dl className="case-study-intro-stats">
                  {stats.map((stat) => (
                    <div key={stat.label} className="case-study-intro-stat">
                      <dt className="case-study-intro-stat-value">{stat.value}</dt>
                      <dd className="case-study-intro-stat-label">{stat.label}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>

            <figure
              className={`case-study-intro-preview${previewAlign === "center" ? " case-study-intro-preview-center" : ""}`}
              aria-hidden="true"
            >
              <img src={previewImage} alt="" className="case-study-intro-preview-image" />
            </figure>
          </div>
        </Panel>
      </ScrollReveal>
    </header>
  );
}

export default CaseStudyIntro;

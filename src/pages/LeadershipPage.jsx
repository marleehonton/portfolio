import CaseStudySection from "../components/case-study/CaseStudySection";
import CaseStudyPointGrid, { CaseStudyPoint } from "../components/case-study/CaseStudyPointGrid";
import ScrollReveal from "../components/ScrollReveal";

function LeadershipPage() {
  return (
    <article className="page-shell pb-0">
      <header className="page-header">
        <p className="eyebrow">Leadership</p>
        <h1 className="page-title">My leadership strategy</h1>
      </header>

      <CaseStudySection
        className="border-t-0"
        heading="Cultivating Psychological Safety and Creative Autonomy"
        intro="Innovation cannot thrive in an environment of fear or micromanagement. Leaders must build a culture where designers feel safe to take creative risks, experiment, fail fast, and share unconventional ideas without hesitation."
      >
        <CaseStudyPointGrid columns={2} variant="card">
          <CaseStudyPoint title="Fostering Experimentation">
            <p>I treat mistakes as valuable learning opportunities rather than performance failures.</p>
          </CaseStudyPoint>
          <CaseStudyPoint title="Encouraging Ownership">
            <p>
              I provide clear problem spaces and guardrails, then allow designers the autonomy to explore
              solutions rather than dictating pixel-level execution.
            </p>
          </CaseStudyPoint>
        </CaseStudyPointGrid>
      </CaseStudySection>

      <CaseStudySection
        heading="Coaching Humans, Not Just Managing Outputs"
        intro="Your primary job isn't shipping deliverables - it's helping the brilliant people on your team grow into the designers and leaders they want to be. That means looking beyond the Figma file to understand their individual ambitions, burnout levels, and unique superpowers, tailoring your mentorship to who they are as people."
      >
        <CaseStudyPointGrid columns={2} variant="card">
          <CaseStudyPoint title="Listening First">
            <p>
              I create a safe container in 1:1s where team members can talk about what&apos;s draining them, not
              just what&apos;s on their Jira board.
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint title="Celebrating the Journey">
            <p>
              I recognize growth, resilience, and smart pivots just as loudly as I celebrate successful
              launches.
            </p>
          </CaseStudyPoint>
        </CaseStudyPointGrid>
      </CaseStudySection>

      <CaseStudySection
        heading="Balancing Craft Excellence with Strategic Impact"
        intro={`While maintaining high visual and functional standards is vital, a design leader must also teach their team how to connect great craft to measurable outcomes. Leadership is about shifting the team's mindset from "making things look good" to "solving the right problems effectively."`}
      >
        <CaseStudyPointGrid columns={2} variant="card">
          <CaseStudyPoint title="Mentoring and Growth">
            <p>
              I provide regular, constructive feedback that elevates both the team&apos;s design skills and their
              strategic thinking.
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint title="Measuring Success">
            <p>
              I define clear metrics of success for design initiatives - balancing qualitative craft quality with
              quantitative business impact.
            </p>
          </CaseStudyPoint>
        </CaseStudyPointGrid>
      </CaseStudySection>

      <ScrollReveal as="section" className="leadership-statement">
        <p className="leadership-statement-lead">
          At its core, human-centric design leadership is about building a team culture where people feel
          deeply seen, fiercely supported, and genuinely excited to do the best work of their careers
          together.
        </p>
      </ScrollReveal>
    </article>
  );
}

export default LeadershipPage;

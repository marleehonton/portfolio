import CaseStudyIntro from "../components/case-study/CaseStudyIntro";
import CaseStudySection from "../components/case-study/CaseStudySection";
import CaseStudySplit from "../components/case-study/CaseStudySplit";
import CaseStudyPointGrid, { CaseStudyPoint } from "../components/case-study/CaseStudyPointGrid";
import CaseStudyFigure from "../components/case-study/CaseStudyFigure";
import ContactCta from "../components/case-study/ContactCta";

const introStats = [
  { value: "$4.23M", label: "Incremental revenue" },
  { value: "40%", label: "Legacy flow dropout" },
  { value: "10 mo", label: "End-to-end delivery" }
];

const introMeta = [{ label: "Timeline", value: "June 2024 – April 2025" }];

function PointsRecoveryCaseStudy() {
  return (
    <article className="case-study-page">
      <a href="/#work" className="case-study-back">
        ← Back to work
      </a>

      <CaseStudyIntro
        title="Turning friction into fortune through ML-driven delight"
        summary={[
          "Fetch's core promise is magical receipt reading - but 25–35% of receipt data is too vague to read automatically. When points don't appear, trust breaks.",
          "I led design for the Points Recovery Experience (PRX), reframing corrections as buried treasure and helping recover $5M+ in quarterly revenue."
        ]}
        stats={introStats}
        meta={introMeta}
        previewImage="/images/home/points-recovery-header.png"
      />

      <CaseStudySection
        heading='The Problem: The "Invisible" Value Gap'
        intro="When points don't appear as expected, the gap between what users believe they earned and what lands in their balance becomes painfully visible."
      >
        <CaseStudyPointGrid columns={2} variant="card">
          <CaseStudyPoint label="01" title="The Emotional Toll">
            <p>When points don&apos;t appear, users feel cheated. This creates a moment of distrust.</p>
          </CaseStudyPoint>
          <CaseStudyPoint label="02" title="The Discovery Gap">
            <p>
              Only power users who manually audited receipts recovered points. Casual users never knew
              they&apos;d missed offers - or the chance to become intentional, brand-loyal shoppers.
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint label="03" title='The "Work" Hurdle'>
            <p>
              The legacy Corrections flow felt like a chore. 40% of users dropped out because it felt like
              a technical audit, not a benefit.
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint label="04" title="The Business Leak">
            <p>Without proof, Fetch couldn&apos;t bill partners - leaving $10M+ annually on the table.</p>
          </CaseStudyPoint>
        </CaseStudyPointGrid>
      </CaseStudySection>

      <CaseStudySection
        heading="Exploration &amp; Decision Making: Progressive Transparency"
        intro="To solve the 40% fallout rate, I implemented a visual stepper for progressive disclosure - breaking work into bite-sized, celebratory beats. Users could see exactly how many steps were left, reducing perceived effort at every stage."
      >
        <CaseStudyFigure
          src="/images/home/prx-wireframes.png"
          alt="Points recovery wireframes: detected offer on a receipt, barcode scan, item details, confirmation, and points verification"
        />
      </CaseStudySection>

      <CaseStudySection className="case-study-section--contains-split">
        <CaseStudySplit
          card
          heading='Design Strategy: The "Buried Treasure" Pivot'
          media={
            <CaseStudyFigure
              src="/images/home/buried-treasure.png"
              alt="Buried treasure illustration for the Points Recovery design strategy"
              className="case-study-split-figure"
            />
          }
        >
          <p className="case-study-lead case-study-split-lead">
            My primary strategy was to shield users from technical complexity - keeping them out of OCR
            errors and inside a story that felt like discovery, not correction.
          </p>
          <div className="case-study-split-points">
            <div className="case-study-prose-item">
              <h3 className="case-study-prose-item-title">Finding Buried Treasure</h3>
              <p>
                We rebranded the entire experience. If points were missing, it was a treasure waiting to be
                found.
              </p>
            </div>
            <div className="case-study-prose-item">
              <h3 className="case-study-prose-item-title">Minimize Clicks to Reward</h3>
              <p>
                Recovery needed to feel satisfying rather than annoying - every tap should move toward delight.
              </p>
            </div>
          </div>
        </CaseStudySplit>
      </CaseStudySection>

      <CaseStudySection
        heading='The Technical "Handshake": Designing for ML Uncertainty'
        intro='The ML model initially only identified brand-level matches (e.g., "This is a Pepsi product"). I designed an honest UI that never made the AI feel omniscient.'
      >
        <CaseStudyPointGrid columns={3} variant="card">
          <CaseStudyPoint title="Brand over Product">
            <p>
              We showed the brand logo to confirm we were in the right neighborhood without over-promising a
              specific payout.
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint title="Collaborative Copy">
            <p>
              Instead of technical jargon: &quot;We found a potential match! Help us unlock your
              treasure.&quot;
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint title="Positive Moment">
            <p>
              Even when a nudge didn&apos;t lead to points, we still awarded a small number so the moment
              always felt delightful.
            </p>
          </CaseStudyPoint>
        </CaseStudyPointGrid>
      </CaseStudySection>

      <CaseStudySection
        heading="Outcome & Impact"
        intro='The Nudge Impact was $4.23M in incremental revenue from this specific flow in half a year. We turned a negative distrust moment into a delightful "Aha!" moment - and gave users a reason to keep scanning receipts with confidence.'
      >
        <CaseStudyFigure
          src="/images/home/prx-stepper-ui-web.png"
          alt="PRX phones: receipt nudge to confirm a purchase, recover points form, points on the way stepper, and a 500-point treasure chest celebration"
        />
      </CaseStudySection>

      <ContactCta message="This is just a quick snapshot! Interested in learning more about the cross-functional partnership and strategic trade-offs that drove this project?" />
    </article>
  );
}

export default PointsRecoveryCaseStudy;

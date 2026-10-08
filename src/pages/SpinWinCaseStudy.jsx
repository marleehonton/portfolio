import EngagementGapStackedChart from "../components/EngagementGapStackedChart.jsx";
import CaseStudyIntro from "../components/case-study/CaseStudyIntro";
import CaseStudySection from "../components/case-study/CaseStudySection";
import CaseStudyPointGrid, { CaseStudyPoint } from "../components/case-study/CaseStudyPointGrid";
import CaseStudyFigure from "../components/case-study/CaseStudyFigure";
import ContactCta from "../components/case-study/ContactCta";

const introStats = [
  { value: "10+ pts", label: "Retention lift" },
  { value: "35%", label: "Scanned daily" },
  { value: "5 mo", label: "End-to-end delivery" }
];

const introMeta = [{ label: "Timeline", value: "July – December 2022" }];

function SpinWinCaseStudy() {
  return (
    <article className="case-study-page">
      <a href="/#work" className="case-study-back">
        ← Back to work
      </a>

      <CaseStudyIntro
        title="Turning Routine into Joy: How Gamification Drove a 10+ Point Lift in Retention"
        summary={[
          "Fetch was growing rapidly, but engagement had plateaued. Users were scanning receipts, but not consistently enough to create a daily habit.",
          "I led design for Spin & Win, shifting Fetch from a weekly utility to a daily ritual and driving a 10+ point increase in retention."
        ]}
        stats={introStats}
        meta={introMeta}
        previewImage="/images/home/spin-win-daily-reward.png"
        previewAlign="center"
      />

      <CaseStudySection
        heading='The Problem: The "Weekly Scanner" Wall'
        intro="A cohort analysis revealed an engagement plateau in the core scanning loop. We were seeing high app-open frequency but a stagnation in task completion, suggesting that the effort to earn ratio wasn't resonating with our core users."
      >
        <CaseStudyPointGrid columns={3} variant="card">
          <CaseStudyPoint label="01" title="The Data">
            <p>Only about 35% of weekly scanners were scanning every day.</p>
          </CaseStudyPoint>
          <CaseStudyPoint label="02" title="The Slow Loop">
            <p>
              The reward loop felt too slow. Earning a meaningful payout could feel like a marathon,
              leading to scanner fatigue.
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint label="03" title="The Retention Gap">
            <p>
              W4 retention was 50.29%, and we needed a stronger hook to shift Fetch from weekly utility
              to daily ritual.
            </p>
          </CaseStudyPoint>
        </CaseStudyPointGrid>
        <EngagementGapStackedChart />
      </CaseStudySection>

      <CaseStudySection
        heading='The Insight: "Speed to Reward" as a Trigger'
        intro='Research surfaced a tension: users loved bonus moments, but the distance to a meaningful reward still felt too far. “It takes a lot of points to earn even a $5 gift card... I’d like the potential for big prizes.” We reframed the strategy from utility to anticipation. Instead of only optimizing point accumulation, we designed a daily moment of excitement that closed the perceived points gap.'
      />

      <CaseStudySection
        heading='Design Strategy: Crafting the "Vegas" Spark'
        intro="The cross-functional strategy focused on four pillars: Fun, Trustworthy, Simple, and Easy."
      >
        <CaseStudyPointGrid columns={3} variant="card">
          <CaseStudyPoint title="Anticipation Engineering">
            <p>
              Wheel spin physics were tuned so bigger wins had longer, tension-building deceleration.
            </p>
          </CaseStudyPoint>
          <CaseStudyPoint title="Sensory Design">
            <p>Haptics and custom animation made interactions feel tactile and premium.</p>
          </CaseStudyPoint>
          <CaseStudyPoint title="Friction Reduction">
            <p>One straightforward rule: snap any receipt to earn one spin per day.</p>
          </CaseStudyPoint>
        </CaseStudyPointGrid>
        <CaseStudyFigure
          src="/images/spin-win-motion-study.png"
          alt="Motion study comparing standard spin reel behavior with a big win deceleration and landing on a high-value prize"
        />
      </CaseStudySection>

      <CaseStudySection
        heading='The Messy Middle: The "Invisible Feature" Problem'
        intro="Early iterations underperformed because users were not discovering the entry point: fewer than 50% of eligible users tapped the CTA. We introduced a first-time blocking overlay. It was a deliberate trade-off, but it created a decisive discovery moment. Once users experienced their first spin, return behavior became self-driven."
      >
        <CaseStudyFigure
          src="/images/spin-win-cta-before-after.png"
          alt="Receipt summary comparing the early, easy-to-miss Play banner with the redesigned Tap to play treatment"
        />
      </CaseStudySection>

      <CaseStudySection
        heading="The Final Experience: Snap, Spin, Win"
        intro="The user snaps any receipt, a vibrant CTA appears when a daily reward is available, a full-screen wheel interaction plays with animated brand characters, and points are added instantly with a shareable win state."
      >
        <CaseStudyFigure
          src="/images/spin-win-core-flow-screens.png"
          alt="Spin & Win core flow: post-scan screen, wheel interaction, and reward celebration"
        />
      </CaseStudySection>

      <CaseStudySection
        heading="Outcome & Impact"
        intro="The impact was a 10+ point increase in retention over the W2/W4 baseline, and a major social media viral footprint. Big wins became highly shareable, and the feature established long-term product value - opening future monetization paths such as sponsored spins."
      >
        <figure className="case-study-figure case-study-figure--portrait">
          <video
            src="/videos/daily-reward-spin-short.mp4"
            autoPlay
            loop
            muted
            playsInline
          >
            Your browser does not support the video tag.
          </video>
        </figure>
      </CaseStudySection>

      <CaseStudySection
        heading="Reflection: The Ethics of Engagement"
        intro="This project sharpened the distinction between manipulation and delight. Gamification worked because it accelerated real user goals rather than distracting from them. What I would do differently: run earlier discovery on entry-point clarity. We optimized the wheel deeply before realizing the biggest conversion bottleneck was getting users to the experience."
      />

      <ContactCta message="This is just a quick snapshot! Interested in learning more about the cross-functional partnership and strategic trade-offs that drove this project?" />
    </article>
  );
}

export default SpinWinCaseStudy;

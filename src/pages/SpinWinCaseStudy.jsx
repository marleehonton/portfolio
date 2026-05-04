import EngagementGapStackedChart from "../components/EngagementGapStackedChart.jsx";

const snapshotItems = [
  { label: "Role", value: "Lead Product Designer (UI/UX, Prototyping oversight)" },
  { label: "Timeline", value: "5 Months (July - Dec 2022)" },
  { label: "Platform", value: "iOS & Android" },
  { label: "Team", value: "PM, Devs, Data Analysts, Animators, Illustrators" },
  {
    label: "Impact",
    value: "10+ point increase in retention and a major social media viral footprint"
  }
];

function Section({ heading, children }) {
  return (
    <section className="border-t border-black/10 py-12 md:py-16">
      <h2 className="text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#111111] md:text-[40px]">
        {heading}
      </h2>
      <div className="mt-6 space-y-5 text-[18px] font-normal text-[#333333]">{children}</div>
    </section>
  );
}

function SpinWinCaseStudy() {
  return (
    <article className="mx-auto w-full max-w-6xl pb-20 pt-10 md:pt-14">
      <header className="border-b border-black/10 pb-12 md:pb-16">
        <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#C04F36]">
          Case Study
        </p>
        <h1 className="mt-4 text-balance text-[48px] font-semibold leading-[1.04] tracking-[-0.02em] text-[#111111] md:text-[72px]">
          Spin & Win
        </h1>
        <p className="mt-5 text-[24px] leading-tight tracking-[-0.01em] text-[#2f2f33] md:text-[32px]">
          Turning Routine into Joy: How Gamification Drove a 10+ Point Lift in Retention
        </p>

        <div className="mt-10 rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/spin-win-card.png"
            alt="Spin & Win high-fidelity hero visual"
            className="h-[360px] w-full rounded-xl object-cover md:h-[460px]"
          />
        </div>
      </header>

      <Section heading="1. Project Snapshot">
        {(() => {
          const impact = snapshotItems.find((i) => i.label === "Impact");
          const rest = snapshotItems.filter((i) => i.label !== "Impact");
          return (
            <div className="space-y-5">
              {impact && (
                <div className="rounded-2xl border-2 border-[#C04F36]/30 bg-gradient-to-br from-white via-white to-[#faf8f7] px-5 py-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:px-8 md:py-8">
                  <p className="font-inter text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C04F36]">
                    {impact.label}
                  </p>
                  <p className="font-fraunces-soft mt-4 text-[22px] font-semibold leading-snug tracking-[-0.02em] text-[#1d1d1f] md:text-[28px]">
                    {impact.value}
                  </p>
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {rest.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-black/10 bg-white px-4 py-3"
                  >
                    <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6e6e73]">
                      {item.label}
                    </p>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#1d1d1f]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </Section>

      <Section heading='2. The Problem: The "Weekly Scanner" Wall'>
        <p>
          Fetch was growing rapidly, but engagement had plateaued. Users were scanning receipts, but
          not consistently enough to create a daily habit.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>The data: only about 35% of weekly scanners were scanning every day.</li>
          <li>
            The reward loop felt too slow. Earning a meaningful payout could feel like a marathon,
            leading to scanner fatigue.
          </li>
          <li>
            W4 retention was 50.29%, and we needed a stronger hook to shift Fetch from weekly utility
            to daily ritual.
          </li>
        </ul>
        <EngagementGapStackedChart />
      </Section>

      <Section heading='3. The Insight: "Speed to Reward" as a Trigger'>
        <p>
          Research surfaced a tension: users loved bonus moments, but the distance to a meaningful
          reward still felt too far.
        </p>
        <blockquote className="rounded-xl border-l-4 border-[#C04F36] bg-white px-4 py-3 text-[18px] italic text-[#1d1d1f]">
          "It takes a lot of points to earn even a $5 gift card... I’d like the potential for big
          prizes."
        </blockquote>
        <p>
          We reframed the strategy from utility to anticipation. Instead of only optimizing point
          accumulation, we designed a daily moment of excitement that closed the perceived points gap.
        </p>
      </Section>

      <Section heading='4. Design Strategy: Crafting the "Vegas" Spark'>
        <p>
          The cross-functional strategy focused on four pillars: <strong>Fun</strong>,{" "}
          <strong>Trustworthy</strong>, <strong>Simple</strong>, and <strong>Easy</strong>.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Anticipation engineering: wheel spin physics were tuned so bigger wins had longer,
            tension-building deceleration.
          </li>
          <li>
            Sensory design: haptics and custom animation made interactions feel tactile and premium.
          </li>
          <li>
            Friction reduction: one straightforward rule, snap any receipt to earn one spin per day.
          </li>
        </ul>
        <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/spin-win-motion-study.png"
            alt="Motion study comparing standard spin reel behavior with a big win deceleration and landing on a high-value prize"
            className="w-full rounded-xl object-cover"
          />
        </figure>
      </Section>

      <Section heading='5. The Messy Middle: The "Invisible Feature" Problem'>
        <p>
          Early iterations underperformed because users were not discovering the entry point: fewer
          than 50% of eligible users tapped the CTA.
        </p>
        <p>
          We introduced a first-time blocking overlay. It was a deliberate trade-off, but it created
          a decisive discovery moment. Once users experienced their first spin, return behavior became
          self-driven.
        </p>
        <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/spin-win-cta-before-after.png"
            alt="Receipt summary comparing the early, easy-to-miss Play banner with the redesigned Tap to play treatment"
            className="w-full rounded-xl object-cover"
          />
        </figure>
      </Section>

      <Section heading="6. The Final Experience: Snap, Spin, Win">
        <ul className="list-disc space-y-2 pl-6">
          <li>The trigger: user snaps any receipt.</li>
          <li>The entry: a vibrant CTA appears when a daily reward is available.</li>
          <li>The event: a full-screen wheel interaction with animated brand characters.</li>
          <li>The reward: points are added instantly with a shareable win state.</li>
        </ul>
        <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/spin-win-core-flow-screens.png"
            alt="Spin & Win core flow: post-scan screen, wheel interaction, and reward celebration"
            className="w-full rounded-xl object-cover"
          />
        </figure>
      </Section>

      <section className="border-t border-black/10 py-12 md:py-16">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12">
          <div className="lg:col-start-1 lg:row-start-1">
            <h2 className="text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#111111] md:text-[40px]">
              7. Outcome &amp; Impact
            </h2>
            <ul className="mt-6 list-disc space-y-2 pl-6 text-[18px] font-normal text-[#333333]">
              <li>Retention improved by 10+ points over W2/W4 baseline.</li>
              <li>Big wins became highly shareable and drove organic social buzz.</li>
              <li>
                The feature established long-term product value and opened future monetization paths
                such as sponsored spins.
              </li>
            </ul>
          </div>

          <figure className="w-full max-w-[480px] overflow-hidden rounded-2xl border border-black/10 bg-white p-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-self-end">
            <div className="mx-auto aspect-[9/16] w-full overflow-hidden rounded-xl">
              <video
                className="block h-full w-full object-cover"
                src="/videos/daily-reward-spin-short.mp4"
                autoPlay
                loop
                muted
                playsInline
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </figure>

          <div className="mt-2 lg:col-start-1 lg:row-start-2 lg:mt-12">
            <h2 className="text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#111111] md:text-[40px]">
              8. Reflection: The Ethics of Engagement
            </h2>
            <div className="mt-6 space-y-5 text-[18px] font-normal text-[#333333]">
              <p>
                This project sharpened the distinction between manipulation and delight. Gamification
                worked because it accelerated real user goals rather than distracting from them.
              </p>
              <p>
                What I would do differently: run earlier discovery on entry-point clarity. We optimized
                the wheel deeply before realizing the biggest conversion bottleneck was getting users to
                the experience.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="pt-14 md:pt-20">
        <p className="text-[18px] leading-relaxed text-[#333333]">
          This is just a quick snapshot! Interested in learning more about the cross-functional
          partnership and strategic trade-offs that drove this project?{" "}
          <a
            href="mailto:hello@example.com"
            className="font-medium text-[#C04F36] underline decoration-[#C04F36]/40 underline-offset-4 transition-opacity hover:opacity-80"
          >
            Get in touch.
          </a>
        </p>
      </section>
    </article>
  );
}

export default SpinWinCaseStudy;

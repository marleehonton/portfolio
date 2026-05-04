const snapshotItems = [
  { label: "Role", value: "Lead Product Designer" },
  { label: "Timeline", value: "10 Months (June 2024 – April 2025)" },
  {
    label: "Team",
    value: "PM, Devs, Data, BE Engineer, and ML Engineer"
  },
  {
    label: "Impact",
    value: "The Nudge flow drove $4.23M in its first 6 months"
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

function PointsRecoveryCaseStudy() {
  return (
    <article className="mx-auto w-full max-w-6xl pb-20 pt-10 md:pt-14">
      <header className="border-b border-black/10 pb-12 md:pb-16">
        <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#C04F36]">
          Case Study
        </p>
        <h1 className="mt-4 text-balance text-[48px] font-semibold leading-[1.04] tracking-[-0.02em] text-[#111111] md:text-[72px]">
          Points Recovery Experience (PRX)
        </h1>
        <p className="mt-5 text-[24px] leading-tight tracking-[-0.01em] text-[#2f2f33] md:text-[32px]">
          Turning Friction into Fortune: Recovering $5M in Quarterly Revenue through ML-Driven Delight
        </p>

        <div className="mt-10 rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/points-recovery-card.png"
            alt="High-fidelity hero: moment of friction on a receipt with missing points transforming into a glowing treasure-chest nudge"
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

      <Section heading='2. The Problem: The "Invisible" Value Gap'>
        <p>
          Fetch&apos;s core promise is &quot;magical&quot; receipt reading that leads to point earning,
          but 25–35% of receipt data is too vague for the system to read automatically. When points
          don&apos;t appear as expected, the gap between what users believe they earned and what lands in
          their balance becomes painfully visible.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>The Emotional Toll:</strong> When points don&apos;t appear, users feel cheated.
            This creates a moment of distrust.
          </li>
          <li>
            <strong>The Discovery Gap:</strong> In the legacy model, only power users—those who
            manually audited their receipts—successfully recovered points. Casual users, who represent
            the majority of our base, had no way of knowing they had missed an offer. By failing to
            highlight these accidental wins, we were missing the chance to educate them on the value of
            offers and to convert them into the intentional, brand-loyal shoppers that drive Fetch&apos;s
            business model.
          </li>
          <li>
            <strong>The &quot;Work&quot; Hurdle:</strong> The legacy Corrections flow felt like a
            chore—40% of users dropped out because it felt like a technical audit of their own
            shopping, rather than a benefit.
          </li>
          <li>
            <strong>The Business Leak:</strong> Without proof, Fetch couldn&apos;t bill partners. We
            were leaving $10M+ annually on the table.
          </li>
        </ul>
      </Section>

      <Section heading='3. Design Strategy: The "Buried Treasure" Pivot'>
        <p>
          My primary strategy was to shield the user from technical complexity. I didn&apos;t want them
          to think about short product descriptions or OCR errors.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>The Narrative—Finding Buried Treasure:</strong> We rebranded the entire experience
            to feel like a discovery. If points were missing, it was a treasure waiting to be found.
          </li>
          <li>
            <strong>Minimize the Clicks to Reward:</strong> The goal was to make the recovery so
            seamless it felt satisfying rather than annoying.
          </li>
          <li>
            <strong>Emotional Reframing:</strong> By using the treasure chest motif, we shifted the user
            from a state of defense (fixing a mistake) to offense (claiming a prize).
          </li>
        </ul>
        <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/prx-visual-metaphor.png"
            alt="Visual metaphor: three-step treasure discovery from buried chest to glowing coins, beside a phone mockup showing the nudge UI with the reward illustration"
            className="w-full rounded-xl object-cover"
          />
        </figure>
      </Section>

      <Section heading='4. The Technical "Handshake": Designing for ML Uncertainty'>
        <p>
          The ML model initially only identified a brand-level match (e.g., &quot;This is a Pepsi
          product&quot;). To prevent the user from feeling the guesswork of the AI, I designed an honest
          UI:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Brand over Product:</strong> We showed the brand logo to confirm we were in the
            right neighborhood without over-promising a specific payout.
          </li>
          <li>
            <strong>Collaborative Copy:</strong> Instead of technical jargon, we used: &quot;We found a
            potential match! Help us unlock your treasure.&quot;
          </li>
          <li>
            <strong>Positive Moment:</strong> If the model wasn&apos;t correct and nudged on a brand that
            didn&apos;t lead to points, we still awarded the user a small number of points so it would
            always feel like a delightful experience.
          </li>
        </ul>
      </Section>

      <Section heading="5. Exploration &amp; Decision Making: Progressive Transparency">
        <p>
          To solve the 40% fallout rate, I implemented a visual stepper for progressive disclosure.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>The Finish Line:</strong> Users could see exactly how many steps were left. By
            breaking the work into bite-sized, celebratory beats, we reduced the perceived effort.
          </li>
          <li>
            <strong>The High-Confidence Nudge:</strong> We only triggered this delightful interruption
            when the ML was highly confident, ensuring the treasure was almost always real.
          </li>
        </ul>
        <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/prx-stepper-ui.png"
            alt="PRX stepper UI: Points on the way with verifying progress, shown beside the completed flow with treasure chest celebration and points awarded"
            className="w-full rounded-xl object-cover"
          />
        </figure>
      </Section>

      <Section heading="6. Outcome & Impact">
        <p>
          In the 6 months post-rollout, PRX proved that empathy is a revenue driver.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>The Nudge Impact:</strong> This specific flow drove $4.23M in incremental revenue
            in half a year.
          </li>
          <li>
            <strong>User Retention:</strong> We turned a negative distrust moment into a delightful
            &quot;Aha!&quot; moment.
          </li>
        </ul>
      </Section>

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

export default PointsRecoveryCaseStudy;

import { DigitalMenuCuisineChart } from "../components/DigitalMenuVisualizations";

function CaseStudyFigure({ src, alt }) {
  return (
    <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-3">
      <img src={src} alt={alt} className="w-full rounded-xl object-cover" />
    </figure>
  );
}

const snapshotItems = [
  {
    label: "Role",
    value:
      "Led menu experience strategy and design—from digital ordering platform launch through continued iteration—with the product team, sales, and chefs; redesigned user flows and UI based on discovery."
  },
  {
    label: "Timeline",
    value: "Enterprise pilot at Google Sunnyvale (trial-focused sprints & iteration; later cycles paused amid COVID-19)"
  },
  {
    label: "Team",
    value:
      "Product, Sales, Kitchen R&D, Chefs, Art Director, Photographers, and cross-functional partners at Google Sunnyvale"
  },
  {
    label: "Impact",
    value:
      "Google was pleased with the lunch experience; we won the trial and validated an elevated, chef-forward program"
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

function DigitalMenuCaseStudy() {
  return (
    <article className="mx-auto w-full max-w-6xl pb-20 pt-10 md:pt-14">
      <header className="border-b border-black/10 pb-12 md:pb-16">
        <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#C04F36]">
          Case Study
        </p>
        <h1 className="mt-4 text-balance text-[48px] font-semibold leading-[1.04] tracking-[-0.02em] text-[#111111] md:text-[72px]">
          Digital Menu Experience for Google
        </h1>
        <p className="mt-5 text-[24px] leading-tight tracking-[-0.01em] text-[#2f2f33] md:text-[32px]">
          Reimagining a responsive virtual cafeteria that won Google as a client.
        </p>

        <div className="mt-10 rounded-2xl border border-black/10 bg-white p-3">
          <img
            src="/images/digital-menu-food-spread.png"
            alt="Flat-lay photograph of diverse dishes on white—elevated menu photography direction for the Google program"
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

      <Section heading="2. The Challenge: Unique Enterprise Requirements">
        <p>
          EAT Club uses tech-driven logistics to deliver a strong food experience through virtual cafeterias
          in the workplace. As we moved into the enterprise space, we earned an opportunity to trial with
          Google Sunnyvale—but their expectations didn&apos;t match our typical playbook.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>High-end menu experience:</strong> Most customers wanted fast casual at roughly an
            $11–$14 price point. Google wanted something more premium, and the design had to signal that
            shift.
          </li>
          <li>
            <strong>Chef-forward storytelling:</strong> Rather than a broad menu built for many tastes, Google
            asked for a lunch program tailored to them—dishes positioned as farm-to-table and organic, with
            that narrative visible on the menu.
          </li>
          <li>
            <strong>Hybrid ordering:</strong> They needed a mix of desktop and mobile ordering, plus a
            concierge-style grab-and-go experience.
          </li>
          <li>
            The original EAT Club menu framework couldn&apos;t carry those high-end and storytelling demands
            without a fundamental rethink.
          </li>
        </ul>
        <CaseStudyFigure
          src="/images/digital-menu-photo-guidelines.png"
          alt="Photography direction collage: clean white backgrounds, refined plating, and dishes that pop without hard edges"
        />
      </Section>

      <Section heading="3. Discovery &amp; Research">
        <p>
          <strong>Stakeholder interviews.</strong> I partnered closely with the kitchen&apos;s R&D team so the
          menu experience matched the broader food strategy. They were building a beautiful menu and had a
          strong point of view: clean, elegant presentation with a clear story for each dish—what it is,
          where it came from, and what&apos;s in it.
        </p>
        <p>
          <strong>User research.</strong> Together with the kitchen, we surveyed Googlers at Sunnyvale to
          understand cuisine preferences and specific dish interests, while we studied ordering behavior and
          patterns.
        </p>
        <DigitalMenuCuisineChart />
        <p>
          One especially useful signal was{" "}
          <strong>where people already chose to eat</strong>—the other restaurants they frequented—which
          helped ground preferences in real-world habits.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-restaurant-inspiration.png"
          alt="Restaurant menu references highlighting bold headlines, generous whitespace, and descriptive dish language"
        />
        <p>
          <strong>Trend analysis.</strong> Stakeholders wanted the menu to feel closer to dining in person,
          not just another corporate ordering surface. Alongside typical digital references, we deliberately
          studied paper menus and more traditional dining environments as part of our inspiration set.
        </p>
      </Section>

      <Section heading="4. Design, UI &amp; Visual Craft">
        <p>
          <strong>Design &amp; wireframes.</strong> With only a few sprints before the trial, we leaned on
          existing platform frameworks wherever we could. After prioritizing net-new patterns the current menu
          didn&apos;t support, I sketched wireframes that led with story first and aligned with familiar,
          contemporary food merchandising patterns.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-wireframe.png"
          alt="Low-fidelity wireframe: EAT Club daily menu with weekday sidebar, dish titles with story-first descriptions, and large image placeholders"
        />
        <p>
          <strong>UI: story-first cards.</strong> A standard EAT Club menu surfaces roughly thirty items to
          scroll through. This upscale menu emphasized quality over quantity—about ten to twelve curated
          dishes. Because each dish carried more weight, we surfaced descriptions on the main view so people
          could evaluate the short list without extra friction.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-before-after.png"
          alt="Before and after dish cards: compact tile versus larger story-first card with description, Add to Cart, ratings, and larger dietary icons"
        />
        <p>
          <strong>Iconography.</strong> To reflect farm-to-table and organic positioning, I extended our icon
          system with organic and local marks so those attributes read instantly on the menu.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-dietary-icons.png"
          alt="Row of circular dietary badges: vegetarian, vegan, dairy-free, local, organic, gluten-free, paleo, spicy"
        />
        <p>
          <strong>Visual design &amp; photography.</strong> I worked with our art director on a photography
          direction that anchored the UI for a higher-end experience—clean, modern, and intentional—with
          guidelines we took to our photographers so imagery stayed consistent with the story we were
          telling.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-hifi-menu.png"
          alt="High-fidelity daily menu: Today&apos;s Selections grid with photography, ratings, and dietary icons"
        />
      </Section>

      <Section heading="5. Testing &amp; Decision Making">
        <p>
          Once we reached mid-fidelity, internal teams disagreed on which direction would best hit our goals.
          We resolved it with a blend of <strong>user testing</strong> and{" "}
          <strong>stakeholder feedback</strong>, then locked the design we took into the trial.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-devices.png"
          alt="Responsive EAT Club menu on laptop and phone: day selector, Today&apos;s Selections grid, and mobile navigation"
        />
      </Section>

      <Section heading="6. Outcome">
        <p>
          Early data pointed to a successful pilot: Google was happy with the lunch experience, and we{" "}
          <strong>won the trial</strong>. Additional iterations—guided by menu satisfaction surveys, daily
          ordering, and review data—were ultimately paused as COVID-19 disrupted normal operations.
        </p>
      </Section>

      <section className="pt-14 md:pt-20">
        <p className="text-[18px] leading-relaxed text-[#333333]">
          This is just a quick snapshot! Interested in learning more about the cross-functional partnership and
          strategic trade-offs that drove this project?{" "}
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

export default DigitalMenuCaseStudy;

import { DigitalMenuCuisineChart } from "../components/DigitalMenuVisualizations";
import CaseStudyHero from "../components/case-study/CaseStudyHero";
import CaseStudySection from "../components/case-study/CaseStudySection";
import ProjectSnapshot from "../components/case-study/ProjectSnapshot";
import CaseStudyFigure from "../components/case-study/CaseStudyFigure";
import ContactCta from "../components/case-study/ContactCta";

const snapshotItems = [
  {
    label: "Role",
    value:
      "Led menu experience strategy and design - from digital ordering platform launch through continued iteration - with the product team, sales, and chefs; redesigned user flows and UI based on discovery."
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

function DigitalMenuCaseStudy() {
  return (
    <article className="case-study-page">
      <CaseStudyHero
        title="Digital Menu Experience for Google"
        subtitle="Reimagining a responsive virtual cafeteria that won Google as a client."
        heroImage="/images/digital-menu-food-spread.jpg"
        imageClassName="case-study-hero-media-natural"
        heroAlt="Flat-lay photograph of diverse dishes on white - elevated menu photography direction for the Google program"
      />

      <CaseStudySection heading="Project Snapshot">
        <ProjectSnapshot items={snapshotItems} />
      </CaseStudySection>

      <CaseStudySection heading="The Challenge: Unique Enterprise Requirements">
        <p>
          EAT Club uses tech-driven logistics to deliver a strong food experience through virtual cafeterias
          in the workplace. As we moved into the enterprise space, we earned an opportunity to trial with
          Google Sunnyvale - but their expectations didn&apos;t match our typical playbook.
        </p>
        <ul>
          <li>
            <strong>High-end menu experience:</strong> Most customers wanted fast casual at roughly an
            $11–$14 price point. Google wanted something more premium, and the design had to signal that
            shift.
          </li>
          <li>
            <strong>Chef-forward storytelling:</strong> Rather than a broad menu built for many tastes, Google
            asked for a lunch program tailored to them - dishes positioned as farm-to-table and organic, with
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
          src="/images/digital-menu-before.png"
          alt="Original EAT Club daily menu: weekday sidebar, today's selections, and a grid of photographed dishes"
        />
      </CaseStudySection>

      <CaseStudySection heading="Discovery &amp; Research">
        <p>
          <strong>Stakeholder interviews.</strong> I partnered closely with the kitchen&apos;s R&D team so the
          menu experience matched the broader food strategy. They were building a beautiful menu and had a
          strong point of view: clean, elegant presentation with a clear story for each dish - what it is,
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
          <strong>where people already chose to eat</strong> - the other restaurants they frequented - which
          helped ground preferences in real-world habits.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-restaurant.png"
          alt="Restaurant menu references highlighting bold headlines, generous whitespace, and descriptive dish language"
        />
        <p>
          <strong>Trend analysis.</strong> Stakeholders wanted the menu to feel closer to dining in person,
          not just another corporate ordering surface. Alongside typical digital references, we deliberately
          studied paper menus and more traditional dining environments as part of our inspiration set.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Design, UI &amp; Visual Craft">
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
          scroll through. This upscale menu emphasized quality over quantity - about ten to twelve curated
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
          direction that anchored the UI for a higher-end experience - clean, modern, and intentional - with
          guidelines we took to our photographers so imagery stayed consistent with the story we were
          telling.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-hifi-menu.png"
          alt="High-fidelity daily menu: Today's Selections grid with photography, ratings, and dietary icons"
        />
      </CaseStudySection>

      <CaseStudySection heading="Testing &amp; Decision Making">
        <p>
          Once we reached mid-fidelity, internal teams disagreed on which direction would best hit our goals.
          We resolved it with a blend of <strong>user testing</strong> and{" "}
          <strong>stakeholder feedback</strong>, then locked the design we took into the trial.
        </p>
        <CaseStudyFigure
          src="/images/digital-menu-devices.png"
          alt="Responsive EAT Club menu on laptop and phone: day selector, Today's Selections grid, and mobile navigation"
        />
      </CaseStudySection>

      <CaseStudySection heading="Outcome">
        <p>
          Early data pointed to a successful pilot: Google was happy with the lunch experience, and we{" "}
          <strong>won the trial</strong>. Additional iterations - guided by menu satisfaction surveys, daily
          ordering, and review data - were ultimately paused as COVID-19 disrupted normal operations.
        </p>
      </CaseStudySection>

      <ContactCta message="This is just a quick snapshot! Interested in learning more about the cross-functional partnership and strategic trade-offs that drove this project?" />
    </article>
  );
}

export default DigitalMenuCaseStudy;

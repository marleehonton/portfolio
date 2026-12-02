import { useEffect } from "react";

const RESUME_PDF_FILE = "Marlee-Honton-Resume-2026.pdf";

function resumePdfUrl() {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${RESUME_PDF_FILE}`.replace(/\/{2,}/g, "/");
}

async function downloadResumePdf(event) {
  event.preventDefault();
  const url = resumePdfUrl();
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const blob = await response.blob();
    const headerType = (response.headers.get("content-type") || "").toLowerCase();
    const blobType = (blob.type || "").toLowerCase();
    const head = await blob.slice(0, 5).text();
    const looksPdf =
      headerType.includes("application/pdf") ||
      blobType.includes("pdf") ||
      head.startsWith("%PDF-");
    if (!looksPdf) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = RESUME_PDF_FILE;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

const personSchema = {
  "@type": "Person",
  name: "Marlee Delia Honton",
  alternateName: "Marlee Honton",
  url: "https://marleehonton.com",
  jobTitle: "Staff Product Designer",
  description:
    "Staff Product Designer specializing in human-centered design, gamification, and data-informed product strategy.",
  worksFor: {
    "@type": "Organization",
    name: "Fetch Rewards",
    sameAs: "https://www.fetch.com"
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Northeastern University",
      address: { "@type": "PostalAddress", addressLocality: "Boston", addressRegion: "MA" }
    }
  ],
  knowsAbout: [
    "End-to-end growth design",
    "Activation and onboarding",
    "Habit formation and retention loops",
    "Gamification and engagement mechanics",
    "Funnel and cohort analysis",
    "Hypothesis-driven experimentation",
    "Systems thinking",
    "Behavioral design",
    "Service blueprinting",
    "Executive storytelling",
    "Cross-functional alignment",
    "Design mentorship",
    "Design systems",
    "High-craft UI and motion design",
    "Rapid code prototyping",
    "Narrative and game design"
  ]
};

const jobPostingSchema = {
  "@type": "JobPosting",
  title: "Staff Product Designer",
  description:
    "Staff Product Designer role: human-centered design for revenue-driving product experiences, cross-functional partnership with PMs and engineers, and design systems leadership. Representative of current professional experience; see resume for full history.",
  datePosted: "2021-04-01",
  employmentType: "FULL_TIME",
  hiringOrganization: {
    "@type": "Organization",
    name: "Fetch Rewards",
    sameAs: "https://www.fetch.com"
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressCountry: "US"
    }
  }
};

const resumeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [personSchema, jobPostingSchema]
};

function ResumePage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Marlee Honton | Resume";
    let meta = document.querySelector('meta[name="description"]');
    const createdMeta = !meta;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    const previousContent = meta.getAttribute("content") || "";
    meta.setAttribute(
      "content",
      "Resume for Marlee Honton - Staff Product Designer with experience at Fetch Rewards, EAT Club by Compass Group, and Shine On Collective."
    );
    return () => {
      document.title = previousTitle;
      if (createdMeta && meta.parentNode) {
        meta.parentNode.removeChild(meta);
      } else {
        meta.setAttribute("content", previousContent);
      }
    };
  }, []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resumeStructuredData) }}
      />

      <article className="resume-page page-shell max-w-3xl print:max-w-none print:pb-0 print:pt-0">
        <header className="page-header print:border-black print:pb-4">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[2rem] font-semibold leading-tight tracking-[-0.03em] text-ink print:text-[18pt]">
                Marlee Honton
              </h1>
              <p className="mt-2 text-[15px] text-muted print:text-[11pt] print:text-black">
                <a
                  href="https://marleehonton.com"
                  className="underline decoration-ink/20 underline-offset-2 print:text-black print:no-underline"
                >
                  marleehonton.com
                </a>
              </p>
            </div>
            <a
              href={resumePdfUrl()}
              download={RESUME_PDF_FILE}
              onClick={downloadResumePdf}
              className="resume-download-btn"
            >
              Download PDF
            </a>
          </div>
        </header>

        <section id="experience" className="border-b border-ink/10 py-10 print:border-black print:py-4">
          <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] text-ink print:text-[13pt] print:text-black md:text-[1.875rem]">
            Experience
          </h2>

          <div className="mt-8 space-y-10 print:mt-4 print:space-y-5">
            <section aria-labelledby="job-fetch">
              <header className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                <h3 id="job-fetch" className="font-serif text-[17px] font-semibold text-ink print:text-[11pt] print:text-black">
                  Staff Product Designer
                </h3>
                <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted print:text-[9pt] print:text-black">
                  Fetch Rewards · April 2021 – Present
                </p>
              </header>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-body print:mt-2 print:text-[11pt] print:text-black print:leading-snug">
                <li>
                  Owned end-to-end growth across activation, onboarding, engagement, and retention flows,
                  shaping habitual loops and gamified engagement mechanics using a propensity model to
                  identify and activate key habit drivers within the first 7 days and beyond across a
                  consumer platform of 13M+ active users.
                </li>
                <li>
                  Led through ambiguity by translating broad business and funnel problems into phased
                  roadmaps and hypothesis-driven A/B experiments - including the ML-backed Points Recovery
                  Experience (PRX), which recovered $5M+ in quarterly revenue and secured $10M+ in annual
                  partner billing.
                </li>
                <li>
                  Built high-fidelity, functional prototypes with real data using Cursor and Claude Code to
                  test concepts early and de-risk complex bets, while raising the visual, motion, and
                  interaction bar through reusable components and patterns that scaled across teams.
                </li>
                <li>
                  Partnered with Product, Engineering, Data Science, and ML leadership to align rapid
                  experimentation with long-term product direction - synthesizing user behavior and
                  experiment data into compelling executive narratives while mentoring junior and mid-level
                  designers.
                </li>
              </ul>
            </section>

            <section aria-labelledby="job-eatclub">
              <header className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                <h3 id="job-eatclub" className="font-serif text-[17px] font-semibold text-ink print:text-[11pt] print:text-black">
                  Product Designer
                </h3>
                <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted print:text-[9pt] print:text-black">
                  EAT Club by Compass Group · January 2019 – April 2021
                </p>
              </header>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-body print:mt-2 print:text-[11pt] print:text-black print:leading-snug">
                <li>
                  Designed strategic, data-informed B2B and B2C experiences that drove account retention
                  across three Fortune 500 clients generating $15M+ in annual revenue.
                </li>
                <li>
                  Partnered within a 30-person cross-functional organization across Product, Engineering, and
                  Marketing to diagnose user friction through quantitative and qualitative testing and ship
                  25+ end-to-end products and features.
                </li>
              </ul>
            </section>

            <section aria-labelledby="job-shine">
              <header className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                <h3 id="job-shine" className="font-serif text-[17px] font-semibold text-ink print:text-[11pt] print:text-black">
                  Creative Director
                </h3>
                <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted print:text-[9pt] print:text-black">
                  Shine On Collective · December 2015 – Present
                </p>
              </header>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-body print:mt-2 print:text-[11pt] print:text-black print:leading-snug">
                <li>
                  Led end-to-end creative and systems direction from open-ended briefs to shipped
                  multi-channel experiences and playable games for 600+ participants and brand partners
                  including LEGO, Amazon Prime, and Roguelike Tavern (featured in the LA Times and NBC Los
                  Angeles).
                </li>
              </ul>
            </section>
          </div>
        </section>

        <section id="skills" className="border-b border-ink/10 py-10 print:border-black print:py-4">
          <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink print:text-[13pt] print:text-black md:text-[1.875rem]">
            Skills
          </h2>
          <dl className="mt-6 space-y-6 text-base leading-relaxed text-body print:mt-3 print:space-y-3 print:text-[11pt] print:text-black">
            <div>
              <dt className="font-serif text-[17px] font-semibold text-ink print:text-[11pt] print:text-black">Growth & Product Strategy</dt>
              <dd className="mt-1">
                End-to-End Growth Design, Activation & Onboarding, Habit Formation & Retention Loops,
                Gamification & Engagement Mechanics, Funnel & Cohort Analysis, Hypothesis-Driven
                Experimentation (A/B Testing), Systems Thinking, Behavioral Design, Service Blueprinting
              </dd>
            </div>
            <div>
              <dt className="font-serif text-[17px] font-semibold text-ink print:text-[11pt] print:text-black">Leadership & Execution</dt>
              <dd className="mt-1">
                Executive Storytelling, Cross-Functional Alignment (PM, Eng, Data Science, ML), Design
                Mentorship, Design Systems & Reusable Patterns, High-Craft UI & Motion Design, Rapid Code
                Prototyping, Narrative & Game Design
              </dd>
            </div>
            <div>
              <dt className="font-serif text-[17px] font-semibold text-ink print:text-[11pt] print:text-black">Tools</dt>
              <dd className="mt-1">
                Figma, FigJam, Figma Make, Cursor, Claude, Miro, Jira, Asana, Confluence, Notion, Hex, Eppo,
                UserTesting
              </dd>
            </div>
          </dl>
        </section>

        <section id="education" className="py-10 print:py-4">
          <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink print:text-[13pt] print:text-black md:text-[1.875rem]">
            Education
          </h2>
          <div className="mt-6 space-y-8 text-base leading-relaxed text-body print:mt-3 print:space-y-4 print:text-[11pt] print:text-black">
            <section aria-labelledby="edu-neu">
              <h3 id="edu-neu" className="font-serif text-[17px] font-semibold text-ink print:text-[11pt] print:text-black">
                Northeastern University
              </h3>
              <p className="mt-1 text-[15px] text-muted print:text-[11pt] print:text-black">
                Boston, MA
              </p>
              <p className="mt-2 text-[15px] text-muted print:text-[11pt] print:text-black">
                Bachelor of Arts, Theatre · May 2012 · Magna cum laude
              </p>
            </section>
          </div>
        </section>
      </article>
    </>
  );
}

export default ResumePage;

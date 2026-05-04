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
  email: "marleedelia@gmail.com",
  telephone: "+1-315-427-7682",
  jobTitle: "Lead Product Designer",
  description:
    "Lead Product Designer specializing in human-centered design, gamification, and data-informed product strategy.",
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
    },
    {
      "@type": "EducationalOrganization",
      name: "DesignLab UX Academy"
    }
  ],
  knowsAbout: [
    "Product strategy",
    "Systems thinking",
    "Behavioral design",
    "Gamification",
    "Narrative design",
    "Cross-functional collaboration",
    "Design mentorship",
    "Agile methodologies",
    "Data-informed design",
    "Service blueprinting",
    "Rapid prototyping",
    "Figma",
    "UX research"
  ]
};

const jobPostingSchema = {
  "@type": "JobPosting",
  title: "Lead Product Designer",
  description:
    "Lead Product Designer role: human-centered design for revenue-driving product experiences, cross-functional partnership with PMs and engineers, and design systems leadership. Representative of current professional experience; see resume for full history.",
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
      "Resume for Marlee Honton — Lead Product Designer with experience at Fetch Rewards, EAT Club, and Shine On Collective."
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

      <article className="resume-page mx-auto max-w-3xl pb-20 pt-10 md:pt-14 print:max-w-none print:pb-0 print:pt-0">
        <header className="border-b border-black/10 pb-8 print:border-black print:pb-4">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-[#111111] print:text-[18pt]">
                Marlee Honton
              </h1>
              <p className="font-inter mt-2 text-[15px] text-[#424245] print:text-[11pt] print:text-black">
                <a
                  href="https://marleehonton.com"
                  className="underline decoration-black/20 underline-offset-2 print:text-black print:no-underline"
                >
                  marleehonton.com
                </a>
                <span className="mx-2 text-black/30 print:text-black">·</span>
                <a
                  href="mailto:marleedelia@gmail.com"
                  className="underline decoration-black/20 underline-offset-2 print:text-black print:no-underline"
                >
                  marleedelia@gmail.com
                </a>
                <span className="mx-2 text-black/30 print:text-black">·</span>
                <a
                  href="tel:+13154277682"
                  className="underline decoration-black/20 underline-offset-2 print:text-black print:no-underline"
                >
                  (315) 427-7682
                </a>
              </p>
            </div>
            <a
              href={resumePdfUrl()}
              download={RESUME_PDF_FILE}
              onClick={downloadResumePdf}
              className="resume-download-btn font-inter print:hidden"
            >
              Download PDF
            </a>
          </div>
        </header>

        <section id="experience" className="border-b border-black/10 py-10 print:border-black print:py-4">
          <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#111111] print:text-[13pt] print:text-black md:text-[30px]">
            Experience
          </h2>

          <div className="mt-8 space-y-10 print:mt-4 print:space-y-5">
            <section aria-labelledby="job-fetch">
              <header className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                <h3 id="job-fetch" className="font-fraunces-soft text-[17px] font-semibold text-[#1d1d1f] print:text-[11pt] print:text-black">
                  Lead Product Designer
                </h3>
                <p className="font-inter text-[13px] font-medium uppercase tracking-[0.06em] text-[#6e6e73] print:text-[9pt] print:text-black">
                  Fetch Rewards · April 2021 – Present
                </p>
              </header>
              <ul className="font-inter mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-[#333333] print:mt-2 print:text-[11pt] print:text-black print:leading-snug">
                <li>
                  Champion human-centered design within an agile environment, utilizing quantitative data
                  and qualitative research to pivot strategies for core revenue-driving features, including
                  the Points Recovery Experience (PRX), which recovered $5M+ in quarterly revenue and
                  secured $10M+ in annual partner billing through ML-driven data monetization.
                </li>
                <li>
                  Shipped 10+ high-impact features by partnering with cross-functional teams of PMs, ML
                  engineers, and developers; managed the lifecycle from early-stage discovery and
                  wireframing to pixel-perfect delivery and post-launch iteration.
                </li>
                <li>
                  Elevated design craft and UI standards across the organization by utilizing motion design,
                  haptics, and advanced prototyping to create industry-leading moments of delight.
                </li>
                <li>
                  Mentor and guide junior and mid-level designers, providing actionable feedback during
                  design crits, establishing best practices for Figma file hygiene, and helping the team
                  navigate complex stakeholder environments.
                </li>
              </ul>
            </section>

            <section aria-labelledby="job-eatclub">
              <header className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                <h3 id="job-eatclub" className="font-fraunces-soft text-[17px] font-semibold text-[#1d1d1f] print:text-[11pt] print:text-black">
                  Product Designer
                </h3>
                <p className="font-inter text-[13px] font-medium uppercase tracking-[0.06em] text-[#6e6e73] print:text-[9pt] print:text-black">
                  EAT Club · January 2019 – April 2021
                </p>
              </header>
              <ul className="font-inter mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-[#333333] print:mt-2 print:text-[11pt] print:text-black print:leading-snug">
                <li>
                  Implemented strategic solutions and human-centered design resulting in retention of three
                  Fortune 500 company clients that brought in over $15M in yearly revenue.
                </li>
                <li>
                  Collaborated with an agile team of 30 that included product designers, engineers, project
                  managers, marketing, and company stakeholders to generate ideas, map user flows, and lead
                  creation of low- to high-fidelity visual design mockups, wireframes, sketches, prototypes,
                  and pixel-perfect products.
                </li>
                <li>
                  Advocated for end-user experience to ship over 25 B2B and B2C products and features that
                  meet user needs.
                </li>
                <li>
                  Prioritized visual design and developed strategies based on user research, including
                  quantitative and qualitative data-driven testing, current trends, and competitor analysis.
                </li>
              </ul>
            </section>

            <section aria-labelledby="job-shine">
              <header className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4">
                <h3 id="job-shine" className="font-fraunces-soft text-[17px] font-semibold text-[#1d1d1f] print:text-[11pt] print:text-black">
                  Creative Director
                </h3>
                <p className="font-inter text-[13px] font-medium uppercase tracking-[0.06em] text-[#6e6e73] print:text-[9pt] print:text-black">
                  Shine On Collective · December 2015 – Present
                </p>
              </header>
              <ul className="font-inter mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-[#333333] print:mt-2 print:text-[11pt] print:text-black print:leading-snug">
                <li>
                  Created an award-winning physical at-home game and immersive experience from start to
                  finish in three months.
                </li>
                <li>
                  Over 600 players traversed the narrative experience through letters, audio, found objects,
                  and puzzles.
                </li>
                <li>
                  Designed brand experiences for clients such as LEGO, Amazon Prime, and Roguelike Tavern.
                </li>
                <li>Featured in the LA Times, NBC Los Angeles, and more.</li>
              </ul>
            </section>
          </div>
        </section>

        <section id="skills" className="border-b border-black/10 py-10 print:border-black print:py-4">
          <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#111111] print:text-[13pt] print:text-black md:text-[30px]">
            Skills
          </h2>
          <ul className="font-inter mt-6 grid list-none gap-2 text-[16px] leading-snug text-[#333333] sm:grid-cols-2 print:mt-3 print:columns-2 print:text-[11pt] print:text-black">
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Product strategy
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Systems thinking
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Behavioral design
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Gamification
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Narrative design
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Cross-functional collaboration
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Design mentorship
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Agile &amp; lean methodologies
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Data-informed design
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Service blueprinting
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Rapid prototyping
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Vibe coding
            </li>
            <li className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1 before:w-1 before:rounded-full before:bg-[#333333] print:before:bg-black">
              Game design
            </li>
          </ul>

          <h3 className="font-fraunces-soft mt-10 text-[18px] font-semibold tracking-[-0.02em] text-[#111111] print:mt-6 print:text-[12pt] print:text-black">
            Tools
          </h3>
          <ul className="font-inter mt-4 flex list-none flex-wrap gap-x-4 gap-y-2 text-[16px] text-[#333333] print:mt-2 print:text-[11pt] print:text-black">
            {[
              "Figma",
              "FigJam",
              "Figma Make",
              "Cursor",
              "Claude",
              "Miro",
              "Jira",
              "Asana",
              "Confluence",
              "Notion",
              "Hex",
              "Eppo",
              "UserTesting"
            ].map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>

        <section id="education" className="py-10 print:py-4">
          <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#111111] print:text-[13pt] print:text-black md:text-[30px]">
            Education
          </h2>
          <div className="font-inter mt-6 space-y-8 text-[16px] leading-relaxed text-[#333333] print:mt-3 print:space-y-4 print:text-[11pt] print:text-black">
            <section aria-labelledby="edu-neu">
              <h3 id="edu-neu" className="font-fraunces-soft text-[17px] font-semibold text-[#1d1d1f] print:text-[11pt] print:text-black">
                Northeastern University
              </h3>
              <p className="mt-1 text-[15px] text-[#424245] print:text-[11pt] print:text-black">
                Boston, MA
              </p>
              <p className="mt-2 font-medium text-[#1d1d1f] print:text-black">
                Bachelor of Arts, Theatre · May 2012 · Magna cum laude
              </p>
            </section>
            <section aria-labelledby="edu-designlab">
              <h3 id="edu-designlab" className="font-fraunces-soft text-[17px] font-semibold text-[#1d1d1f] print:text-[11pt] print:text-black">
                DesignLab — UX Academy
              </h3>
              <p className="mt-2 text-[15px] text-[#424245] print:text-[11pt] print:text-black">
                March 2019
              </p>
            </section>
          </div>
        </section>
      </article>
    </>
  );
}

export default ResumePage;

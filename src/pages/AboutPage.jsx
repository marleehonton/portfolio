import MailLink from "../components/MailLink";

function AboutPage() {
  return (
    <article className="page-shell">
      <header className="page-header">
        <p className="eyebrow">About</p>
        <h1 className="page-title">Hey there, I&apos;m Marlee.</h1>
      </header>

      <div className="about-grid">
        <div className="about-copy">
          <p>
            I&apos;m a Los Angeles based Staff Product Designer currently at{" "}
            <a
              href="https://fetch.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Fetch
            </a>
            . I&apos;m all about using storytelling to create human centered interactions in digital and physical
            environments. My designs solve problems, engage people and tell stories.
          </p>
          <p>
            I have a background in immersive theatre where I create compelling interactions and stories that
            people can lose themselves within. As a UX Designer, I take these same concepts and translate them
            to digital experiences.
          </p>
          <p>
            When I&apos;m not on the computer, I&apos;m designing puzzles and creating escape room boxes with my
            immersive theatre company, Shine On Collective. We were honored to be featured in the{" "}
            <em>LA Times</em> for our innovative game design. That&apos;s me in{" "}
            <a
              href="https://www.latimes.com/entertainment-arts/story/2021-01-21/immersive-theater-troupe-game-puzzle-in-a-box-shine-on"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              some bamboo
            </a>
            !
          </p>
          <p>
            I&apos;m excited to continue to solve problems and tell stories by creating innovative physical and
            digital experiences.
          </p>
          <p>
            Want to chat?{" "}
            <MailLink className="text-link">I&apos;d love to hear from you.</MailLink>
          </p>
        </div>

        <figure className="about-photo">
          <div className="about-photo-frame">
            <img
              src="/images/about-marlee.png"
              alt="Marlee holding a teacup in a warm, vintage-style cafe"
            />
          </div>
        </figure>
      </div>
    </article>
  );
}

export default AboutPage;

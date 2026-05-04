function AboutPage() {
  return (
    <article className="mx-auto w-full max-w-6xl pb-20 pt-10 md:pt-14">
      <header className="border-b border-black/10 pb-10 md:pb-12">
        <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#C04F36]">About</p>
        <h1 className="mt-4 text-balance text-[40px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#111111] md:text-[56px]">
          Hey there, I&apos;m Marlee.
        </h1>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:items-start">
        <div className="space-y-5 text-[18px] font-normal leading-relaxed text-[#333333]">
          <p>
            I&apos;m a Los Angeles based Lead Product Designer currently at{" "}
            <a
              href="https://fetch.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C04F36] underline decoration-[#C04F36]/40 underline-offset-4 transition-opacity hover:opacity-80"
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
              className="font-medium text-[#C04F36] underline decoration-[#C04F36]/40 underline-offset-4 transition-opacity hover:opacity-80"
            >
              some bamboo
            </a>
            !
          </p>
          <p>
            I&apos;m excited to continue to solve problems and tell stories by creating innovative physical and
            digital experiences.
          </p>
          <p className="pt-4 text-[18px] text-[#333333]">
            Want to chat? I&apos;d love to hear from you.{" "}
            <a
              href="mailto:marleedelia@gmail.com"
              className="font-medium text-[#C04F36] underline decoration-[#C04F36]/40 underline-offset-4 transition-opacity hover:opacity-80"
            >
              marleedelia@gmail.com
            </a>
          </p>
        </div>

        <figure className="lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white p-3 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
            <img
              src="/images/about-marlee.png"
              alt="Marlee holding a teacup in a warm, vintage-style cafe"
              className="aspect-[4/5] w-full rounded-xl object-cover md:aspect-[3/4]"
            />
          </div>
        </figure>
      </div>
    </article>
  );
}

export default AboutPage;

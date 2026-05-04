function Hero() {
  return (
    <section className="pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="max-w-4xl">
        <p className="mb-8 inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-[#6e6e73]">
          Lead Product Designer
        </p>
        <h1 className="text-balance text-[46px] font-semibold leading-[1.02] tracking-[-0.02em] text-[#111111] md:text-[72px] lg:text-[86px]">
          Creating experiences that solve problems, engage people & tell stories.
        </h1>
        <p className="font-fraunces-soft mt-9 inline-flex items-center gap-3 text-[20px] leading-none tracking-[-0.01em] text-[#424245]">
          <span className="font-bold text-[#1d1d1f]">7+ Years</span>
          <span className="inline-flex h-[0.9em] items-center text-[#8d8d92]">|</span>
          <span>
            currently @ <span className="font-bold text-[#1d1d1f]">Fetch Rewards</span>
          </span>
        </p>
      </div>
    </section>
  );
}

export default Hero;

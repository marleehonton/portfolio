function getTilt(index) {
  const tilts = [-0.9, 0.8, -0.55, 0.65, -0.35, 0.45];
  return tilts[index % tilts.length];
}

function ProjectCard({ project, index }) {
  const tilt = getTilt(index);
  const href = project.href || "#";

  return (
    <article
      className="figjam-card group overflow-hidden rounded-[16px] border border-black/10 bg-white p-3"
      style={{ "--figjam-tilt": `${tilt}deg` }}
    >
      <a href={href} className="block">
        <div className="overflow-hidden rounded-[14px] bg-[#f6f2eb]">
          <img
            src={project.image}
            alt={project.title}
            className="h-[280px] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-90 md:h-[340px]"
            loading="lazy"
          />
        </div>
        <div className="px-1 pb-2 pt-6">
          <p className="mb-3 text-[13px] font-bold uppercase tracking-[0.1em] text-[#C04F36] md:text-[14px]">
            {project.category}
          </p>
          <h3 className="font-fraunces-soft text-[30px] font-semibold leading-tight tracking-[-0.02em] text-[#1d1d1f] md:text-[32px]">
            {project.title}
          </h3>
          <p className="mt-3 max-w-xl text-[18px] font-normal leading-[1.6] text-[#424245]">
            {project.description}
          </p>
        </div>
      </a>
    </article>
  );
}

export default ProjectCard;

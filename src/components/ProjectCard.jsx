import { Badge, BodyText, DisplayText, Panel } from "../design-system";
import useScrollEntrance from "../hooks/useScrollEntrance";

const layoutClasses = {
  full: "project-tile-full",
  spin: "project-tile-spin",
  digital: "project-tile-digital",
  narrative: "project-tile-narrative"
};

const copyClasses = {
  left: "project-tile-copy-left",
  "left-top": "project-tile-copy-left-top",
  "right-bottom": "project-tile-copy-right-bottom",
  "right-top": "project-tile-copy-right-top"
};

const splitLayouts = new Set(["full", "spin", "narrative"]);

const PHONE_IMAGE_WIDTH = 886;
const PHONE_IMAGE_HEIGHT = 1853;

function phoneSrc(src) {
  return src;
}

function ProjectCopy({ project, title, isSplit = false }) {
  const isNarrative = project.layout === "narrative";

  return (
    <div className={`project-tile-content${isNarrative ? " project-tile-content-wide" : ""}`}>
      {project.badge ? <Badge className="whitespace-nowrap">{project.badge}</Badge> : null}
      <DisplayText as="h2" size={isSplit ? "lg" : "sm"}>
        {title}
      </DisplayText>
      <BodyText size="body">{project.description}</BodyText>
    </div>
  );
}

function ProjectMedia({ project }) {
  if (project.images) {
    return (
      <div className="project-tile-phones">
        {project.images.map((image) => (
          <img
            key={image.src}
            src={phoneSrc(image.src)}
            srcSet={image.srcSet}
            width={image.width || PHONE_IMAGE_WIDTH}
            height={image.height || PHONE_IMAGE_HEIGHT}
            alt=""
            className="project-tile-phone-image"
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt=""
      className={
        project.layout === "narrative"
          ? "project-tile-narrative-image"
          : project.mediaClass || "project-tile-media"
      }
      loading="lazy"
    />
  );
}

function ProjectCard({ project }) {
  const { ref, isVisible } = useScrollEntrance();
  const revealClass = `scroll-reveal${isVisible ? " is-visible" : ""}`;
  const title = project.displayTitle || project.title;
  const layoutClass = layoutClasses[project.layout] || layoutClasses.full;
  const copyClass = copyClasses[project.copy] || copyClasses.left;
  const isSplit = splitLayouts.has(project.layout);
  const isNarrativeSplit = project.layout === "narrative";

  if (project.layout === "digital") {
    return (
      <Panel as="a" href={project.href} ref={ref} className={`project-tile project-tile-digital group ${revealClass}`}>
        <div className="project-tile-digital-copy">
          <ProjectCopy project={project} title={title} />
        </div>
        <div className="project-tile-digital-media" aria-hidden="true">
          <ProjectMedia project={project} />
        </div>
      </Panel>
    );
  }

  if (isSplit) {
    const copy = (
      <div className="project-tile-split-copy">
        <ProjectCopy project={project} title={title} isSplit={project.layout !== "narrative"} />
      </div>
    );
    const media = (
      <div className="project-tile-split-media" aria-hidden="true">
        <ProjectMedia project={project} />
      </div>
    );

    return (
      <Panel
        as="a"
        href={project.href}
        ref={ref}
        className={`project-tile project-tile-split group ${revealClass} ${isNarrativeSplit ? "project-tile-split-reverse" : ""} ${layoutClass}`}
      >
        {copy}
        {media}
      </Panel>
    );
  }

  return (
    <Panel as="a" href={project.href} ref={ref} className={`project-tile group ${revealClass} ${layoutClass}`}>
      <div className="project-tile-visual" aria-hidden="true">
        <ProjectMedia project={project} />
      </div>

      <div className={`project-tile-copy ${copyClass}`}>
        <ProjectCopy project={project} title={title} />
      </div>
    </Panel>
  );
}

export default ProjectCard;

import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ToolGrid from "./ToolGrid";

const [pointsRecovery, spinWin, digitalMenu, narrativeBox] = projects;

function ProjectGrid() {
  return (
    <section id="work" className="bento-grid">
      <ProjectCard project={pointsRecovery} />

      <div className="bento-work-columns">
        <div className="bento-col-left">
          <ToolGrid />
          <ProjectCard project={digitalMenu} />
        </div>

        <div className="bento-col-right">
          <ProjectCard project={spinWin} />
          <ProjectCard project={narrativeBox} />
        </div>
      </div>
    </section>
  );
}

export default ProjectGrid;

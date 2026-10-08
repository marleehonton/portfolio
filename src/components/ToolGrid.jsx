import { tools } from "../data/projects";
import { DisplayText, Panel } from "../design-system";
import useScrollEntrance from "../hooks/useScrollEntrance";

function ToolGrid() {
  const { ref, isVisible } = useScrollEntrance();

  return (
    <Panel ref={ref} className={`tools-panel scroll-reveal${isVisible ? " is-visible" : ""}`}>
      <DisplayText as="h2" size="sm" className="mb-4">
        Some of my tools
      </DisplayText>
      <div className="tools-grid">
        {tools.map((tool) => (
          <div key={tool.name} className="tool-tile">
            <img src={tool.image} alt={tool.name} loading="lazy" />
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default ToolGrid;

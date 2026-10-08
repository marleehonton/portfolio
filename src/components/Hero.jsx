import { Link } from "react-router-dom";
import { Badge, BodyText, DisplayText, Panel } from "../design-system";
import ScrollReveal from "./ScrollReveal";

function Hero() {
  return (
    <section className="pb-5 pt-8 md:pt-10">
      <ScrollReveal className="hero-grid">
        <Panel className="hero-panel">
          <div className="flex flex-col gap-8">
            <Badge>10+ years experience</Badge>
            <DisplayText>Product Design Leader</DisplayText>
            <div className="flex flex-col gap-4">
              <BodyText>
                Using AI, strong visual craft, and strategic product thinking to turn ambiguous problems
                into clear, intuitive experiences.
              </BodyText>
              <Link to="/leadership" className="text-link text-body w-fit">
                My leadership strategy
              </Link>
            </div>
          </div>
        </Panel>

        <Panel className="hero-photo-panel">
          <img
            src="/images/hero-marlee.png"
            alt="Illustration of Marlee smiling with ponytail"
            className="hero-photo"
          />
        </Panel>
      </ScrollReveal>
    </section>
  );
}

export default Hero;

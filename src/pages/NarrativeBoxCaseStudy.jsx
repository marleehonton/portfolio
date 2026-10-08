import CaseStudyHero from "../components/case-study/CaseStudyHero";
import CaseStudySection from "../components/case-study/CaseStudySection";
import ProjectSnapshot from "../components/case-study/ProjectSnapshot";
import CaseStudyFigure from "../components/case-study/CaseStudyFigure";
import ContactCta from "../components/case-study/ContactCta";

const snapshotItems = [
  {
    label: "Role",
    value: "Co-founder - user experience design & game development, Shine On Collective"
  },
  {
    label: "Timeline",
    value: "2020 onward (pivot at the onset of COVID through ongoing collaborations)"
  },
  {
    label: "Format",
    value: "At-home narrative boxes - physical artifacts, puzzles, audio & video, and selective digital layers"
  },
  {
    label: "Collaborators",
    value: "Theatre collective, local restaurants & bars, chefs, and extended creative partners"
  },
  {
    label: "Impact",
    value:
      "1,000+ players across 34+ US states, LA Times coverage, and an Interaction Awards shortlist for Welcome Home"
  }
];

function NarrativeBoxCaseStudy() {
  return (
    <article className="case-study-page">
      <CaseStudyHero
        title="Narrative Box Experience"
        subtitle="Creating award-winning, at-home experiences that are part escape room, part immersive theatre, and part tabletop game."
        heroImage="/images/narrative-box-hero-welcome-feast.png"
        heroAlt="Welcome Home narrative box beside an in-world dinner spread - steak, wine, and curated props on a dark stone surface"
      />

      <CaseStudySection heading="Project Snapshot">
        <ProjectSnapshot items={snapshotItems} />
      </CaseStudySection>

      <CaseStudySection heading="Origins: From theatre to the first box">
        <p>
          At the onset of COVID, my immersive theatre company, Shine On Collective, began building
          experiences that could ship in a box and be played at home. With a blend of narrative and puzzles,
          audio and video, those boxes became an outlet for hundreds of people across the United States and
          Canada.
        </p>
        <p>
          We created <strong>Welcome Home</strong> as our first experimental at-home theatrical product. After a
          feature in the <em>Los Angeles Times</em>, we went on to build many more in collaboration with local
          restaurants and bars.
        </p>
        <p>
          Before COVID, our shows depended on intimacy between performers and audience - narrative storytelling
          and worlds that invited people to become part of the journey. When in-person performance paused, the
          question became: what do people need from play, catharsis, or entertainment right now, and how could
          our storytelling meet that moment?
        </p>
        <p>
          We focused on what we already did well - creating intimacy, crafting experiences, telling stories - and
          learned to deliver it through an entirely new medium and constraint set.
        </p>
        <CaseStudyFigure
          src="/images/narrative-box-packaging-unboxing.png"
          alt="Player-shared photo of a Welcome Home shipment: wrapped box with twine, neighborhood brochure, and addressed envelope on a wood floor"
        />
      </CaseStudySection>

      <CaseStudySection heading="Methodology: Getting off a screen">
        <p>
          Many theatre makers moved to Zoom and other conferencing tools. In my own day-to-day I was already on
          a computer all day; the last thing I wanted after work was another screen. That personal tension pushed
          us toward the physical: <strong>Could we build meaning through objects</strong> - so that looking,
          exploring, and touching them made players feel part of the world those objects came from?
        </p>
        <p>
          We eventually layered in other digital media, but from the start we asked how physical materials could
          build a world and connection between people. Without live facilitators in the room, we still wanted
          players to feel they had joined a community inside a newly discovered world.
        </p>
      </CaseStudySection>

      <CaseStudySection heading="Development: Discovering player agency">
        <p>
          Like our live shows, the process put <strong>player agency</strong> at the center. Early in each
          project we defined the audience&apos;s role in the story: their narrative goal, the obstacles in their
          way, and why it had to be <em>this</em> player - not a generic stand-in. The narrative was shaped around
          those questions.
        </p>
        <CaseStudyFigure
          src="/images/narrative-box-neighborhood-clues.png"
          alt="Welcome Home props: folded neighborhood map, Neighborhood Watch pins, newspaper clipping, and phone on cork"
        />
      </CaseStudySection>

      <CaseStudySection heading="Narrative, puzzles, and flow">
        <p>
          <strong>Telling the story.</strong> Whether the premise was a neighborhood murder, a sci-fi mystery,
          or tracking down an evil circus, narrative stayed at the core. We gravitated toward stories about
          women&apos;s experiences and often used horror to illuminate real-world fears. We also liked putting
          players in a position to help someone - even in fiction, the feeling of being able to help is universal.
          In <strong>Codename Burg3r: Eternal Circus</strong>, players are contacted by someone whose sister
          E&apos;ifi has gone missing; they need the players&apos; help to figure out where she could be.
        </p>
        <p>
          <strong>Puzzles as gatekeepers.</strong> Live events let you steer the room: lock a door, redirect
          traffic. At home you cannot. Puzzles became our way to gate information and reveal story beats - they
          structured narrative flow and deepened agency. In <strong>Roguelike Tavern Presents: Spirits of
          Tillinghast</strong>, players hack into the unsettling database of a shadowy science organization to
          move the plot forward.
        </p>
        <CaseStudyFigure
          src="/images/narrative-box-spirits-tillinghast.png"
          alt="Spirits of Tillinghast at-home kit: spirit samples, cryptic research notes, Tillinghast Organization card, and bar collateral on a dark table"
        />
      </CaseStudySection>

      <CaseStudySection heading="Narrative & experience mechanics">
        <p>
          <strong>Experience of time.</strong> Immersive work often casts the audience as someone else. In{" "}
          <strong>Welcome Home</strong>, players step into the protagonist&apos;s shoes - retracing his path,
          solving his puzzles, sharing his discoveries. The story is something they look back on, as he did. In
          another project we leaned on text messages: players guided the lead character in something closer to
          real time. That raised agency but felt less theatrical, with less room for stylized, non-literal
          devices.
        </p>
        <p>
          <strong>Sandbox vs. linear.</strong> Immersive shows are often described as linear (&quot;on
          rails&quot;) or sandbox (free exploration, no fixed order). We usually preferred linear structure
          because it protected story clarity - but we experimented. In <strong>Spirits of Tillinghast</strong>,
          players can rummage through the box and tackle the first puzzles in any order before unlocking the
          rest. <strong>Beware the Woods</strong>, made for Canadian family chain Wacky&apos;s, stayed purely
          linear.
        </p>
        <CaseStudyFigure
          src="/images/narrative-box-beware-the-woods.png"
          alt="Beware the Woods: Wacky's at-home mystery box - phone UI for Woodland Heroes, survival guide, evidence clippings, and food pairing"
        />
      </CaseStudySection>

      <CaseStudySection heading="Object & interface design: A theatrical lens">
        <p>
          We designed the box and its contents like a <strong>theatre set</strong>: emotionally legible, not
          always literal - a living room for a serial drama might be drab, skewed, slightly wrong. We brought that
          sensibility to physical props and to digital artifacts so the feeling of the story carried through
          everything players touched.
        </p>
        <p>
          Audio played a large role. Many experiences used interactive phone elements as puzzles or story
          beats - calling numbers, navigating phone trees, breaking into voicemails.
        </p>
        <CaseStudyFigure
          src="/images/narrative-box-codename-burg3r.png"
          alt="Codename Burg3r promotional image with agent character, ID badge, and phones showing mission portal UI"
        />
      </CaseStudySection>

      <CaseStudySection heading="Testing: Iteration through play">
        <p>
          We had never designed puzzle-forward products before, so testing was the highest priority. We needed
          to know where puzzles were too hard or too easy, where the narrative confused people, and where pacing
          felt off.
        </p>
        <p>
          We started with paper prototypes - print-at-home stand-ins - and iterated until we had a full build. Over
          roughly three months of observation, we cut puzzles that failed, and we learned that puzzles had to
          feel fun <em>and</em> coherent with the story: players lost trust when a solve felt arbitrary. The
          best puzzles reinforced agency and guided the narrative.
        </p>
        <p>
          We revised exposition too. Moments we thought were clear weren&apos;t always landing; players were
          absorbing a lot at once. Sometimes we had to surface story information more directly than we&apos;d
          first assumed.
        </p>
        <CaseStudyFigure
          src="/images/narrative-box-la-times.png"
          alt="Los Angeles Times article on Shine On Collective pivoting from live theatre to play-at-home narrative boxes, with a photo of the founders"
        />
      </CaseStudySection>

      <CaseStudySection heading="Outcome: More than a game">
        <p>
          We sold these as <strong>experiences</strong>, not shelf-filler board games. Our first release
          included a full in-world dinner developed for the story by an award-winning chef - we wanted a reason
          for people to clear the table, sit down, and play together.
        </p>
        <ul>
          <li>1,000+ people have played across 34+ US states.</li>
          <li>Press coverage including a <em>Los Angeles Times</em> feature.</li>
          <li>
            <strong>Welcome Home</strong> was shortlisted for the Interaction Awards in{" "}
            <strong>Engaging</strong> - &quot;capturing attention, creating delight and delivering meaning.&quot;
          </li>
        </ul>
      </CaseStudySection>

      <ContactCta message="Want to talk immersive narrative, physical-digital hybrids, or puzzle craft?" />
    </article>
  );
}

export default NarrativeBoxCaseStudy;

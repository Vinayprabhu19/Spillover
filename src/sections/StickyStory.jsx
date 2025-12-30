import Reveal from "../components/Reveal";
import MediaPlaceholder from "../components/MediaPlaceholder";

export default function StickyStory() {
  return (
    <section className="section split">
      <div className="sticky">
        <MediaPlaceholder label="Sticky 3D Frame Render" />
      </div>

      <div className="textStack">
        <Reveal><p>Borderless illusion.</p></Reveal>
        <Reveal><p>True acrylic depth.</p></Reveal>
        <Reveal><p>Precision extended artwork.</p></Reveal>
        <Reveal><p>Designed for magnetic frames.</p></Reveal>
      </div>
    </section>
  );
}

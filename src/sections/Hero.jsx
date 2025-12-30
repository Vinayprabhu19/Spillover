import Reveal from "../components/Reveal";
import MediaPlaceholder from "../components/MediaPlaceholder";

export default function Hero() {
  return (
    <section className="section hero">
      <Reveal>
        <MediaPlaceholder label="Hero 3D Rotating Frame Video" height={420} />
      </Reveal>

      <Reveal>
        <h1>Beyond the Card. Into the Art.</h1>
      </Reveal>

      <Reveal>
        <p>Extended artwork designed for premium collectors.</p>
      </Reveal>

      <Reveal>
        <a href="https://yourstore.com" className="btn">
          View Collection →
        </a>
      </Reveal>
    </section>
  );
}

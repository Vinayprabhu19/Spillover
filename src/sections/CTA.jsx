import Reveal from "../components/Reveal";

export default function CTA() {
  return (
    <section className="section hero">
      <Reveal>
        <h2>Turn Your Card Into a Centerpiece</h2>
      </Reveal>

      <Reveal>
        <a href="https://yourstore.com" className="btn">
          Explore Extended Art →
        </a>
      </Reveal>
    </section>
  );
}

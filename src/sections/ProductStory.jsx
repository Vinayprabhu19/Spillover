import { useEffect, useRef } from "react";
import Reveal from "../components/Reveal";
import MediaPlaceholder from "../components/MediaPlaceholder";
import Header from "../components/Header";

export default function ProductStory() {
  const trackRef = useRef(null);

    useEffect(() => {
      const carousel = trackRef.current;
      if (!carousel) return;

      let index = 0;

      const start = () => {
        const slideWidth = carousel.clientWidth;
        const totalSlides = carousel.scrollWidth / slideWidth;

        if (totalSlides <= 1) return;

        const interval = setInterval(() => {
          index = (index + 1) % totalSlides;

          carousel.scrollTo({
            left: index * slideWidth,
            behavior: "smooth",
          });
        }, 3000);

        return interval;
      };

      // ⏳ Wait for images to load
      const images = carousel.querySelectorAll("img");
      let loaded = 0;

      images.forEach(img => {
        if (img.complete) {
          loaded++;
        } else {
          img.onload = () => {
            loaded++;
            if (loaded === images.length) {
              intervalId = start();
            }
          };
        }
      });

      let intervalId;
      if (loaded === images.length) {
        intervalId = start();
      }

      return () => intervalId && clearInterval(intervalId);
    }, []);


  return (
    <>
      {
        <Header/>
        /* SCENE 1 — FULL SLAB */}
      <section className="story scene">
        <div className="stickyVisual">
          <div className="carousel frame" ref={trackRef}>
            <div className="carousel-track">
              <img src="/imgs/ExtendedArt/Meowth Chinese.png" alt="Cubone Extended Art" />
              <img src="/imgs/ExtendedArt/Bulba Promo.png" alt="Bulbasaur Extended Art" />
              <img src="/imgs/ExtendedArt/Charmander.png" alt="Charmander Extended Art" />
              <img src="/imgs/ExtendedArt/Charmeleon.png" alt="Charmeleon Extended Art" />
              <img src="/imgs/ExtendedArt/Charizard.png" alt="Charizard Extended Art" />
              <img src="/imgs/ExtendedArt/Gloom.png" alt="Gloom Extended Art" />
              <img src="/imgs/ExtendedArt/MewSPC.png" alt="Mew SPC Extended Art" />
              <img src="/imgs/ExtendedArt/Dragonair.png" alt="Dragonair Extended Art" />
              <img src="/imgs/ExtendedArt/Machoke.png" alt="Machoke Extended Art" />
            </div>
          </div>

          <h1 className="site-title st-mobile" style={{ marginTop: 50 }}>
            Borderless<br />
            <span style={{ fontSize: 20 }}>By Magikart</span>
          </h1>
        </div>

        <Reveal>
        <h1 className="site-title st-desktop"><span>Borderless<br></br><span style={{fontSize:30}}>By Magikart</span></span></h1>
        <div className="maindesc">
          <h2>Beyond the border. Beyond the binder.</h2>
          <p>
            Pokémon cards are timeless collectibles, and the finest ones deserve to be displayed with intention. Extended art frames reimagine Pokémon cards as collectible artprotected, elevated, and made to be displayed.
            <br></br><br></br>From rare pulls to personal favorites, extended art frames transform individual Pokémon cards into gallery-worthy works—where craftsmanship, clarity, and design come together to preserve what matters most.
          </p>
        </div>
        </Reveal>
      </section>

      {/* SCENE 2 — EXPLODED VIEW */}
      <section className="story scene">
        <div className="stickyVisual">
          <img
        src="/imgs/frame.png"
        alt="Full acrylic slab"
        style={{ width: "100%", maxWidth: "420px" }}
        />
        </div>          

      <Reveal>
      <h3>Acrylic Frame Highlights</h3>
      <ul className="stack">
        <li><span style={{fontWeight:"bold"}}>Borderless design</span> — no visible frame, creating a floating, gallery-style display</li>
        <li><span style={{fontWeight:"bold"}}>Extended art ready</span>  — artwork flows seamlessly beyond the card edges</li>
        <li><span style={{fontWeight:"bold"}}>Optical-clear acrylic</span>  — crystal clarity with a premium, polished finish</li>
        <li><span style={{fontWeight:"bold"}}>UV protection</span>  — helps reduce color fading from prolonged light exposure</li>
        <li><span style={{fontWeight:"bold"}}>Precision magnetic closure</span>  — strong, calibrated magnets for a secure hold without card stress</li>
        <li><span style={{fontWeight:"bold"}}>4 × 6 inch size</span>  — ideal proportions for immersive extended art compositions</li>
        <li><span style={{fontWeight:"bold"}}>Two-piece construction</span>  — easy to open, align, and display</li>
      </ul>
    </Reveal>

      </section>

      {/* SCENE 3 — EXTENDED ART */}
      <section className="story scene">
        <div className="stickyVisual">
      <img
        src="/imgs/Frame back.png"
        alt="Full acrylic slab"
        style={{ width: "100%", maxWidth: "420px" }}
        />
    </div>
        <Reveal>
        <div class="extended-art">
          <h3>Extended Art Highlights</h3>
          <ul class="stack">
            <li>High-quality luster print produced on premium paper for rich colors and controlled sheen</li>
            <li>Seamless artwork flow designed to extend naturally from the card’s original illustration</li>
            <li>Color-matched printing carefully tuned to complement the card without overpowering it</li>
            <li>High-resolution output with crisp detail and smooth gradients</li>
            <li>Fade-resistant inks selected to maintain vibrancy over time</li>
            <li>Border-free composition that enhances the illusion of continuity</li>
            <li>Purpose-built sizing for a perfect fit inside a 4 × 6 inch display</li>
          </ul>
        </div>
        </Reveal>
      </section>

      {/* SCENE 4 — FINAL PURCHASE (PINNED) */}
    <section className="story scene final-scene">
    
 
    <div className="finalContent">
        <h2>The Complete Display Experience</h2>
        <a href="/gallery" className="btn ghost">
          See Gallery →
        </a>
        <p>
        A collector-grade presentation that turns your card into a centerpiece.
        </p>
        <a href="https://magikart.in" className="btn" target="_blank">
        View & Purchase →
        </a>
    </div>
    </section>
    </>
  );
}

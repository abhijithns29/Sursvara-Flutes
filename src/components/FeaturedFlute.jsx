import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedFlute() {
  const containerRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    
    gsap.to(imgRef.current, {
      rotate: 15,
      y: -20,
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  }, []);

  return (
    <section id="craft" className="section flute-showcase" ref={containerRef}>
      <div className="section-inner flute-showcase-inner">
        <div className="flute-content-side">
          <span className="section-label">THE CRAFTSMANSHIP</span>
          <h2 className="section-title">THE <span className="gold-text">SACRED</span> BAMBOO <br /> COLLECTION</h2>
          <p className="section-body">
            Every piece of bamboo is hand-selected from the high-altitude forests of the Himalayas. 
            Seasoned for three generations, each flute is then precisely carved and heat-tempered to ensure 
            perfect resonance.
          </p>
          
          <div className="story-counter-row">
            <div className="story-counter">
              <span className="counter-value">440<span className="counter-suffix">Hz</span></span>
              <span className="counter-label">Perfect Tuning</span>
            </div>
            <div className="story-counter">
              <span className="counter-value">32<span className="counter-suffix">+</span></span>
              <span className="counter-label">Expert Carvers</span>
            </div>
          </div>
        </div>

        <div className="flute-3d-wrapper">
          <div className="flute-glow-ring"></div>
          <div className="flute-orbit flute-orbit-1">
            <div className="orbit-dot"></div>
          </div>
          <div className="flute-orbit flute-orbit-2">
            <div className="orbit-dot"></div>
          </div>
          <div className="flute-rotating">
            <img 
              ref={imgRef}
              src="/flute_single.png" 
              className="flute-img-animated" 
              alt="Floating Flute"
              style={{ transform: 'rotate(-15deg)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

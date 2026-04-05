import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import FeaturedFlute from './components/FeaturedFlute';
import ProductGrid from './components/ProductGrid';
import Story from './components/Story';
import Cursor from './components/Cursor';

// Custom Footer Component (Can be moved to its own file later)
function Footer() {
  return (
    <footer className="footer section">
      <div className="section-inner">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <h3 className="footer-brand-name">𝄞 Sursvara</h3>
            <p className="footer-brand-desc">
              Every flute is a sacred bridge between the earth and the heavens. 
              Handcrafted in small batches for the most discerning musicians.
            </p>
            <div className="footer-social">
              {['fb', 'tw', 'ig', 'yt'].map(soc => (
                <a key={soc} href="#" className="footer-social-btn" data-hover>{soc}</a>
              ))}
            </div>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links">
              <li><a href="#collection">Collection</a></li>
              <li><a href="#craft">The Craft</a></li>
              <li><a href="#story">Our Story</a></li>
              <li><a href="#explore">Artist Program</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-col-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Returns & Care</a></li>
              <li><a href="#">Wholesale</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="footer-col footer-newsletter">
            <h4 className="footer-col-title">Join the Circle</h4>
            <p className="footer-brand-desc" style={{ fontSize: '0.8rem' }}>
              Subscribe to get exclusive access to our most rare releases.
            </p>
            <form onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="email@address.com" aria-label="Newsletter email" />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', width: 'auto' }}>
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <span className="footer-copy">© 2026 SURSVARA SACRED INSTRUMENTS. ALL RIGHTS RESERVED.</span>
          <ul className="footer-bottom-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Use</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    // ─── HIGH PERFORMANCE SMOOTH SCROLL (LENIS + GSAP SYNC) ──────────
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      lerp: 0.1, // Stability
    });

    // Use GSAP Ticker as the master clock for perfect sync
    function update(time) {
      lenis.raf(time * 1000);
    }
    gsap.ticker.add(update);
    
    // Sync GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update);
    gsap.registerPlugin(ScrollTrigger);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app-main">
      <div className="noise-overlay"></div>
      <Cursor />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* 'GIF' Style Ambient Section - Using low-latency CSS animation */}
        <section className="ambient-bamboo-section">
          <div className="ambient-overlay"></div>
          <div className="ambient-text">
            <span>PURE SPIRIT</span>
            <h2>NATURAL RESONANCE</h2>
          </div>
        </section>

        <Marquee />
        <FeaturedFlute />
        <ProductGrid />
        <Story />
        
        <section className="cta-section section">
          <div className="section-inner cta-inner">
            <h2 className="cta-title">HEAR THE <em> UNHEARD </em> <br /> RESONANCE </h2>
            <p className="cta-subtitle">Each masterpiece begins with the breath. Find yours.</p>
            <a href="#collection" className="btn btn-primary">Shop The Collection</a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

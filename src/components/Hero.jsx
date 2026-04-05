import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-flute-container">
        <img 
          src="/flute_single.png" 
          alt="Sacred Flute" 
          className="hero-flute-img"
        />
      </div>
      
      <div className="hero-content">
        <motion.div 
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Masterpiece Instruments
        </motion.div>
        
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          BREATHE <span className="gold-text">LIFE</span> <br />
          <span className="outline-text">INTO</span> MUSIC
        </motion.h1>
        
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Hand-carved bamboo flutes, tuned to the sacred frequencies of nature. <br />
          Crafted for the virtuoso, the seeker, and the soul.
        </motion.p>
        
        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <a href="#collection" className="btn btn-primary">Explore Collection</a>
          <a href="#story" className="btn btn-ghost">Our Craft</a>
        </motion.div>

        <motion.div 
          className="wave-divider"
          style={{ marginTop: '4rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          {[...Array(13)].map((_, i) => (
            <div key={i} className="wave-bar"></div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

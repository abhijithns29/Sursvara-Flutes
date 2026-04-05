import { motion } from 'framer-motion';

export default function Story() {
  return (
    <section id="story" className="section story-section">
      <div className="section-inner story-inner">
        <div className="story-img-container">
          <motion.img 
            src="/flute_detail.png" 
            className="story-img-main" 
            alt="Hand-selected bamboo"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          />
          <motion.img 
            src="/flutes_collection.png" 
            className="story-img-accent" 
            alt="Intricate patterns"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>

        <div className="story-content">
          <span className="section-label">OUR JOURNEY</span>
          <h2 className="section-title">A LEGACY <br /> OF <span className="gold-text"> RESONANCE </span></h2>
          <p className="section-body">
            Founded in a small village hidden in the mist, Sursvara has been 
            passing down the art of flute-making for over four decades. 
            We believe that every flute has a soul, and every note is a heartbeat.
          </p>
          
          <div className="story-counter-row">
            <div className="story-counter">
              <span className="counter-value">1982</span>
              <span className="counter-label">Est. Year</span>
            </div>
            <div className="story-counter">
              <span className="counter-value">15k<span className="counter-suffix">+</span></span>
              <span className="counter-label">Players Worldwide</span>
            </div>
          </div>

          <motion.div 
            style={{ marginTop: '3rem' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <a href="#" className="btn btn-primary">Our Full Story</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

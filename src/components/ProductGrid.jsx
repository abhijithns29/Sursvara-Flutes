import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const products = [
  {
    id: 1,
    name: "Golden Bamboo Bansuri",
    type: "Classic Flute",
    price: "$299",
    image: "/flute_hero.png",
    description: "Deep, soothing bass tones, crafted from premium mahogany bamboo."
  },
  {
    id: 2,
    name: "Sacred Ebony Concert",
    type: "Professional Flute",
    price: "$450",
    image: "/flutes_collection.png",
    description: "Crisp, brilliant highs for professional concert performances."
  },
  {
    id: 3,
    name: "Himalayan Forest Alto",
    type: "Intermediate Flute",
    price: "$180",
    image: "/flute_detail.png",
    description: "Versatile, easy-to-play alto flute for students and virtuosos alike."
  }
];

export default function ProductGrid() {
  return (
    <section id="collection" className="section products-section">
      <div className="section-inner">
        <div className="products-header">
          <span className="section-label">CURATED COLLECTION</span>
          <h2 className="section-title">THE <span className="gold-text">SACRED</span> ELEMENTS</h2>
        </div>
        
        <div className="products-grid">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id} 
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <div className="product-card-badge">NEW</div>
              <div className="product-img-container">
                <img src={product.image} className="product-img" alt={product.name} />
              </div>
              <div className="product-body">
                <span className="product-type">{product.type}</span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <div className="product-footer">
                  <div className="product-price">
                    <span className="product-price-label">Price</span>
                    <span className="product-price-value">{product.price}</span>
                  </div>
                  <button className="product-add-btn" aria-label="Add to cart">
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

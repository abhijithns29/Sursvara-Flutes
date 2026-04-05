export default function Marquee() {
  const items = [
    "Premium Craftsmanship",
    "Hand-selected Bamboo",
    "Sacred Frequencies",
    "Masterpiece Design",
    "Global Shipping",
    "Artisan Tuning"
  ];

  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{ display: 'contents' }}>
            {items.map((item, idx) => (
              <div key={idx} className="marquee-item">
                {item}
                <div className="marquee-dot"></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';

const Gallery = ({ lang }) => {
  const isAr = lang === 'ar';
  const images = [
    "https://images.unsplash.com/photo-1599643478514-4a4e0f69a509?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=600"
  ];

  return (
    <section style={{ padding: '6rem 2rem', background: 'var(--color-cream)' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-navy)' }}>{isAr ? 'معرض الصور' : 'Our Gallery'}</h2>
          <div style={{ width: '60px', height: '2px', backgroundColor: 'var(--color-gold)', margin: '0 auto' }}></div>
          <p style={{ marginTop: '1rem', color: 'var(--color-navy)', opacity: 0.8 }}>{isAr ? 'لحظات من النور، ملتقطة بالذهب.' : 'Moments of light, captured in gold.'}</p>
        </div>

        <div className="gallery-grid">
          {images.map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: index * 0.1 }}
              style={{
                borderRadius: '8px',
                overflow: 'hidden',
                gridRow: index === 0 || index === 3 ? 'span 2' : 'span 1',
              }}
            >
              <img 
                src={src} 
                alt={isAr ? `صورة المعرض ${index + 1}` : `Gallery Image ${index + 1}`} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

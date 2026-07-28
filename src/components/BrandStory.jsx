import { motion } from 'framer-motion';

const BrandStory = ({ lang }) => {
  const isAr = lang === 'ar';
  return (
    <section style={{ padding: '8rem 2rem', background: 'white' }}>
      <div className="section-container" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '4rem',
        alignItems: 'center'
      }}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <motion.div 
            style={{ 
              aspectRatio: '3/4', 
              background: 'var(--color-cream)',
              borderRadius: '8px',
              overflow: 'hidden',
              position: 'relative'
            }}
            initial={{ y: 20 }}
            whileInView={{ y: -20 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          >
            {/* Placeholder for a lifestyle or heritage image (e.g. tatreez or olive branches) */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.4))', zIndex: 1 }}></div>
            <motion.img 
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1000&auto=format&fit=crop" 
              alt="Heritage Jewelry" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              initial={{ scale: 1.1 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', color: 'white', zIndex: 2 }}>
              <p style={{ fontFamily: 'var(--font-logo)', fontSize: '2rem', fontStyle: 'italic', opacity: 0.9 }}>
                {isAr ? 'متجذرة في النور.' : 'Rooted in light.'}
              </p>
            </div>
          </motion.div>
          <motion.div 
            style={{ 
              position: 'absolute', 
              top: '-75px', 
              right: '-75px', 
              width: '150px', 
              height: '150px', 
              zIndex: -1
            }}
            initial={{ rotate: -15 }}
            whileInView={{ rotate: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
              <g stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round">
                <line x1="50" y1="10" x2="50" y2="25" />
                <line x1="50" y1="75" x2="50" y2="90" />
                <line x1="10" y1="50" x2="25" y2="50" />
                <line x1="75" y1="50" x2="90" y2="50" />
                <line x1="21" y1="21" x2="32" y2="32" />
                <line x1="68" y1="68" x2="79" y2="79" />
                <line x1="21" y1="79" x2="32" y2="68" />
                <line x1="68" y1="32" x2="79" y2="21" />
                <circle cx="50" cy="50" r="15" strokeDasharray="4 4" />
              </g>
            </svg>
          </motion.div>
        </motion.div>

        <motion.div
          className="brand-story-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--color-navy)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {isAr ? 'قصة' : 'The Story of'} <img src="/assets/logo_png.png" alt="Shams" style={{ height: '100px', mixBlendMode: 'multiply' }} />
          </h2>
          <div style={{ width: '60px', height: '3px', background: 'var(--color-gold)', marginBottom: '2rem' }}></div>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--color-black)', opacity: 0.8, marginBottom: '1.5rem' }}>
            {isAr 
              ? '"شمس" بالعربية تعني الشمس. تُجسّد الدفء والحياة والحضور المُضيء الذي يأبى الاختفاء. تُصنع مجوهراتنا بهذه الروح تماماً.' 
              : 'In Arabic, Shams means "Sun". It represents warmth, life, and an illuminating presence that refuses to be ignored. Our jewelry is crafted with this very spirit in mind.'}
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--color-black)', opacity: 0.8, marginBottom: '2.5rem' }}>
            {isAr 
              ? 'مستوحاةً من نسيج التراث الفلسطيني الثري — هندسة التطريز المتشابكة، صمود شجرة الزيتون، وأضواء الغروب الذهبية على شواطئ بلاد الشام — كل قطعة صُمِّمت لتكون أكثر من مجرد إكسسوار. إنها قصة هوية وأناقة يمكن ارتداؤها.' 
              : 'Drawing inspiration from the rich textures of Palestinian heritage—the intricate geometry of tatreez, the resilience of the olive tree, and the golden hues of the Levantine sunset—each piece is designed to be more than an accessory. It is a wearable story of identity and elegance.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandStory;

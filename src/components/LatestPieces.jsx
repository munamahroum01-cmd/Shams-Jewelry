import { motion } from 'framer-motion';

const latestItems = [
  {
    id: 'latest-1',
    name: 'Najma Drop Earrings',
    nameAr: 'أقراط نجمة المتدلية',
    subtitle: 'New Arrival',
    subtitleAr: 'وصل حديثاً',
    price: 720,
    image: '/assets/product-3.png',
    category: 'Earrings',
    categoryAr: 'أقراط',
    tag: 'New',
    tagAr: 'جديد',
    feature: true,
  },
  {
    id: 'latest-2',
    name: 'Crescent Cuff',
    nameAr: 'سوار الهلال',
    subtitle: 'Limited Edition',
    subtitleAr: 'إصدار محدود',
    price: 1450,
    image: '/assets/product-4.png',
    category: 'Bracelets',
    categoryAr: 'أساور',
    tag: 'Limited',
    tagAr: 'محدود',
    feature: false,
  },
  {
    id: 'latest-3',
    name: 'Shams Signet Ring',
    nameAr: 'خاتم شمس المميز',
    subtitle: 'Bestseller',
    subtitleAr: 'الأكثر مبيعاً',
    price: 890,
    image: '/assets/shams_ring.png',
    category: 'Rings',
    categoryAr: 'خواتم',
    tag: 'Bestseller',
    tagAr: 'الأكثر مبيعاً',
    feature: false,
  },
];

const LatestPieces = ({ onProductClick, lang }) => {
  const t = {
    sectionLabel: lang === 'ar' ? 'أحدث القطع' : 'Latest Pieces',
    title: lang === 'ar' ? 'وصل حديثاً' : 'Just Arrived',
    subtitle:
      lang === 'ar'
        ? 'أحدث إبداعاتنا — قطع تتشكّل الآن في ورشة مجوهراتنا.'
        : 'Our newest creations — pieces taking shape right now in our atelier.',
    discover: lang === 'ar' ? 'اكتشف القطعة' : 'Discover Piece',
  };

  return (
    <section
      id="latest"
      style={{
        padding: 'clamp(4rem, 8vw, 8rem) 0',
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F7F3F4 100%)',
        borderTop: '1px solid rgba(123, 45, 62, 0.08)',
      }}
    >
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <span className="section-label">{t.sectionLabel}</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              color: 'var(--color-navy)',
              fontWeight: 400,
              letterSpacing: '0.05em',
              marginBottom: '1rem',
            }}
          >
            {t.title}
          </h2>
          <div className="section-divider" />
          <p
            style={{
              color: 'var(--color-black)',
              opacity: 0.6,
              maxWidth: '520px',
              margin: '1.25rem auto 0',
              fontSize: '0.95rem',
              lineHeight: 1.8,
              fontFamily: 'var(--font-main)',
            }}
          >
            {t.subtitle}
          </p>
        </motion.div>

        {/* Featured + Side Grid */}
        <div className="latest-grid">
          {latestItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={item.feature ? 'latest-feature' : ''}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              onClick={() => onProductClick({
                ...item,
                name: lang === 'ar' ? item.nameAr : item.name,
                category: lang === 'ar' ? item.categoryAr : item.category
              })}
              style={{
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '2px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.07)',
                aspectRatio: item.feature ? '3/4' : '4/3',
              }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={lang === 'ar' ? item.nameAr : item.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.8s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />

              {/* Gradient Overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(26,36,47,0.8) 0%, rgba(26,36,47,0.1) 50%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Tag Badge */}
              {item.tag && (
                <span
                  style={{
                    position: 'absolute',
                    top: '1.25rem',
                    left: '1.25rem',
                    background: 'var(--color-burgundy)',
                    color: 'white',
                    fontSize: '0.6rem',
                    fontFamily: 'var(--font-main)',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '1px',
                  }}
                >
                  {lang === 'ar' && item.tagAr ? item.tagAr : item.tag}
                </span>
              )}

              {/* Content */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: item.feature ? '2rem' : '1.25rem',
                  color: 'white',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-main)',
                    fontSize: '0.65rem',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    opacity: 0.75,
                    marginBottom: '0.4rem',
                    color: 'var(--color-gold)',
                  }}
                >
                  {lang === 'ar' ? item.subtitleAr : item.subtitle}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: item.feature ? 'clamp(1.4rem, 3vw, 2rem)' : '1.2rem',
                    fontWeight: 400,
                    marginBottom: '0.5rem',
                    lineHeight: 1.2,
                  }}
                >
                  {lang === 'ar' ? item.nameAr : item.name}
                </h3>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.9rem', color: 'var(--color-gold)', fontFamily: 'var(--font-main)', fontWeight: 500 }}>
                    {item.price} ₪
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-main)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      opacity: 0.85,
                      borderBottom: '1px solid rgba(255,255,255,0.5)',
                      paddingBottom: '2px',
                    }}
                  >
                    {t.discover}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestPieces;

import { motion } from 'framer-motion';

const products = [
  { id: 1, name: 'Sunray Pendant', nameAr: 'قلادة أشعة الشمس', price: 950, image: '/assets/product-1.png', category: 'Necklaces', categoryAr: 'قلائد' },
  { id: 2, name: 'Desert Bloom Ring', nameAr: 'خاتم زهرة الصحراء', price: 680, image: '/assets/product-2.png', category: 'Rings', categoryAr: 'خواتم' },
  { id: 3, name: 'Light of Zion Earrings', nameAr: 'أقراط نور صهيون', price: 790, image: '/assets/product-3.png', category: 'Earrings', categoryAr: 'أقراط' },
  { id: 4, name: 'Heritage Gold Bracelet', nameAr: 'سوار الذهب التراثي', price: 1200, image: '/assets/product-4.png', category: 'Bracelets', categoryAr: 'أساور' },
  { id: 5, name: 'Shams Signature Ring', nameAr: 'خاتم شمس المميز', price: 850, image: '/assets/shams_ring.png', category: 'Rings', categoryAr: 'خواتم' },
];

const ProductCard = ({ product, index, onProductClick, lang }) => {
  const name = lang === 'ar' ? product.nameAr : product.name;
  const category = lang === 'ar' ? product.categoryAr : product.category;
  const discoverLabel = lang === 'ar' ? 'اكتشف القطعة' : 'Discover Piece';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="product-card"
      onClick={() => onProductClick({ ...product, name, category })}
    >
      <div className="product-image-container">
        {index === 0 && (
          <span className="product-badge">{lang === 'ar' ? 'مميز' : 'Featured'}</span>
        )}
        <img
          src={product.image}
          alt={name}
          className="product-image"
          loading="lazy"
        />
      </div>

      <span style={{
        fontFamily: 'var(--font-main)',
        fontSize: '0.62rem',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--color-burgundy)',
        opacity: 0.7,
        marginBottom: '0.4rem',
      }}>
        {category}
      </span>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
        marginBottom: '0.4rem',
        color: 'var(--color-navy)',
        fontWeight: 400,
        lineHeight: 1.3,
      }}>
        {name}
      </h3>

      <span style={{
        fontFamily: 'var(--font-main)',
        color: 'var(--color-burgundy)',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        fontSize: '0.68rem',
        borderBottom: '1px solid var(--color-burgundy)',
        paddingBottom: '3px',
        marginTop: '0.75rem',
        fontWeight: 600,
        opacity: 0.75,
        transition: 'opacity 0.3s',
      }}>
        {discoverLabel}
      </span>
    </motion.div>
  );
};

const ProductGrid = ({ onProductClick, lang }) => {
  const titleText = lang === 'ar' ? 'المجموعات المختارة' : 'Curated Collections';
  const subtitleText = lang === 'ar'
    ? 'كلّ قطعة تحكي قصة.'
    : 'Each piece tells a story.';

  return (
    <section style={{ padding: 'clamp(5rem, 10vw, 8rem) 0' }}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
        >
          <span className="section-label">{lang === 'ar' ? 'المجموعات' : 'Collections'}</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            marginBottom: '1rem',
            color: 'var(--color-navy)',
            fontWeight: 400,
            letterSpacing: '0.05em',
          }}>
            {titleText}
          </h2>
          <div className="section-divider" />
          <p style={{
            fontFamily: 'var(--font-main)',
            color: 'var(--color-black)',
            opacity: 0.55,
            fontSize: '0.9rem',
            marginTop: '1.25rem',
          }}>
            {subtitleText}
          </p>
        </motion.div>

        <div className="grid-products">
          {products.map((p, index) => (
            <ProductCard
              key={p.id}
              product={p}
              index={index}
              onProductClick={onProductClick}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { ProductGrid };

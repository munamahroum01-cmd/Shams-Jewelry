import { useState } from 'react';
import { motion } from 'framer-motion';

const ProductModal = ({ product, onClose, onAddToCart, t, lang }) => {
  if (!product) return null;

  const [notes, setNotes] = useState('');

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <motion.div
        className="product-modal-content"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        onClick={e => e.stopPropagation()}
      >
        {/* Image Panel */}
        <div style={{ position: 'relative', overflow: 'hidden', minHeight: '320px' }}>
          <img
            src={product.image}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', minHeight: '320px' }}
          />
          {/* Burgundy accent stripe */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(to right, var(--color-burgundy), var(--color-gold))',
          }} />
        </div>

        {/* Info Panel */}
        <div style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--color-navy)',
              opacity: 0.5,
              transition: 'opacity 0.2s',
              display: 'flex',
              padding: '4px',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = 1}
            onMouseLeave={e => e.currentTarget.style.opacity = 0.5}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Category Label */}
          {product.category && (
            <span style={{
              fontFamily: 'var(--font-main)',
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--color-burgundy)',
              fontWeight: 600,
              marginBottom: '0.75rem',
              display: 'block',
            }}>
              {product.category}
            </span>
          )}

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
            color: 'var(--color-navy)',
            marginBottom: '0.75rem',
            fontWeight: 400,
            lineHeight: 1.2,
          }}>
            {product.name}
          </h2>

          <p style={{
            fontFamily: 'var(--font-main)',
            fontSize: '1.3rem',
            color: 'var(--color-burgundy)',
            marginBottom: '1.75rem',
            fontWeight: 600,
          }}>
            {product.price} ₪
          </p>

          <div style={{ width: '40px', height: '1.5px', background: 'linear-gradient(to right, var(--color-burgundy), var(--color-gold))', marginBottom: '1.75rem' }} />

          <div style={{ marginBottom: '2rem', color: 'var(--color-black)', opacity: 0.75, lineHeight: 1.9, fontSize: '0.92rem', fontFamily: 'var(--font-main)', fontWeight: 300 }}>
            <p>{t?.description || 'Inspired by the rich heritage of Palestinian craftsmanship, this piece brings timeless elegance to any collection. Every detail is meticulously crafted to shine across generations.'}</p>
          </div>

          <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <label htmlFor="special-requests" style={{
              fontFamily: 'var(--font-main)',
              fontSize: '0.8rem',
              color: 'var(--color-navy)',
              marginBottom: '0.5rem',
              fontWeight: 500,
            }}>
              {lang === 'ar' ? 'طلبات خاصة' : 'Special Requests'}
            </label>
            <textarea
              id="special-requests"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={lang === 'ar' ? 'المقاس، النقش، تفاصيل خاصة...' : 'Size, engraving, custom details...'}
              style={{
                width: '100%',
                minHeight: '80px',
                padding: '0.75rem',
                border: '1px solid rgba(123, 45, 62, 0.3)',
                borderRadius: '4px',
                fontFamily: 'var(--font-main)',
                fontSize: '0.9rem',
                resize: 'vertical',
                outline: 'none',
                color: 'var(--color-navy)',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--color-burgundy)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(123, 45, 62, 0.3)'}
            />
          </div>

          <button
            className="btn-primary"
            style={{ width: '100%', padding: '1.1rem', fontSize: '0.78rem', letterSpacing: '0.15em' }}
            onClick={() => {
              onAddToCart({ ...product, notes });
              onClose();
            }}
          >
            {t?.basket || 'Add to My Basket'}
          </button>

          <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
            <a
              href="#contact"
              onClick={onClose}
              style={{
                fontFamily: 'var(--font-main)',
                color: 'var(--color-burgundy)',
                textDecoration: 'none',
                fontSize: '0.8rem',
                fontWeight: 500,
                opacity: 0.8,
                borderBottom: '1px solid rgba(123, 45, 62, 0.3)',
                paddingBottom: '2px',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = 1}
              onMouseLeave={e => e.currentTarget.style.opacity = 0.8}
            >
              {t?.customize || 'Want to craft something bespoke? Speak with our jeweler.'}
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductModal;

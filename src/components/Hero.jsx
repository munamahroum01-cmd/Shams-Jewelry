import { motion } from 'framer-motion';
import { useMemo } from 'react';

const Hero = ({ lang, t, heroLabels }) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 5,
        duration: Math.random() * 3 + 4,
      })),
    []
  );

  const labels = heroLabels || { heritage: 'Heritage', light: 'Light', strength: 'Strength', beauty: 'Beauty' };
  const txt = t || {
    tagline: 'Born from the light of Palestine.',
    sub: 'Shams transforms heritage into timeless jewelry crafted to shine across generations.',
    cta1: 'Explore Collection',
    cta2: 'Our Story',
  };

  return (
    <section className="hero-section">
      {/* Ambient Background */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.12 }}
        transition={{ duration: 3.5, ease: 'easeOut' }}
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1599643478514-4a4e0f69a509?auto=format&fit=crop&q=80&w=2000")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'multiply',
          position: 'absolute',
          inset: 0,
        }}
      />

      {/* Burgundy glow orbs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: '10%', left: '5%',
          width: '350px', height: '350px',
          background: 'radial-gradient(circle, rgba(123,45,62,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '5%',
          width: '450px', height: '450px',
          background: 'radial-gradient(circle, rgba(197,160,89,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />
        {/* Gold particles */}
        {particles.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `floatParticle ${p.duration}s infinite ${p.delay}s linear`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        {/* Logo */}
        <motion.img
          className="shimmer-logo"
          src="/assets/logo_png.png"
          alt="Shams Logo"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: { duration: 1.5, ease: 'easeOut' },
            scale: { duration: 1.5, ease: 'easeOut' },
            y: { repeat: Infinity, duration: 5.5, ease: 'easeInOut' },
          }}
          style={{
            width: '100%',
            maxWidth: 'clamp(220px, 40vw, 420px)',
            marginBottom: 'clamp(2rem, 4vw, 4rem)',
            mixBlendMode: 'multiply',
          }}
        />

        {/* Tagline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 4vw, 2.8rem)',
            letterSpacing: '0.06em',
            marginBottom: '1.25rem',
            color: 'var(--color-navy)',
            fontWeight: 400,
            lineHeight: 1.3,
            padding: '0 1rem',
          }}
        >
          {txt.tagline}
        </motion.h1>

        {/* Burgundy accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: 'easeOut' }}
          style={{
            width: '60px',
            height: '2px',
            background: 'linear-gradient(to right, var(--color-burgundy), var(--color-gold))',
            marginBottom: '1.5rem',
            transformOrigin: 'center',
          }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75 }}
          style={{
            fontFamily: 'var(--font-main)',
            fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
            fontWeight: 300,
            lineHeight: 1.9,
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
            color: '#2A2A2A',
            opacity: 0.8,
            maxWidth: '600px',
            padding: '0 1rem',
          }}
        >
          {txt.sub}
        </motion.p>

        {/* CTAs */}
        <motion.div
          style={{ display: 'flex', gap: 'clamp(1rem, 3vw, 2.5rem)', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', padding: '0 1rem' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          <a href="#collections">
            <button className="btn-primary" style={{ fontSize: '0.78rem', padding: '1rem 2.25rem' }}>
              {txt.cta1}
            </button>
          </a>
          <a href="#" style={{ textDecoration: 'none' }}>
            <button style={{
              fontSize: '0.8rem',
              fontFamily: 'var(--font-main)',
              color: 'var(--color-burgundy)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              letterSpacing: '0.08em',
              padding: 0,
              opacity: 0.85,
            }}>
              {txt.cta2}
            </button>
          </a>
        </motion.div>
      </div>

      {/* Heritage Labels */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'relative',
          marginTop: 'auto',
          paddingBottom: '2.5rem',
          paddingTop: 'clamp(2rem, 5vw, 4rem)',
          display: 'flex',
          gap: 'clamp(1.5rem, 3vw, 3rem)',
          color: 'var(--color-navy)',
          fontSize: '0.72rem',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          fontWeight: 600,
          fontFamily: 'var(--font-main)',
        }}
      >
        {[
          { icon: <path d="M12 2L15 12L22 15L15 18L12 22L9 18L2 15L9 12L12 2Z" />, label: labels.heritage },
          { icon: <><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /></>, label: labels.light },
          { icon: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>, label: labels.strength },
          { icon: <path d="M12 2C12 2 15 8 20 8C20 8 16 12 18 18C18 18 12 15 6 18C6 18 8 12 4 8C4 8 9 8 12 2Z" />, label: labels.beauty },
        ].map((item, i) => (
          <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-burgundy)" strokeWidth="1.5">
              {item.icon}
            </svg>
            {item.label}
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;

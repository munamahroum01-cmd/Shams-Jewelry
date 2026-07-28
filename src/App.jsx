import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero'
import { ProductGrid } from './components/ProductGrid'
import BrandStory from './components/BrandStory'
import Gallery from './components/Gallery'
import ProductModal from './components/ProductModal'
import LatestPieces from './components/LatestPieces'

// ─── Arabic translations dictionary ───────────────────────────────────────────
const translations = {
  en: {
    dir: 'ltr',
    nav: {
      home: 'Home',
      collections: 'Collections',
      latest: 'Latest',
      contact: 'Contact',
    },
    hero: {
      tagline: 'Born from the light of Palestine.',
      sub: 'Shams transforms heritage into timeless jewelry crafted to shine across generations.',
      cta1: 'Explore Collection',
      cta2: 'Our Story',
    },
    bespoke: {
      label: 'Bespoke',
      title: 'Craft Your Story',
      body: 'Every great piece begins with a conversation. Work with our master jewelers to bring a vision uniquely yours to life — from the first sketch to the final polish.',
      cta: 'Begin the Journey',
    },
    sidebar: {
      story: 'Story of Shams',
      exhibitions: 'Exhibitions',
      rings: 'Rings',
      bracelets: 'Bracelets',
      necklaces: 'Necklaces',
      earrings: 'Earrings',
      mensPieces: "Men's Pieces",
      careGuide: 'Care Guide',
      bespoke: 'Craft Your Story',
      collectionsLabel: 'Collections',
      discoverLabel: 'Discover',
    },
    cart: {
      title: 'Your Basket',
      empty: 'Your basket is empty.',
      total: 'Total',
      checkout: 'Proceed to Checkout',
    },
    basket: 'Add to My Basket',
    description: 'Inspired by the rich heritage of Palestinian craftsmanship, this piece brings timeless elegance to any collection. Every detail is meticulously crafted to shine across generations.',
    customize: 'Want to craft something bespoke? Speak with our jeweler.',
    footer: {
      tagline: 'Born from light, rooted in Palestine. We create jewelry that celebrates heritage and empowers the modern spirit.',
      contact: 'Contact',
      inspired: 'Stay Inspired',
      join: 'Join our world',
      joinBtn: 'Join',
      rights: '© 2026 Shams Jewelry. All Rights Reserved.',
    },
    search: 'Search pieces...',
    heritage: 'Heritage',
    light: 'Light',
    strength: 'Strength',
    beauty: 'Beauty',
  },
  ar: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      collections: 'المجموعات',
      latest: 'الجديد',
      contact: 'تواصل معنا',
    },
    hero: {
      tagline: 'وُلدت من نور فلسطين.',
      sub: 'شمس تحوّل الإرث إلى مجوهرات خالدة تتوهّج عبر الأجيال.',
      cta1: 'استكشف المجموعة',
      cta2: 'قصّتنا',
    },
    bespoke: {
      label: 'تصاميم خاصة',
      title: 'اصنع قصّتك',
      body: 'كلّ قطعة استثنائية تبدأ بحديث. تعاون مع صانعي مجوهراتنا لإحياء رؤيتك الفريدة — من الرسم الأوّل حتى اللمسة الأخيرة.',
      cta: 'ابدأ الرحلة',
    },
    sidebar: {
      story: 'قصة شمس',
      exhibitions: 'المعارض',
      rings: 'الخواتم',
      bracelets: 'الأساور',
      necklaces: 'القلائد',
      earrings: 'الأقراط',
      mensPieces: 'قطع الرجال',
      careGuide: 'دليل العناية',
      bespoke: 'اصنع قصّتك',
      collectionsLabel: 'المجموعات',
      discoverLabel: 'اكتشف',
    },
    cart: {
      title: 'سلتك',
      empty: 'سلتك فارغة.',
      total: 'الإجمالي',
      checkout: 'إتمام الطلب',
    },
    basket: 'أضف إلى السلة',
    description: 'مستوحاةً من الإرث الثري للحرفية الفلسطينية، تُضفي هذه القطعة أناقةً خالدة على أي مجموعة. كل تفصيل مُصنوع بعناية فائقة ليتألق عبر الأجيال.',
    customize: 'هل تريد قطعة خاصة بك؟ تحدّث مع مصمّمنا.',
    footer: {
      tagline: 'وُلدت من النور، متجذّرة في فلسطين. نصنع مجوهرات تحتفي بالإرث وتُمكّن الروح الحديثة.',
      contact: 'تواصل معنا',
      inspired: 'ابقَ ملهَماً',
      join: 'انضم إلى عالمنا',
      joinBtn: 'انضم',
      rights: '© 2026 شمس للمجوهرات. جميع الحقوق محفوظة.',
    },
    search: 'ابحث عن قطعة...',
    heritage: 'إرث',
    light: 'نور',
    strength: 'قوة',
    beauty: 'جمال',
  },
};

function App() {
  const [lang, setLang] = useState('en');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const t = translations[lang];

  // Apply RTL/LTR to the document
  useEffect(() => {
    document.documentElement.setAttribute('dir', t.dir);
    document.documentElement.setAttribute('lang', lang);
  }, [lang, t.dir]);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1, notes: product.notes || '' }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Prevent body scroll when overlays are open
  useEffect(() => {
    if (isSidebarOpen || isSearchOpen || isCartOpen || selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isSidebarOpen, isSearchOpen, isCartOpen, selectedProduct]);

  // Close search when clicking outside
  useEffect(() => {
    if (!isSearchOpen) return;
    const handler = (e) => {
      if (!e.target.closest('.search-container')) setIsSearchOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isSearchOpen]);

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* ── Navigation ── */}
      <nav className="site-nav">

        {/* ── Tatreez decorative border (bottom edge) ── */}
        <div className="nav-tatreez" aria-hidden="true">
          <svg
            width="100%" height="12" viewBox="0 0 1200 12"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="tatreez-stitch-nav" x="0" y="0" width="24" height="12" patternUnits="userSpaceOnUse">
                {/* Continuous stepped cross-stitch star & diamond ribbon */}
                <rect x="10" y="0" width="4" height="2" fill="rgba(212,175,55,0.95)"/>
                <rect x="8"  y="2" width="8" height="2" fill="rgba(212,175,55,0.85)"/>
                <rect x="6"  y="4" width="12" height="2" fill="rgba(255,255,255,0.95)"/>
                <rect x="4"  y="6" width="16" height="2" fill="rgba(212,175,55,0.95)"/>
                <rect x="6"  y="8" width="12" height="2" fill="rgba(255,255,255,0.95)"/>
                <rect x="8"  y="10" width="8" height="2" fill="rgba(212,175,55,0.85)"/>
                <rect x="0"  y="5" width="3" height="2" fill="rgba(212,175,55,0.7)"/>
                <rect x="21" y="5" width="3" height="2" fill="rgba(212,175,55,0.7)"/>
              </pattern>
            </defs>
            <rect width="1200" height="12" fill="url(#tatreez-stitch-nav)"/>
          </svg>
        </div>

        {/* ── Left: hamburger + desktop links ── */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.9)', display: 'flex', padding: '4px' }}
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <div className="nav-desktop-links" style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" className="nav-link-light">{t.nav.home}</a>
            <a href="#collections" className="nav-link-light">{t.nav.collections}</a>
            <a href="#latest" className="nav-link-light">{t.nav.latest}</a>
            <a href="#contact" className="nav-link-light">{t.nav.contact}</a>
          </div>
        </div>

        {/* ── Center: Logo (inverted to show on dark bg) ── */}
        <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          <a href="#" style={{ display: 'block' }}>
            <img
              src="/assets/logo_png.png"
              alt="Shams"
              style={{ height: '46px', objectFit: 'contain', display: 'block', filter: 'brightness(0) invert(1)', opacity: 0.95 }}
            />
          </a>
        </div>

        {/* ── Right: language, search, cart ── */}
        <div className="nav-right-actions" style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }}>
          {/* Language Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em' }}>
            <button
              onClick={() => setLang('en')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: lang === 'en' ? 'var(--color-gold)' : 'rgba(255,255,255,0.5)',
                opacity: lang === 'en' ? 1 : 0.4,
                fontWeight: 700,
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
                padding: '2px 4px',
                transition: 'all 0.3s',
              }}
            >EN</button>
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.65rem' }}>|</span>
            <button
              onClick={() => setLang('ar')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: lang === 'ar' ? 'var(--color-gold)' : 'rgba(255,255,255,0.5)',
                opacity: lang === 'ar' ? 1 : 0.5,
                fontWeight: 700,
                fontSize: '0.72rem',
                letterSpacing: '0.1em',
                padding: '2px 4px',
                transition: 'all 0.3s',
              }}
            >AR</button>
          </div>

          {/* Search */}
          <div style={{ position: 'relative' }} className="search-container">
            <button
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.85)', display: 'flex', padding: '4px' }}
              onClick={() => setIsSearchOpen(prev => !prev)}
              aria-label="Search"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </button>
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  className="search-dropdown"
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                >
                  <input
                    type="text"
                    className="search-input"
                    placeholder={t.search}
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cart */}
          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.85)', display: 'flex', position: 'relative', padding: '4px' }}
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totalItems > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                background: 'var(--color-gold)',
                color: 'var(--color-navy)',
                borderRadius: '50%',
                width: '16px',
                height: '16px',
                fontSize: '9px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontFamily: 'var(--font-main)',
              }}>
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* ── Sidebar Menu ── */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              className="sidebar-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
            />
            <motion.div
              className="sidebar-menu"
              initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            >
              {/* Close */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2.5rem' }}>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-navy)', display: 'flex', padding: '4px' }}
                  aria-label="Close menu"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Discover */}
              <span className="sidebar-category-label">{t.sidebar.discoverLabel}</span>
              <a href="#" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.story}</a>
              <a href="#" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.exhibitions}</a>
              <a href="#latest" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{lang === 'ar' ? 'أحدث القطع' : 'Latest Pieces'}</a>

              {/* Collections */}
              <span className="sidebar-category-label">{t.sidebar.collectionsLabel}</span>
              <a href="#collections" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.rings}</a>
              <a href="#collections" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.bracelets}</a>
              <a href="#collections" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.necklaces}</a>
              <a href="#collections" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.earrings}</a>
              <a href="#collections" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.mensPieces}</a>

              {/* More */}
              <span className="sidebar-category-label" style={{ marginTop: '2rem' }}>{lang === 'ar' ? 'المزيد' : 'More'}</span>
              <a href="#" className="sidebar-link" onClick={() => setIsSidebarOpen(false)} style={{ color: 'var(--color-burgundy)' }}>{t.sidebar.bespoke}</a>
              <a href="#" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.sidebar.careGuide}</a>
              <a href="#contact" className="sidebar-link" onClick={() => setIsSidebarOpen(false)}>{t.nav.contact}</a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Cart Drawer ── */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              className="sidebar-overlay"
              style={{ zIndex: 200 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div
              className="cart-drawer"
              style={{ [lang === 'ar' ? 'left' : 'right']: 0, [lang === 'ar' ? 'right' : 'left']: 'auto' }}
              initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            >
              <div className="cart-header">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--color-navy)', fontWeight: 400 }}>
                  {t.cart.title}
                </h3>
                <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-navy)', display: 'flex', padding: '4px' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div className="cart-items">
                {cartItems.length === 0 ? (
                  <p style={{ color: 'var(--color-navy)', opacity: 0.5, textAlign: 'center', marginTop: '3rem', fontSize: '0.9rem', fontFamily: 'var(--font-main)' }}>
                    {t.cart.empty}
                  </p>
                ) : (
                  cartItems.map(item => (
                    <div key={item.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <img src={item.image} alt={item.name} style={{ width: '72px', height: '88px', objectFit: 'cover', borderRadius: '2px', flexShrink: 0 }} />
                      <div style={{ flexGrow: 1, minWidth: 0 }}>
                        <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', color: 'var(--color-navy)', fontWeight: 400, marginBottom: '0.25rem' }}>{item.name}</h4>
                        <p style={{ color: 'var(--color-gold)', fontSize: '0.9rem', fontFamily: 'var(--font-main)' }}>
                          {item.price} ₪
                          <span style={{ opacity: 0.5, fontSize: '0.75rem', color: 'var(--color-navy)', marginInlineStart: '0.5rem' }}>×{item.quantity}</span>
                        </p>
                        {item.notes && (
                          <p style={{ fontSize: '0.75rem', color: 'var(--color-burgundy)', opacity: 0.7, fontStyle: 'italic', marginTop: '0.25rem', fontFamily: 'var(--font-main)', lineHeight: 1.4 }}>
                            "{item.notes}"
                          </p>
                        )}
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-burgundy)', opacity: 0.6, flexShrink: 0, padding: '4px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && (
                <div className="cart-footer">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', fontFamily: 'var(--font-main)', fontSize: '1rem', color: 'var(--color-navy)', fontWeight: 600 }}>
                    <span>{t.cart.total}</span>
                    <span style={{ color: 'var(--color-burgundy)' }}>{cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)} ₪</span>
                  </div>
                  <button className="btn-primary" style={{ width: '100%', padding: '1rem' }}>{t.cart.checkout}</button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Main ── */}
      <main>
        <Hero lang={lang} t={t.hero} heroLabels={{ heritage: t.heritage, light: t.light, strength: t.strength, beauty: t.beauty }} />
        <BrandStory lang={lang} />
        <Gallery lang={lang} />

        {/* Latest Pieces */}
        <LatestPieces onProductClick={setSelectedProduct} lang={lang} />

        {/* Curated Collections */}
        <div id="collections" style={{ background: 'linear-gradient(180deg, #F7F3F4 0%, #FFFFFF 100%)' }}>
          <ProductGrid onProductClick={setSelectedProduct} lang={lang} />
        </div>

        {/* Bespoke Section */}
        <section
          className="bespoke-section"
          style={{ color: 'white', padding: 'clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 4rem)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ maxWidth: '720px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-main)', fontSize: '0.68rem', letterSpacing: '0.35em', textTransform: 'uppercase', marginBottom: '1.25rem', opacity: 0.7, color: 'var(--color-gold)' }}>
              {t.bespoke.label}
            </span>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 400,
              marginBottom: '1.5rem',
              letterSpacing: '0.04em',
              lineHeight: 1.2
            }}>
              {t.bespoke.title}
            </h2>
            <div style={{ width: '40px', height: '1px', background: 'rgba(255,255,255,0.4)', margin: '0 auto 2rem' }} />
            <p style={{ fontSize: 'clamp(0.95rem, 2vw, 1.15rem)', opacity: 0.85, lineHeight: 1.9, marginBottom: '3rem', fontFamily: 'var(--font-main)', fontWeight: 300 }}>
              {t.bespoke.body}
            </p>
            <button
              className="btn-outline"
              style={{ borderColor: 'rgba(255,255,255,0.6)', color: 'white', fontSize: '0.75rem', padding: '1rem 3rem' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.borderColor = 'white'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)'; }}
            >
              {t.bespoke.cta}
            </button>
          </div>
        </section>
      </main>

      {/* ── Product Modal ── */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
            lang={lang}
            t={{ basket: t.basket, customize: t.customize, description: t.description }}
          />
        )}
      </AnimatePresence>

      {/* ── Footer ── */}
      <footer id="contact" className="site-footer">
        {/* ── Tatreez decorative border (top edge) ── */}
        <div className="site-footer-tatreez" aria-hidden="true">
          <svg
            width="100%" height="12" viewBox="0 0 1200 12"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="tatreez-stitch-footer" x="0" y="0" width="24" height="12" patternUnits="userSpaceOnUse">
                <rect x="10" y="0" width="4" height="2" fill="rgba(212,175,55,0.95)"/>
                <rect x="8"  y="2" width="8" height="2" fill="rgba(212,175,55,0.85)"/>
                <rect x="6"  y="4" width="12" height="2" fill="rgba(255,255,255,0.95)"/>
                <rect x="4"  y="6" width="16" height="2" fill="rgba(212,175,55,0.95)"/>
                <rect x="6"  y="8" width="12" height="2" fill="rgba(255,255,255,0.95)"/>
                <rect x="8"  y="10" width="8" height="2" fill="rgba(212,175,55,0.85)"/>
                <rect x="0"  y="5" width="3" height="2" fill="rgba(212,175,55,0.7)"/>
                <rect x="21" y="5" width="3" height="2" fill="rgba(212,175,55,0.7)"/>
              </pattern>
            </defs>
            <rect width="1200" height="12" fill="url(#tatreez-stitch-footer)"/>
          </svg>
        </div>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 'clamp(2.5rem, 5vw, 4rem)',
        }}>
          {/* Brand */}
          <div>
            <img src="/assets/logo_png.png" alt="Shams Logo" style={{ height: '52px', marginBottom: '1.5rem', filter: 'brightness(0) invert(1) opacity(0.85)' }} />
            <p style={{ fontWeight: 300, opacity: 0.7, lineHeight: 1.9, fontSize: '0.9rem' }}>
              {t.footer.tagline}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-main)',
              fontSize: '0.68rem',
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              marginBottom: '1.5rem',
              color: 'var(--color-gold)',
              fontWeight: 600,
            }}>
              {t.footer.contact}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href="mailto:contact@shamsjewelry.com" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.7, fontSize: '0.9rem', transition: 'opacity 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                onMouseLeave={e => e.currentTarget.style.opacity = 0.7}>
                contact@shamsjewelry.com
              </a>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', alignItems: 'center' }}>
                <a
                  href="https://www.instagram.com/shamsjewelry2026?igsh=NjZtMm9mMWIxNHJ2"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'inherit', opacity: 0.7, transition: 'opacity 0.3s', display: 'flex' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = 1}
                  onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-main)',
              fontSize: '0.68rem',
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              marginBottom: '1.5rem',
              color: 'var(--color-gold)',
              fontWeight: 600,
            }}>
              {t.footer.inspired}
            </h4>
            <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid rgba(197,160,89,0.4)', paddingBottom: '0.5rem' }}>
              <input
                type="email"
                placeholder={t.footer.join}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '0.4rem 0',
                  color: 'white',
                  outline: 'none',
                  flexGrow: 1,
                  fontFamily: 'var(--font-main)',
                  fontSize: '0.88rem',
                  opacity: 0.8,
                }}
              />
              <button style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-gold)',
                textTransform: 'uppercase',
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                cursor: 'pointer',
                flexShrink: 0,
              }}>
                {t.footer.joinBtn}
              </button>
            </div>
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          marginTop: 'clamp(3rem, 5vw, 5rem)',
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          opacity: 0.35,
          fontSize: '0.65rem',
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          fontFamily: 'var(--font-main)',
        }}>
          {t.footer.rights}
        </div>
      </footer>
    </div>
  );
}

export default App

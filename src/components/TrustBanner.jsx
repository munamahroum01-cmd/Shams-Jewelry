import { motion } from 'framer-motion';

const TrustBanner = ({ lang }) => {
  const isAr = lang === 'ar';
  return (
    <div style={{
      background: 'var(--color-navy)',
      color: 'var(--color-light-cream)',
      padding: '1.5rem 0',
      borderTop: '1px solid rgba(255,255,255,0.1)',
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div className="section-container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '2rem',
        fontSize: '0.85rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        fontWeight: 500
      }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flex: 1, justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          {isAr ? 'حرفية فلسطينية أصيلة' : 'Authentic Palestinian Craftsmanship'}
        </motion.div>
        
        <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }} className="hidden md:block"></div>
        
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flex: 1, justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          {isAr ? 'شحن آمن إلى العالم' : 'Secure Worldwide Shipping'}
        </motion.div>
        
        <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.2)' }} className="hidden md:block"></div>
        
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flex: 1, justifyContent: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          {isAr ? 'تصميم مستوحى من التراث' : 'Heritage Inspired Design'}
        </motion.div>
      </div>
    </div>
  );
};

export default TrustBanner;

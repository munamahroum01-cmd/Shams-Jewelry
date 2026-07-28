import { motion } from 'framer-motion';

const OrderSuccessModal = ({ onClose, lang }) => {
  const isAr = lang === 'ar';
  return (
    <div className="modal-overlay">
      <motion.div 
        className="modal-content"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        style={{ textAlign: 'center', padding: '4rem 2rem' }}
      >
        <button 
          onClick={onClose}
          style={{ 
            position: 'absolute', 
            top: '1rem', 
            right: '1.5rem', 
            background: 'none', 
            border: 'none', 
            fontSize: '1.5rem', 
            cursor: 'pointer',
            color: 'var(--color-navy)'
          }}
        >
          ×
        </button>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>

        <h2 style={{ color: 'var(--color-navy)', marginBottom: '1rem', fontSize: '2rem' }}>{isAr ? 'شكراً لك.' : 'Thank You.'}</h2>
        <p style={{ color: 'var(--color-black)', opacity: 0.8, fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
          {isAr ? 'تم تأكيد طلبك بنجاح.' : 'Your order has been placed successfully.'}<br/>
          {isAr ? 'نحن نجهّز قطعة تراثك لتتألق.' : 'We are preparing your piece of heritage to shine.'}
        </p>
        
        <button className="btn-primary" onClick={onClose} style={{ padding: '0.8rem 3rem' }}>
          {isAr ? 'العودة إلى المتجر' : 'Return to Store'}
        </button>
      </motion.div>
    </div>
  );
};

export default OrderSuccessModal;

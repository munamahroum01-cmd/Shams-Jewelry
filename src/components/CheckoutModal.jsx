import { useState } from 'react';

const CheckoutModal = ({ cartItems, onClose, onOrderComplete, lang }) => {
  const isAr = lang === 'ar';
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', discount: '' });

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = formData.discount === 'SHAMS10' ? total * 0.1 : 0;
  const finalTotal = total - discountAmount;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    onOrderComplete();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--color-navy)' }}
        >
          ×
        </button>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: 'var(--color-gold)', marginBottom: '0.5rem', fontSize: '1.8rem' }}>{isAr ? 'إتمام الطلب' : 'Check Out'}</h2>
          <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-sage)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            {isAr ? 'معاملة آمنة ومشفّرة' : 'Secure, encrypted transaction'}
          </p>
        </div>
        
        <form onSubmit={handlePlaceOrder}>
          <div className="form-group">
            <label>{isAr ? 'الاسم' : 'Name'}</label>
            <input type="text" required placeholder={isAr ? 'الاسم الكامل' : 'Full Name'} />
          </div>
          <div className="form-group">
            <label>{isAr ? 'رقم الهاتف' : 'Phone Number'}</label>
            <input type="tel" required placeholder="+970 5X XXX XXXX" />
          </div>
          <div className="form-group">
            <label>{isAr ? 'العنوان' : 'Address'}</label>
            <input type="text" required placeholder={isAr ? 'المدينة، الشارع، المبنى' : 'City, Street, Building'} />
          </div>
          
          <div style={{ background: 'var(--color-cream)', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem' }}>
            <h4 style={{ marginBottom: '1rem', color: 'var(--color-navy)' }}>{isAr ? 'ملخص الطلب' : 'Order Summary'}</h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <span>{isAr ? 'المجموع الفرعي:' : 'Subtotal:'}</span>
              <span>{total} ₪</span>
            </div>
            <div className="form-group" style={{ marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.8rem' }}>{isAr ? 'كود الخصم' : 'Discount Code'}</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder={isAr ? 'أدخل الكود' : 'Enter code'} 
                  style={{ padding: '0.5rem' }} 
                  value={formData.discount}
                  onChange={(e) => setFormData({...formData, discount: e.target.value})}
                />
                <button type="button" className="btn-primary" style={{ padding: '0.5rem 1rem' }}>{isAr ? 'تطبيق' : 'Apply'}</button>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.1)', fontWeight: 'bold' }}>
              <span>{isAr ? 'السعر الإجمالي:' : 'Total Price:'}</span>
              <span style={{ color: 'var(--color-gold)' }}>{finalTotal} ₪</span>
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}>
            {isAr ? 'تأكيد الطلب' : 'Place your order'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CheckoutModal;

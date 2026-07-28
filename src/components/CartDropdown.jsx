const CartDropdown = ({ cartItems, onCheckout, onRemoveItem }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="cart-dropdown">
      <h3 style={{ borderBottom: '1px solid var(--color-light-cream)', paddingBottom: '0.5rem', marginBottom: '1rem', color: 'var(--color-navy)' }}>Your Order</h3>
      
      {cartItems.length === 0 ? (
        <p style={{ color: 'var(--color-navy)', opacity: 0.7, fontSize: '0.9rem' }}>Your cart is empty.</p>
      ) : (
        <>
          <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '1rem', paddingRight: '0.5rem' }}>
            {cartItems.map((item, index) => (
              <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                  <div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-navy)', margin: 0 }}>{item.name}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-gold)', margin: 0 }}>{item.quantity} x {item.price} ₪</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{item.price * item.quantity} ₪</span>
                  <button 
                    onClick={() => onRemoveItem(item.name)} 
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#dc3545', display: 'flex', alignItems: 'center' }}
                    title="Remove item"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--color-light-cream)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', marginBottom: '1rem' }}>
            <span>Total:</span>
            <span>{total} ₪</span>
          </div>
          <button 
            className="btn-primary" 
            style={{ width: '100%', padding: '0.6rem' }}
            onClick={onCheckout}
          >
            Check out
          </button>
        </>
      )}
    </div>
  );
};

export default CartDropdown;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getCart, updateCartItem, removeFromCart } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchCart();
  }, [user]);

  const fetchCart = async () => {
    try {
      const { data } = await getCart();
      setCart(data);
    } catch (error) {
      toast.error('Failed to load cart');
    }
    setLoading(false);
  };

  const handleUpdate = async (productId, quantity) => {
    try {
      const { data } = await updateCartItem(productId, quantity);
      setCart(data);
      toast.success('Cart updated!');
    } catch (error) {
      toast.error('Failed to update cart');
    }
  };

  const handleRemove = async (productId) => {
    try {
      const { data } = await removeFromCart(productId);
      setCart(data);
      toast.success('Item removed!');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🛒 My Cart</h1>

      {!cart || cart.items?.length === 0 ? (
        <div style={styles.empty}>
          <p>Your cart is empty!</p>
          <button style={styles.shopBtn} onClick={() => navigate('/')}>
            Shop Now
          </button>
        </div>
      ) : (
        <div style={styles.cartLayout}>
          <div style={styles.itemsList}>
            {cart.items.map((item) => (
              <div key={item._id} style={styles.item}>
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  style={styles.image}
                />
                <div style={styles.itemDetails}>
                  <h3 style={styles.itemName}>{item.product?.name}</h3>
                  <p style={styles.itemPrice}>
                    ₹{item.price?.toLocaleString()}
                  </p>
                  <div style={styles.quantityControls}>
                    <button
                      style={styles.qBtn}
                      onClick={() =>
                        handleUpdate(item.product?._id, item.quantity - 1)
                      }
                    >-</button>
                    <span style={styles.quantity}>{item.quantity}</span>
                    <button
                      style={styles.qBtn}
                      onClick={() =>
                        handleUpdate(item.product?._id, item.quantity + 1)
                      }
                    >+</button>
                  </div>
                </div>
                <div style={styles.itemRight}>
                  <p style={styles.itemTotal}>
                    ₹{(item.price * item.quantity)?.toLocaleString()}
                  </p>
                  <button
                    style={styles.removeBtn}
                    onClick={() => handleRemove(item.product?._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.summary}>
            <h2 style={styles.summaryTitle}>Order Summary</h2>
            <div style={styles.summaryRow}>
              <span>Items ({cart.items.length})</span>
              <span>₹{cart.totalPrice?.toLocaleString()}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Shipping</span>
              <span style={{ color: '#28a745' }}>FREE</span>
            </div>
            <div style={styles.divider} />
            <div style={styles.summaryTotal}>
              <span>Total</span>
              <span>₹{cart.totalPrice?.toLocaleString()}</span>
            </div>
            <button
              style={styles.checkoutBtn}
              onClick={() => navigate('/order')}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '40px 30px', fontFamily: 'Arial, sans-serif' },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '80vh',
    fontSize: '24px'
  },
  title: { fontSize: '32px', color: '#1a1a2e', marginBottom: '30px' },
  empty: { textAlign: 'center', padding: '60px', fontSize: '20px' },
  shopBtn: {
    padding: '12px 30px',
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '20px'
  },
  cartLayout: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap'
  },
  itemsList: { flex: 2, minWidth: '300px' },
  item: {
    display: 'flex',
    gap: '20px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    marginBottom: '15px',
    alignItems: 'center'
  },
  image: {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  itemDetails: { flex: 1 },
  itemName: { fontSize: '16px', fontWeight: 'bold', color: '#1a1a2e' },
  itemPrice: { color: '#888', marginBottom: '10px' },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  qBtn: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    border: '2px solid #1a1a2e',
    backgroundColor: 'white',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  quantity: { fontSize: '16px', fontWeight: 'bold' },
  itemRight: { textAlign: 'right' },
  itemTotal: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: '10px'
  },
  removeBtn: {
    padding: '6px 12px',
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  summary: {
    flex: 1,
    minWidth: '250px',
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    height: 'fit-content'
  },
  summaryTitle: {
    fontSize: '22px',
    color: '#1a1a2e',
    marginBottom: '20px'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
    fontSize: '16px'
  },
  divider: {
    height: '1px',
    backgroundColor: '#eee',
    margin: '15px 0'
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '20px'
  },
  checkoutBtn: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer'
  }
};

export default CartPage;
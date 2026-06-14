import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createOrder } from '../services/api';

const OrderPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await createOrder({
        shippingAddress: address,
        paymentMethod
      });
      toast.success('Order Placed Successfully! 🎉');
      navigate('/myorders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Order Failed');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>📦 Place Order</h1>
        <form onSubmit={handleSubmit}>
          <h3 style={styles.sectionTitle}>Shipping Address</h3>

          <input
            style={styles.input}
            type="text"
            name="street"
            placeholder="Street Address"
            value={address.street}
            onChange={handleChange}
            required
          />
          <div style={styles.row}>
            <input
              style={styles.input}
              type="text"
              name="city"
              placeholder="City"
              value={address.city}
              onChange={handleChange}
              required
            />
            <input
              style={styles.input}
              type="text"
              name="state"
              placeholder="State"
              value={address.state}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.row}>
            <input
              style={styles.input}
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={address.pincode}
              onChange={handleChange}
              required
            />
            <input
              style={styles.input}
              type="text"
              name="country"
              placeholder="Country"
              value={address.country}
              onChange={handleChange}
              required
            />
          </div>

          <h3 style={styles.sectionTitle}>Payment Method</h3>
          <div style={styles.paymentOptions}>
            <label style={styles.paymentOption}>
              <input
                type="radio"
                value="COD"
                checked={paymentMethod === 'COD'}
                onChange={() => setPaymentMethod('COD')}
              />
              <span>💵 Cash on Delivery</span>
            </label>
            <label style={styles.paymentOption}>
              <input
                type="radio"
                value="Online"
                checked={paymentMethod === 'Online'}
                onChange={() => setPaymentMethod('Online')}
              />
              <span>💳 Online Payment</span>
            </label>
          </div>

          <button
            style={styles.btn}
            type="submit"
            disabled={loading}
          >
            {loading ? 'Placing Order...' : '🎉 Place Order'}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 30px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f5f5f5',
    minHeight: '90vh'
  },
  card: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '10px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    margin: '0 auto'
  },
  title: {
    fontSize: '28px',
    color: '#1a1a2e',
    marginBottom: '30px'
  },
  sectionTitle: {
    fontSize: '18px',
    color: '#1a1a2e',
    marginBottom: '15px',
    marginTop: '25px'
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    borderRadius: '5px',
    border: '1px solid #ddd',
    fontSize: '16px',
    boxSizing: 'border-box'
  },
  row: {
    display: 'flex',
    gap: '15px'
  },
  paymentOptions: {
    display: 'flex',
    gap: '20px',
    marginBottom: '25px'
  },
  paymentOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    padding: '12px 20px',
    border: '2px solid #ddd',
    borderRadius: '8px'
  },
  btn: {
    width: '100%',
    padding: '14px',
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    cursor: 'pointer'
  }
};

export default OrderPage;
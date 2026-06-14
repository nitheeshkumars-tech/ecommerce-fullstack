import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getMyOrders } from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const { data } = await getMyOrders();
      setOrders(data);
    } catch (error) {
      toast.error('Failed to load orders');
    }
    setLoading(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing': return '#f39c12';
      case 'Shipped': return '#3498db';
      case 'Delivered': return '#28a745';
      case 'Cancelled': return '#e74c3c';
      default: return '#888';
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📦 My Orders</h1>
      {orders.length === 0 ? (
        <div style={styles.empty}>
          <p>No orders yet!</p>
          <button style={styles.shopBtn} onClick={() => navigate('/')}>
            Shop Now
          </button>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div>
                <p style={styles.orderId}>
                  Order ID: #{order._id.slice(-8).toUpperCase()}
                </p>
                <p style={styles.orderDate}>
                  {new Date(order.createdAt).toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div style={styles.badges}>
                <span style={{
                  ...styles.badge,
                  backgroundColor: getStatusColor(order.orderStatus)
                }}>
                  {order.orderStatus}
                </span>
                <span style={{
                  ...styles.badge,
                  backgroundColor: order.paymentStatus === 'Paid'
                    ? '#28a745' : '#f39c12'
                }}>
                  {order.paymentStatus}
                </span>
              </div>
            </div>

            <div style={styles.items}>
              {order.items.map((item) => (
                <div key={item._id} style={styles.item}>
                  <span style={styles.itemName}>
                    {item.product?.name || 'Product'}
                  </span>
                  <span style={styles.itemQty}>x{item.quantity}</span>
                  <span style={styles.itemPrice}>
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div style={styles.cardFooter}>
              <div>
                <p style={styles.address}>
                  📍 {order.shippingAddress.street},{' '}
                  {order.shippingAddress.city},{' '}
                  {order.shippingAddress.state}
                </p>
                <p style={styles.payment}>
                  💳 {order.paymentMethod}
                </p>
              </div>
              <p style={styles.total}>
                Total: ₹{order.totalPrice.toLocaleString()}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 30px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '900px',
    margin: '0 auto'
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '80vh',
    fontSize: '24px'
  },
  title: {
    fontSize: '32px',
    color: '#1a1a2e',
    marginBottom: '30px'
  },
  empty: {
    textAlign: 'center',
    padding: '60px',
    fontSize: '20px'
  },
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
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    padding: '25px',
    marginBottom: '20px'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
    flexWrap: 'wrap',
    gap: '10px'
  },
  orderId: {
    fontWeight: 'bold',
    color: '#1a1a2e',
    fontSize: '16px'
  },
  orderDate: { color: '#888', fontSize: '14px' },
  badges: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  badge: {
    padding: '5px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '13px',
    fontWeight: 'bold'
  },
  items: {
    borderTop: '1px solid #eee',
    borderBottom: '1px solid #eee',
    padding: '15px 0',
    marginBottom: '15px'
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
    fontSize: '15px'
  },
  itemName: { color: '#333', flex: 2 },
  itemQty: { color: '#888', flex: 1, textAlign: 'center' },
  itemPrice: {
    fontWeight: 'bold',
    color: '#1a1a2e',
    flex: 1,
    textAlign: 'right'
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: '10px'
  },
  address: { color: '#666', fontSize: '14px', marginBottom: '5px' },
  payment: { color: '#666', fontSize: '14px' },
  total: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#e94560'
  }
};

export default MyOrdersPage;
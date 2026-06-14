import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getAdminStats, getAllUsers, getAllOrdersAdmin, deleteUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('stats');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes, ordersRes] = await Promise.all([
        getAdminStats(),
        getAllUsers(),
        getAllOrdersAdmin()
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setOrders(ordersRes.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    }
    setLoading(false);
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Delete this user?')) {
      try {
        await deleteUser(id);
        setUsers(users.filter(u => u._id !== id));
        toast.success('User deleted!');
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete');
      }
    }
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
      <h1 style={styles.title}>👑 Admin Dashboard</h1>

      {/* Tabs */}
      <div style={styles.tabs}>
        {['stats', 'users', 'orders'].map(tab => (
          <button
            key={tab}
            style={{
              ...styles.tab,
              backgroundColor: activeTab === tab ? '#1a1a2e' : 'white',
              color: activeTab === tab ? 'white' : '#1a1a2e'
            }}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'stats' ? '📊 Stats' :
             tab === 'users' ? '👥 Users' : '📦 Orders'}
          </button>
        ))}
      </div>

      {/* Stats Tab */}
      {activeTab === 'stats' && stats && (
        <div>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats.totalUsers}</h3>
              <p style={styles.statLabel}>👥 Total Users</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats.totalProducts}</h3>
              <p style={styles.statLabel}>🛍️ Total Products</p>
            </div>
            <div style={styles.statCard}>
              <h3 style={styles.statNumber}>{stats.totalOrders}</h3>
              <p style={styles.statLabel}>📦 Total Orders</p>
            </div>
            <div style={{...styles.statCard, backgroundColor: '#e94560'}}>
              <h3 style={{...styles.statNumber, color: 'white'}}>
                ₹{stats.totalRevenue?.toLocaleString()}
              </h3>
              <p style={{...styles.statLabel, color: 'white'}}>
                💰 Total Revenue
              </p>
            </div>
          </div>

          <h2 style={styles.sectionTitle}>Recent Orders</h2>
          {stats.recentOrders?.map(order => (
            <div key={order._id} style={styles.orderCard}>
              <div style={styles.orderInfo}>
                <p style={styles.orderUser}>
                  👤 {order.user?.name} ({order.user?.email})
                </p>
                <p style={styles.orderDate}>
                  {new Date(order.createdAt).toLocaleDateString('en-IN')}
                </p>
              </div>
              <div style={styles.orderRight}>
                <span style={{
                  ...styles.badge,
                  backgroundColor: getStatusColor(order.orderStatus)
                }}>
                  {order.orderStatus}
                </span>
                <p style={styles.orderTotal}>
                  ₹{order.totalPrice?.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Role</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id} style={styles.tableRow}>
                  <td style={styles.td}>{u.name}</td>
                  <td style={styles.td}>{u.email}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.roleBadge,
                      backgroundColor: u.role === 'admin' ? '#1a1a2e' : '#e94560'
                    }}>
                      {u.role}
                    </span>
                  </td>
                  <td style={styles.td}>
                    {u.role !== 'admin' && (
                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDeleteUser(u._id)}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th style={styles.th}>Order ID</th>
                <th style={styles.th}>Customer</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Payment</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id} style={styles.tableRow}>
                  <td style={styles.td}>
                    #{order._id.slice(-8).toUpperCase()}
                  </td>
                  <td style={styles.td}>{order.user?.name}</td>
                  <td style={styles.td}>
                    ₹{order.totalPrice?.toLocaleString()}
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.roleBadge,
                      backgroundColor: order.paymentStatus === 'Paid'
                        ? '#28a745' : '#f39c12'
                    }}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.roleBadge,
                      backgroundColor: getStatusColor(order.orderStatus)
                    }}>
                      {order.orderStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 30px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '1100px',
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
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px'
  },
  tab: {
    padding: '10px 25px',
    border: '2px solid #1a1a2e',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  },
  statCard: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: '5px'
  },
  statLabel: { color: '#666', fontSize: '16px' },
  sectionTitle: {
    fontSize: '22px',
    color: '#1a1a2e',
    marginBottom: '15px'
  },
  orderCard: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: '15px 20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    marginBottom: '10px',
    flexWrap: 'wrap',
    gap: '10px'
  },
  orderInfo: {},
  orderUser: { fontWeight: 'bold', color: '#1a1a2e', marginBottom: '4px' },
  orderDate: { color: '#888', fontSize: '14px' },
  orderRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  badge: {
    padding: '5px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '13px',
    fontWeight: 'bold'
  },
  orderTotal: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#e94560'
  },
  tableContainer: { overflowX: 'auto' },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
  },
  tableHeader: { backgroundColor: '#1a1a2e' },
  th: {
    padding: '15px 20px',
    color: 'white',
    textAlign: 'left',
    fontSize: '15px'
  },
  tableRow: { borderBottom: '1px solid #eee' },
  td: { padding: '15px 20px', fontSize: '15px', color: '#333' },
  roleBadge: {
    padding: '4px 10px',
    borderRadius: '15px',
    color: 'white',
    fontSize: '13px',
    fontWeight: 'bold'
  },
  deleteBtn: {
    padding: '6px 12px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '13px'
  }
};

export default AdminDashboard;
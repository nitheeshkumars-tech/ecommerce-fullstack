import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';
import { toast } from 'react-toastify';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (search = '') => {
    try {
      const { data } = await getProducts(search);
      setProducts(data);
    } catch (error) {
      toast.error('Failed to load products');
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts(keyword);
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to ShopEase 🛒</h1>
        <p style={styles.heroText}>Discover Amazing Products</p>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            style={styles.searchInput}
            type="text"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button style={styles.searchBtn} type="submit">
            Search
          </button>
        </form>
      </div>

      <div style={styles.productsSection}>
        <h2 style={styles.sectionTitle}>All Products</h2>
        {products.length === 0 ? (
          <p style={styles.noProducts}>No products found!</p>
        ) : (
          <div style={styles.grid}>
            {products.map((product) => (
              <div key={product._id} style={styles.card}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={styles.image}
                />
                <div style={styles.cardBody}>
                  <h3 style={styles.productName}>{product.name}</h3>
                  <p style={styles.category}>{product.category}</p>
                  <p style={styles.price}>₹{product.price.toLocaleString()}</p>
                  <p style={styles.stock}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </p>
                  <Link to={`/product/${product._id}`} style={styles.btn}>
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { fontFamily: 'Arial, sans-serif' },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '80vh',
    fontSize: '24px'
  },
  hero: {
    backgroundColor: '#1a1a2e',
    color: 'white',
    padding: '60px 30px',
    textAlign: 'center'
  },
  heroTitle: { fontSize: '42px', marginBottom: '10px' },
  heroText: { fontSize: '18px', marginBottom: '30px', color: '#aaa' },
  searchForm: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    maxWidth: '500px',
    margin: '0 auto'
  },
  searchInput: {
    padding: '12px 20px',
    borderRadius: '25px',
    border: 'none',
    fontSize: '16px',
    width: '100%'
  },
  searchBtn: {
    padding: '12px 25px',
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  productsSection: { padding: '40px 30px' },
  sectionTitle: {
    fontSize: '28px',
    marginBottom: '30px',
    color: '#1a1a2e'
  },
  noProducts: { textAlign: 'center', fontSize: '18px', color: '#666' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '25px'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'transform 0.2s'
  },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  cardBody: { padding: '15px' },
  productName: { fontSize: '18px', fontWeight: 'bold', color: '#1a1a2e' },
  category: { color: '#888', fontSize: '14px', marginBottom: '8px' },
  price: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: '5px'
  },
  stock: { fontSize: '14px', color: '#28a745', marginBottom: '15px' },
  btn: {
    display: 'block',
    textAlign: 'center',
    padding: '10px',
    backgroundColor: '#1a1a2e',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontSize: '14px'
  }
};

export default HomePage;

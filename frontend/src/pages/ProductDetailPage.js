import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getProductById, addToCart } from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(id);
        setProduct(data);
      } catch (error) {
        toast.error('Product not found');
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login first!');
      navigate('/login');
      return;
    }
    try {
      await addToCart(product._id, quantity);
      toast.success('Added to cart!');
      navigate('/cart');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add to cart');
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!product) return <div style={styles.loading}>Product not found!</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={product.image} alt={product.name} style={styles.image} />
        <div style={styles.details}>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.category}>Category: {product.category}</p>
          <p style={styles.description}>{product.description}</p>
          <p style={styles.price}>₹{product.price.toLocaleString()}</p>
          <p style={styles.stock}>
            {product.stock > 0
              ? `✅ ${product.stock} in stock`
              : '❌ Out of stock'}
          </p>

          {product.stock > 0 && (
            <div style={styles.quantityBox}>
              <label style={styles.label}>Quantity:</label>
              <div style={styles.quantityControls}>
                <button
                  style={styles.qBtn}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >-</button>
                <span style={styles.quantity}>{quantity}</span>
                <button
                  style={styles.qBtn}
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                >+</button>
              </div>
            </div>
          )}

          <button
            style={{
              ...styles.btn,
              opacity: product.stock === 0 ? 0.5 : 1
            }}
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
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
  card: {
    display: 'flex',
    gap: '40px',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    padding: '30px',
    maxWidth: '900px',
    margin: '0 auto',
    flexWrap: 'wrap'
  },
  image: {
    width: '350px',
    height: '350px',
    objectFit: 'cover',
    borderRadius: '10px'
  },
  details: { flex: 1, minWidth: '250px' },
  name: { fontSize: '28px', color: '#1a1a2e', marginBottom: '10px' },
  category: { color: '#888', marginBottom: '15px' },
  description: { color: '#555', marginBottom: '20px', lineHeight: '1.6' },
  price: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: '10px'
  },
  stock: { marginBottom: '20px', fontSize: '16px' },
  quantityBox: { marginBottom: '20px' },
  label: { fontSize: '16px', fontWeight: 'bold', color: '#1a1a2e' },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginTop: '10px'
  },
  qBtn: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    border: '2px solid #1a1a2e',
    backgroundColor: 'white',
    fontSize: '18px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  quantity: { fontSize: '20px', fontWeight: 'bold' },
  btn: {
    padding: '14px 30px',
    backgroundColor: '#e94560',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    cursor: 'pointer',
    width: '100%'
  }
};

export default ProductDetailPage;
import React, { useState, useEffect } from 'react';
import './index.css';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation, useContext } from 'react-router-dom';
import axios from 'axios';

// API base URL - use environment variable or default to local development
const API_BASE = process.env.VITE_API_BASE || 'http://localhost:5000/api';

// Cart context for state management
const CartContext = React.createContext({
  items: [],
  addItem: (product, quantity) => {},
  removeItem: (productId) => {},
  clearCart: () => {},
  total: 0
});

// Global error boundary state
const useAppError = () => {
  const [error, setError] = useState(null);
  const setAppError = (err) => setError(err);
  const clearError = () => setError(null);
  return { error, setAppError, clearError };
};

// Helper function for API calls with auth token
const useAuth = () => {
  const navigate = useNavigate();
  
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, { email, password });
      localStorage.setItem('token', response.data.data.token);
      navigate('/');
      return response.data.data.user;
    } catch (error) {
      throw new Error('Invalid email or password');
    }
  };

  const register = async (name, email, phone, address, password) => {
    try {
      const response = await axios.post(`${API_BASE}/auth/register`, { name, email, phone, address, password });
      localStorage.setItem('token', response.data.data.token);
      navigate('/');
      return response.data.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const getToken = () => localStorage.getItem('token');

  const isAuthenticated = () => !!getToken();

  return { login, register, logout, getToken, isAuthenticated };
};

// Cart Provider component
const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product, quantity = 1) => {
    const existingItem = items.find(item => item.product_id === product.id);
    if (existingItem) {
      setItems(items.map(item => 
        item.product_id === product.id 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
      ));
    } else {
      setItems([...items, { ...product, quantity }]);
    }
  };

  const removeItem = (productId) => {
    setItems(items.filter(item => item.product_id !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

// Navbar component
const Navbar = () => {
  const { login, logout, isAuthenticated, getToken } = useAuth();
  
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-bold text-primary-600">Jagannath Grocery</Link>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <Link to="/products" className="text-gray-600 hover:text-primary-600 transition-colors">Products</Link>
          <Link to="/orders" className="text-gray-600 hover:text-primary-600 transition-colors">Orders</Link>
          {isAuthenticated() && (
            <Link to="/profile" className="text-gray-600 hover:text-primary-600 transition-colors">Profile</Link>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          {isAuthenticated() ? (
            <>
              <span className="text-gray-600">{localStorage.getItem('userEmail') || 'User'}</span>
              <button 
                onClick={logout} 
                className="px-4 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 transition-colors">
                Login
              </Link>
              <Link to="/register" className="px-4 py-2 bg-primary-200 text-gray-700 text-sm rounded hover:bg-primary-300 transition-colors">
                Register
              </Link>
            </>
          )}
          
          {/* Cart badge for mobile */}
          {!isAuthenticated() && (
            <button 
              onClick={() => navigate('/cart')}
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path className="stroke-2" d="M3 3h2l.4 2M7 13h10l.4-2M7 17h10l.4-2"/>
              </svg>
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-w-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

// Home Page
const Home = () => {
  const navigate = useNavigate();
  const { setAppError } = useAppError();
  
  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await login(email, password);
    } catch (error) {
      setAppError(error.message);
      alert(error.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.emailReg.value;
    const phone = e.target.phone.value;
    const address = e.target.address.value;
    const password = e.target.passwordReg.value;
    try {
      await register(name, email, phone, address, password);
    } catch (error) {
      setAppError(error.message);
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white p-6 md:p-8">
      <Navbar />
      <div className="max-w-3xl mx-auto mt-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Welcome to Jagannath Grocery</h1>
        <p className="text-gray-600 text-lg mb-8">
          Fresh groceries delivered to your door. Browse our products and place orders easily.
        </p>
        
        {/* Error display */}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-6 animate-bounce">
            <p>{error}</p>
          </div>
        )}
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-medium text-gray-800 mb-4">Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input 
                type="email" 
                name="email" 
                required 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                name="password" 
                required 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" className="w-full bg-primary-600 text-white py-2 rounded-md hover:bg-primary-700 transition-colors">
              Login
            </button>
          </form>
          
          <p className="text-sm text-gray-500 mt-4">Dont have an account? <a href="#" onClick={(e) => e.preventDefault(); navigate('/register')} className="text-primary-600 hover underline">Register here</a></p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-medium text-gray-800 mb-4">Register</h2>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input 
                type="text" 
                name="name" 
                required 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input 
                type="email" 
                name="emailReg" 
                required 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <input 
                type="tel" 
                name="phone" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your phone"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <input 
                type="text" 
                name="address" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input 
                type="password" 
                name="passwordReg" 
                required 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your password"
              />
            </div>
            <button type="submit" className="w-full bg-primary-600 text-white py-2 rounded-md hover:bg-primary-700 transition-colors">
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Products Page (responsive grid) with cart integration
const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { addItem, total, items } = useContext(CartContext);
  
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await axios.get(`${API_BASE}/products`);
        setProducts(response.data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    loadProducts();
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen p-8">
        <Navbar />
        <div className="flex justify-center my-8">
          <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"/>
        </div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen p-8">
        <Navbar />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error loading products</h2>
          <p>{error.message || 'Failed to load products'}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors">Try Again</button>
        </div>
      </div>
    );
  }
  
  // Filter products
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  
  useEffect(() => {
    let filtered = products;
    
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory]);
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Product Catalog</h1>
          {localStorage.getItem('role') === 'admin' && (
            <button 
              onClick={() => navigate('/admin/products')}
              className="px-4 py-2 bg-primary-600 text-white text-sm rounded hover:bg-primary-700 transition-colors"
            >
              Admin Panel
            </button>
          )}
        </div>
        
        {/* Search and filter section */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input 
                type="text" 
                id="productSearch" 
                placeholder="Search products..." 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                onInput={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select 
                id="productCategory" 
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="vegetables">Vegetables</option>
                <option value="fruits">Fruits</option>
                <option value="dairy">Dairy</option>
                <option value="bakery">Bakery</option>
                <option value="meat">Meat</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="bg-white rounded-lg overflow-shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              {product.image_url && (
                <img 
                  src={product.image_url} 
                  alt={product.name} 
                  className="h-48 w-full object-cover rounded-t-lg"
                )}
              )}
              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{product.category}</p>
                <p className="text-2xl font-bold text-primary-600">${product.price}</p>
                <div className="mt-3">
                  <button 
                    onClick={() => addItem(product)}
                    className="w-full py-2 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path className="stroke-2" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.9-1.53L12 2z"/>
                    </svg>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Cart drawer preview */}
        {items.length > 0 && (
          <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg transform transition-transform duration-300 md:max-w-sm">
            <div className="p-6 border-l border-gray-200">
              <h2 className="text-xl font-bold mb-4">Cart</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product_id} className="flex items-center justify-between">
                    <span>{item.name}</span>
                    <span>${item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                  <button 
                    onClick={() => navigate('/cart')}
                    className="w-full mt-3 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
                  >
                    View Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Orders Page with order placement functionality
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creatingOrder, setCreatingOrder] = useState(false);
  const navigate = useNavigate();
  const { items, clearCart, total } = useContext(CartContext);
  const { setAppError } = useAppError();
  
  useEffect(() => {
    const loadOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_BASE}/orders`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    loadOrders();
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen p-8">
        <Navbar />
        <div className="flex justify-center my-8">
          <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"/>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Order History</h1>
        </div>
        
        {orders.length === 0 ? (
          <p className="text-gray-600">No orders found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-semibold text-gray-900 mb-2">Order #{order.id}</h3>
                <p className="text-gray-500 small">Status: {order.status}</p>
                <p className="text-gray-500 small">Total: ${order.total_price}</p>
                <p className="text-gray-500 small">Created: {new Date(order.created_at).toLocaleDateString()}</p>
                {order.items && order.items.length > 0 && (
                  <div className="mt-3 small">
                    <strong>Items:</strong> {order.items.map((item) => `${item.product_name} x${item.quantity}`).join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        
        {/* Place Order Section */}
        {isAuthenticated() && !creatingOrder && items.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md mt-8">
            <h2 className="text-xl font-medium text-gray-800 mb-4">Place New Order</h2>
            <p className="text-gray-600 mb-4">Your cart contains {items.length} item(s) totaling ${total}</p>
            <form onSubmit={async (e) => {
              e.preventDefault();
              setCreatingOrder(true);
              try {
                const token = localStorage.getItem('token');
                const response = await axios.post(`${API_BASE}/orders`, {
                  items: items.map(item => ({
                    product_id: item.product_id,
                    quantity: item.quantity,
                    price: item.price
                  })),
                  total_price: total
                }, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                clearCart();
                navigate('/orders');
                alert('Order placed successfully!');
              } catch (error) {
                setAppError(error.response?.data?.message || 'Failed to place order');
                alert(error.response?.data?.message || 'Failed to place order');
              } finally {
                setCreatingOrder(false);
              }
            }}>
              <button type="submit" disabled={items.length === 0} className="w-full py-2 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700 transition-colors flex items-center justify-center gap-2">
                {creatingOrder ? 'Placing Order...' : 'Place Order'}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path className="stroke-2" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.9-1.53L12 2z"/>
                </svg>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

// Profile Page
const Profile = () => {
  const { logout, isAuthenticated, getToken } = useAuth();
  const navigate = useNavigate();
  
  if (!isAuthenticated()) {
    return <nav to="/login" />;
  }
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <Navbar />
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-gray-500 small mb-2">User ID</p>
              <p className="text-gray-900 font-medium">{localStorage.getItem('userId') || 'N/A'}</p>
            </div>
            <div>
              <p className="text-gray-500 small mb-2">Email</p>
              <p className="text-gray-900 font-medium">{localStorage.getItem('userEmail') || 'N/A'}</p>
            </div>
          </div>
          
          <button 
            onClick={logout} 
            className="w-full py-2 bg-red-100 text-red-800 text-sm rounded-md hover:bg-red-200 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

// Admin Products Page
const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { setAppError } = useAppError();
  
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_BASE}/products`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProducts(response.data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    loadProducts();
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen p-8">
        <Navbar />
        <div className="flex justify-center my-8">
          <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"/>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Product Management</h1>
        </div>
        
        {/* Add Product Form */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-medium text-gray-800 mb-4">Add New Product</h2>
          <form onSubmit={async (e) => {
            e.preventDefault();
            setAppError(null);
            try {
              const token = localStorage.getItem('token');
              const formData = new FormData(e.target);
              const product = {
                name: formData.get('name'),
                category: formData.get('category'),
                price: parseFloat(formData.get('price')),
                stock: parseInt(formData.get('stock')),
                description: formData.get('description'),
                image_url: formData.get('image_url')
              };
              await axios.post(`${API_BASE}/products`, product, {
                headers: { Authorization: `Bearer ${token}` }
              });
              setProducts([...products, product]);
              alert('Product added successfully!');
              e.target.reset();
            } catch (error) {
              setAppError(error.response?.data?.message || 'Failed to add product');
              alert(error.response?.data?.message || 'Failed to add product');
            }
          }}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input type="text" name="name" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <input type="text" name="category" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                <input type="number" name="price" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
                <input type="number" name="stock" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea name="description" rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
              <input type="url" name="image_url" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="https://example.com/image.jpg" />
            </div>
            <button type="submit" className="mt-4 w-full py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
              Add Product
            </button>
          </form>
        </div>
        
        {/* Products Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-3 text-left text-sm font-medium text-gray-600">Name</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Category</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Price</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Stock</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-3">{product.name}</td>
                  <td className="p-3">{product.category}</td>
                  <td className="p-3">${product.price}</td>
                  <td className="p-3">{product.stock}</td>
                  <td className="p-3">
                    <button 
                      onClick={() => navigate(`/admin/products/${product.id}/edit`)}
                      className="text-primary-600 hover underline text-sm"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => {
                        if (window.confirm(`Delete product ${product.name}?`)) {
                          // Delete logic would go here
                        }
                      }}
                      className="text-red-600 hover underline text-sm ml-2"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Admin Orders Page
const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { setAppError } = useAppError();
  
  useEffect(() => {
    const loadOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_BASE}/orders`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    loadOrders();
  }, []);
  
  if (loading) {
    return (
      <div className="min-h-screen p-8">
        <Navbar />
        <div className="flex justify-center my-8">
          <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"/>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8">
      <Navbar />
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Admin Order Management</h1>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-3 text-left text-sm font-medium text-gray-600">Order #</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">User</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Total</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Status</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Created</th>
                <th className="p-3 text-left text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-3">{order.id}</td>
                  <td className="p-3">{order.user_email || 'N/A'}</td>
                  <td className="p-3">${order.total_price}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 text-xs rounded ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : order.status === 'shipped' ? 'bg-blue-100 text-blue-800' : order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-3">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="p-3">
                    <button 
                      onClick={() => {
                        const newStatus = prompt('Enter new status (pending, confirmed, shipped, delivered, cancelled):');
                        if (newStatus && ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].includes(newStatus)) {
                          // Update status logic would go here
                        }
                      }}
                      className="text-primary-600 hover underline text-sm"
                    >
                      Update Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Cart Page
const Cart = () => {
  const navigate = useNavigate();
  const { items, clearCart, total } = useContext(CartContext);
  
  if (items.length === 0) {
    return (
      <div className="min-h-screen p-8">
        <Navbar />
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
          <p className="text-gray-600 mb-6">Your cart is empty</p>
          <a href="/products" className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition-colors">
            Browse Products
          </a>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen p-6 md:p-8">
      <Navbar />
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-6">Cart</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {items.map((item) => (
              <div key={item.product_id} className="flex items-center justify-between">
                <span>{item.name}</span>
                <span>${item.price * item.quantity}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Total</span>
                <span>${total}</span>
              </div>
              <button 
                onClick={() => clearCart()}
                className="w-full py-2 bg-red-100 text-red-800 text-sm rounded-md hover:bg-red-200 transition-colors mt-3"
              >
                Clear Cart
              </button>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full py-2 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700 transition-colors mt-4"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Checkout Page
const Checkout = () => {
  const navigate = useNavigate();
  const { items, clearCart, total } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
  const { setAppError } = useAppError();
  
  if (items.length === 0) {
    return <nav to="/cart" />;
  }
  
  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE}/orders`, {
        items: items.map(item => ({
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.price
        })),
        total_price: total
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      clearCart();
      navigate('/orders');
      alert('Order placed successfully!');
    } catch (error) {
      setAppError(error.response?.data?.message || 'Checkout failed');
      alert(error.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen p-6 md:p-8">
      <Navbar />
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-6">Checkout</h2>
          <p className="text-gray-600 mb-4">Your cart contains {items.length} item(s) totaling ${total}</p>
          <form onSubmit={handleCheckout} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" defaultValue={localStorage.getItem('userName') || ''} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <textarea name="address" rows={3} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
            </div>
            <button type="submit" disabled={loading} className="w-full py-2 bg-primary-600 text-white text-sm rounded-md hover:bg-primary-700 transition-colors">
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Router component with CartProvider
const AppRouter = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  
  // Redirect authenticated users away from auth pages
  if (isAuthenticated() && window.location.pathname === '/login') {
    return <p>Already logged in. <a href="/">Go to home</a></p>;
  }
  
  if (!isAuthenticated() && window.location.pathname === '/profile') {
    return <nav to="/login" />;
  }
  
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/login" element={<Home />} />
            <Route path="/register" element={<Home />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
};

export default AppRouter;
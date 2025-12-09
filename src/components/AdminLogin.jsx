import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

function AdminLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      setLoading(true);
      
      if (!isLogin && formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }
      
      const endpoint = isLogin ? 'http://localhost:5000/api/admin/login' : 'http://localhost:5000/api/admin/register';
      const dataToSend = isLogin 
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password };
      
      const response = await axios.post(endpoint, dataToSend);
      
      // Save admin info to localStorage
      localStorage.setItem('adminInfo', JSON.stringify(response.data));
      localStorage.setItem('adminToken', response.data.token);
      
      setLoading(false);
      navigate('/admin-dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
      setLoading(false);
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError('');
  };

  return (
    <div className="login-container">
      <div className={`login-card admin-login ${isLogin ? '' : 'register-card'}`}>
        <div className="login-header">
          <img src="/yogaflowsandra_logos_HR.png" alt="YogaFlow Logo" className="login-logo" />
          <h1 className="login-title">{isLogin ? 'Admin Login' : 'Admin Registration'}</h1>
          <p className="login-subtitle">{isLogin ? 'Access your administration panel' : 'Create a new administrator account'}</p>
        </div>
        
        {error && <div className="error-message"><i className="fas fa-exclamation-circle"></i>{error}</div>}
        
        <form onSubmit={handleSubmit} className={isLogin ? "login-form" : "register-form"} autoComplete="off">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
              <i className="fas fa-user-shield"></i>
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="user_identifier">Email</label>
            <input
              type="text" 
              id="user_identifier"
              name="user_identifier"
              value={formData.email}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  email: e.target.value
                });
              }}
              required
              autoComplete="off"
              placeholder="Enter your email"
            />
            <i className="fas fa-envelope"></i>
          </div>
          
          <div className="form-group">
            <label htmlFor="security_code">Password</label>
            <input
              type="password"
              id="security_code"
              name="security_code"
              value={formData.password}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  password: e.target.value
                });
              }}
              required
              autoComplete="off"
              placeholder="Enter your password"
            />
            <i className="fas fa-lock"></i>
          </div>
          
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required={!isLogin}
              />
              <i className="fas fa-check-circle"></i>
            </div>
          )}
          
          {isLogin && (
            <div className="login-options">
              <div className="remember-me">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <a href="#" className="forgot-password">Forgot Password?</a>
            </div>
          )}
          
          <button type="submit" className={isLogin ? "login-btn" : "register-btn"} disabled={loading}>
            {loading && <span className="loading-spinner"></span>}
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>
        
        <div className="signup-link">
          {isLogin ? "Don't have an admin account? " : "Already have an admin account? "}
          <a href="#" onClick={(e) => { e.preventDefault(); toggleForm(); }}>
            {isLogin ? "Sign Up" : "Login"}
          </a>
        </div>
        
        <div className="login-note">
          <i className="fas fa-info-circle"></i>
          <span>For admin access only. Contact system administrator if you need access.</span>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
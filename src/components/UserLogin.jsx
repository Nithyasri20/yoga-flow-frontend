import { useState, useEffect } from 'react';
import './Login.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function UserLogin() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    gender: 'male',
    experience: 'beginner',
    healthConditions: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Function to clear form data on component mount
  useEffect(() => {
    // Reset form data to ensure no default values
    setFormData({
      name: '',
      email: '',
      password: '',
      age: '',
      gender: 'male',
      experience: 'beginner',
      healthConditions: ''
    });
  }, []);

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
    setLoading(true);
    
    try {
      if (isLogin) {
        // Login
        const { data } = await axios.post('http://localhost:5000/api/users/login', {
          email: formData.email,
          password: formData.password
        });
        
        // Save user info and token to localStorage
        localStorage.setItem('userInfo', JSON.stringify(data));
        localStorage.setItem('token', data.token);
        
        // Redirect to user dashboard after login
        navigate('/user-dashboard');
      } else {
        // Signup
        const { data } = await axios.post('http://localhost:5000/api/users', formData);
        
        // Save user info and token to localStorage
        localStorage.setItem('userInfo', JSON.stringify(data));
        localStorage.setItem('token', data.token);
        
        // Redirect to user dashboard after signup
        navigate('/user-dashboard');
      }
    } catch (error) {
      setError(
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError('');
  };

  return (
    <div className="login-container">
      <div className={`login-card ${isLogin ? '' : 'register-card'}`}>
        <div className="login-header">
          <img src="/yogaflowsandra_logos_HR.png" alt="YogaFlow Logo" className="login-logo" />
          <h1 className="login-title">{isLogin ? 'User Login' : 'Create Account'}</h1>
          <p className="login-subtitle">{isLogin ? 'Welcome back to your yoga journey' : 'Join our yoga community today'}</p>
        </div>
        
        {error && <div className="error-message"><i className="fas fa-exclamation-circle"></i>{error}</div>}
        
        <form 
          onSubmit={handleSubmit} 
          className={isLogin ? "login-form" : "register-form"} 
          autoComplete="off"
          spellCheck="false"
        >
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
              <i className="fas fa-user"></i>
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
            <>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="age">Age</label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required={!isLogin}
                    min="1"
                  />
                  <i className="fas fa-birthday-cake"></i>
                </div>
                
                <div className="form-group">
                  <label htmlFor="gender">Gender</label>
                  <select
                    id="gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required={!isLogin}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                  <i className="fas fa-venus-mars"></i>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="experience">Yoga Experience</label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required={!isLogin}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
                <i className="fas fa-spa"></i>
              </div>
              
              <div className="form-group">
                <label htmlFor="healthConditions">Health Conditions (if any)</label>
                <textarea
                  id="healthConditions"
                  name="healthConditions"
                  value={formData.healthConditions}
                  onChange={handleChange}
                  rows="3"
                />
                <i className="fas fa-heartbeat"></i>
              </div>
            </>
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
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        
        {isLogin && (
          <>
            <div className="login-divider">
              <span>or continue with</span>
            </div>
            
            <div className="social-login">
              <button className="social-btn">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" alt="Google" />
                Google
              </button>
              <button className="social-btn">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" alt="Facebook" />
                Facebook
              </button>
            </div>
          </>
        )}
        
        <div className="signup-link">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <a href="#" onClick={(e) => { e.preventDefault(); toggleForm(); }}>
            {isLogin ? 'Sign Up' : 'Login'}
          </a>
        </div>
      </div>
    </div>
  );
}

export default UserLogin;
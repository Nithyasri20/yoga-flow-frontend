import { useState } from 'react';
import './Login.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function TrainerLogin() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialization: '',
    experience: '',
    certifications: '',
    bio: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
        const { data } = await axios.post('http://localhost:5000/api/trainers/login', {
          email: formData.email,
          password: formData.password
        });
        
        // Save trainer info and token to localStorage
        localStorage.setItem('trainerInfo', JSON.stringify(data));
        localStorage.setItem('token', data.token);
        
        // Redirect to trainer dashboard or home page
        navigate('/trainer-dashboard');
      } else {
        // Signup
        const { data } = await axios.post('http://localhost:5000/api/trainers', formData);
        
        // Save trainer info and token to localStorage
        localStorage.setItem('trainerInfo', JSON.stringify(data));
        localStorage.setItem('token', data.token);
        
        // Redirect to trainer dashboard or home page
        navigate('/trainer-dashboard');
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
      <div className={`login-card trainer-login ${isLogin ? '' : 'register-card'}`}>
        <div className="login-header">
          <img src="/yogaflowsandra_logos_HR.png" alt="YogaFlow Logo" className="login-logo" />
          <h1 className="login-title">{isLogin ? 'Trainer Login' : 'Join as Trainer'}</h1>
          <p className="login-subtitle">{isLogin ? 'Welcome back to your teaching portal' : 'Share your expertise with our community'}</p>
        </div>
        
        {error && <div className="error-message"><i className="fas fa-exclamation-circle"></i>{error}</div>}
        
        <form onSubmit={handleSubmit} className={isLogin ? "login-form" : "register-form"} autoComplete="off">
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
                  <label htmlFor="specialization">Specialization</label>
                  <input
                    type="text"
                    id="specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    required={!isLogin}
                  />
                  <i className="fas fa-star"></i>
                </div>
                
                <div className="form-group">
                  <label htmlFor="experience">Years of Experience</label>
                  <input
                    type="number"
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    required={!isLogin}
                    min="1"
                  />
                  <i className="fas fa-award"></i>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="certifications">Certifications</label>
                <textarea
                  id="certifications"
                  name="certifications"
                  value={formData.certifications}
                  onChange={handleChange}
                  rows="2"
                />
                <i className="fas fa-certificate"></i>
              </div>
              
              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Tell us about yourself and your teaching style"
                />
                <i className="fas fa-user-circle"></i>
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
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" alt="LinkedIn" />
                LinkedIn
              </button>
            </div>
          </>
        )}
        
        <div className="signup-link">
          {isLogin ? "Don't have a trainer account? " : "Already have a trainer account? "}
          <a href="#" onClick={(e) => { e.preventDefault(); toggleForm(); }}>
            {isLogin ? 'Sign Up' : 'Login'}
          </a>
        </div>
      </div>
    </div>
  );
}

export default TrainerLogin;
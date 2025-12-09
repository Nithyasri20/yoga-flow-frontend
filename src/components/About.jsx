import './About.css';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="about">
      <div className="about-hero">
        <h1>About YogaFlow</h1>
        <p>Our journey, mission, and values</p>
      </div>
      
      <div className="about-content">
        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            YogaFlow was founded in 2020 with a simple mission: to make yoga accessible to everyone, 
            regardless of age, fitness level, or background. What started as a small studio with a 
            handful of dedicated practitioners has grown into a thriving community of yoga enthusiasts.
          </p>
          <p>
            Our founder, Maya Patel, a certified yoga instructor with over 15 years of experience, 
            envisioned a space where people could connect with themselves and others through the 
            practice of yoga. Today, YogaFlow continues to uphold this vision by providing a 
            welcoming environment for all who wish to embark on their yoga journey.
          </p>
        </div>
        
        <div className="about-section">
          <h2>Our Philosophy</h2>
          <p>
            At YogaFlow, we believe that yoga is more than just physical exercise—it's a way of life. 
            Our approach combines traditional yoga practices with modern wellness techniques to provide 
            a holistic experience that nurtures the mind, body, and spirit.
          </p>
          <p>
            We emphasize mindfulness, proper alignment, and personalized instruction to ensure that 
            each practitioner gets the most out of their yoga practice. Our classes are designed to 
            challenge and inspire, while also providing a safe space for self-discovery and growth.
          </p>
        </div>
        
        <div className="about-section achievements-section">
          <h2>Our Achievements</h2>
          <div className="achievements-container">
            <div className="achievement-card">
              <div className="achievement-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>10,000+</h3>
              <p>Happy Members</p>
            </div>
            
            <div className="achievement-card">
              <div className="achievement-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <h3>Best Yoga Studio</h3>
              <p>Awarded 2023</p>
            </div>
            
            <div className="achievement-card">
              <div className="achievement-icon">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <h3>50+</h3>
              <p>Certified Trainers</p>
            </div>
            
            <div className="achievement-card">
              <div className="achievement-icon">
                <i className="fas fa-globe"></i>
              </div>
              <h3>Global Community</h3>
              <p>Members from 30+ countries</p>
            </div>
          </div>
        </div>
        
        <div className="about-section statistics-section">
          <h2>YogaFlow by the Numbers</h2>
          <div className="statistics-container">
            <div className="statistic">
              <h3>25,000+</h3>
              <p>Classes Conducted</p>
            </div>
            <div className="statistic">
              <h3>98%</h3>
              <p>Member Satisfaction</p>
            </div>
            <div className="statistic">
              <h3>15+</h3>
              <p>Yoga Styles Offered</p>
            </div>
            <div className="statistic">
              <h3>5,000+</h3>
              <p>Online Classes</p>
            </div>
          </div>
        </div>
        
        <div className="about-section" id="trainers">
          <h2>Our Team</h2>
          <div className="team-container">
            <div className="team-member">
              <div className="team-img-placeholder"></div>
              <h3>Maya Patel</h3>
              <p>Founder & Lead Instructor</p>
            </div>
            
            <div className="team-member">
              <div className="team-img-placeholder"></div>
              <h3>David Rodriguez</h3>
              <p>Senior Yoga Instructor</p>
            </div>
            
            <div className="team-member">
              <div className="team-img-placeholder"></div>
              <h3>Aisha Johnson</h3>
              <p>Meditation Specialist</p>
            </div>
            
            <div className="team-member">
              <div className="team-img-placeholder"></div>
              <h3>Raj Sharma</h3>
              <p>Yoga Therapist</p>
            </div>
          </div>
        </div>
        
        <div className="about-section testimonial-highlight">
          <h2>What Our Members Say</h2>
          <div className="testimonial-quote">
            <blockquote>
              "YogaFlow has completely transformed my approach to wellness. The personalized attention from the trainers and the supportive community make every session special. I've never felt better!"
            </blockquote>
            <cite>— Sarah Johnson, Member since 2021</cite>
          </div>
        </div>
        
        <div className="about-section cta-section">
          <h2>Join Our Community Today</h2>
          <p>Experience the YogaFlow difference and start your wellness journey with us.</p>
          <div className="cta-buttons">
            <button className="btn primary-btn" onClick={() => navigate('/user-login')}>Sign Up Now</button>
            <button className="btn secondary-btn" onClick={() => navigate('/')}>Explore Classes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
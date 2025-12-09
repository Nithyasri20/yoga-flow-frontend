import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

function UserDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    experience: '',
    healthConditions: '',
    goal: '',
    preferences: ''
  });
  const [profilePicture, setProfilePicture] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [updateError, setUpdateError] = useState('');
  const [profileMode, setProfileMode] = useState('view'); // 'view' or 'edit'
  const [profileImageUrl, setProfileImageUrl] = useState('');
  
  // Trainer and class state
  const [trainers, setTrainers] = useState([]);
  const [userBookings, setUserBookings] = useState([]);
  const [cancelSuccess, setCancelSuccess] = useState('');
  const [cancelError, setCancelError] = useState('');
  
  // Available classes state
  const [availableClasses, setAvailableClasses] = useState([]);
  const [classBookingSuccess, setClassBookingSuccess] = useState(false);
  const [classBookingError, setClassBookingError] = useState('');
  const [classBookingCounts, setClassBookingCounts] = useState({});
  
  // Trainer filter state
  const [selectedTrainerFilter, setSelectedTrainerFilter] = useState('');
  const [filteredClasses, setFilteredClasses] = useState([]);
  
  // Class selection state
  const [selectedClassId, setSelectedClassId] = useState(null);
  
  // Booking date and time state
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  
  useEffect(() => {
    // Check if user is logged in
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    
    if (!userInfo) {
      navigate('/user-login');
      return;
    }
    
    setUser(userInfo);
    
    // Fetch user profile
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        
        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };
        
        const { data } = await axios.get('http://localhost:5000/api/users/profile', config);
        
        setProfileData({
          name: data.name || '',
          email: data.email || '',
          age: data.age || '',
          gender: data.gender || '',
          experience: data.experience || '',
          healthConditions: data.healthConditions || '',
          goal: data.goal || '',
          preferences: data.preferences || ''
        });
        
        // Set profile image if available
        if (data.profilePicture) {
          setProfileImageUrl(`http://localhost:5000/${data.profilePicture}`);
        }
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user profile:', error);
        setLoading(false);
      }
    };
    
    // Fetch trainers for booking
    const fetchTrainers = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/trainers');
        setTrainers(data);
      } catch (error) {
        console.error('Error fetching trainers:', error);
      }
    };
    
    // Fetch user's bookings
    const fetchUserBookings = async () => {
      try {
        const token = localStorage.getItem('token');
        
        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };
        
        const { data } = await axios.get('http://localhost:5000/api/bookings/user', config);
        setUserBookings(data);
      } catch (error) {
        console.error('Error fetching user bookings:', error);
      }
    };
    
    // Fetch available classes
    const fetchAvailableClasses = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/classes/available');
        console.log('Available classes:', data); // Debug log
        setAvailableClasses(data);
        setFilteredClasses(data);
        
        // Fetch booking counts for each class
        fetchClassBookingCounts(data);
      } catch (error) {
        console.error('Error fetching available classes:', error);
      }
    };

    fetchUserProfile();
    fetchTrainers();
    fetchUserBookings();
    fetchAvailableClasses();
  }, [navigate]);
  
  // Fetch booking counts for classes
  const fetchClassBookingCounts = async (classes) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      
      // Create an object to store booking counts
      const counts = {};
      
      // For each class, fetch the current booking count
      for (const classItem of classes) {
        const { data } = await axios.get(
          `http://localhost:5000/api/bookings/class-count/${classItem._id}`,
          config
        );
        counts[classItem._id] = data.count;
      }
      
      setClassBookingCounts(counts);
    } catch (error) {
      console.error('Error fetching class booking counts:', error);
    }
  };

  // Handle canceling a booking
  const handleCancelBooking = async (bookingId) => {
    setCancelSuccess('');
    setCancelError('');
    
    try {
      const token = localStorage.getItem('token');
      
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      
      await axios.delete(`http://localhost:5000/api/bookings/${bookingId}`, config);
      
      // Update bookings list
      const updatedBookings = userBookings.filter(booking => booking._id !== bookingId);
      setUserBookings(updatedBookings);
      
      setCancelSuccess('Booking cancelled successfully');
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setCancelSuccess('');
      }, 3000);
    } catch (error) {
      setCancelError(
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Failed to cancel booking'
      );
      
      // Clear error message after 3 seconds
      setTimeout(() => {
        setCancelError('');
      }, 3000);
    }
  };

  // Handle profile picture change
  const handlePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  
  // Handle profile form change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({
      ...profileData,
      [name]: value
    });
  };
  
  // Handle profile update
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setUpdateSuccess(false);
    setUpdateError('');
    
    try {
      const token = localStorage.getItem('token');
      
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      };
      
      const { data } = await axios.put(
        'http://localhost:5000/api/users/profile',
        profileData,
        config
      );
      
      // If profile picture was updated
      if (profilePicture) {
        const formData = new FormData();
        formData.append('profilePicture', profilePicture);
        
        await axios.post(
          'http://localhost:5000/api/users/profile/picture',
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${token}`
            }
          }
        );
      }
      
      // Update local storage with new user data
      localStorage.setItem('userInfo', JSON.stringify({
        ...user,
        name: data.name
      }));
      
      setUpdateSuccess(true);
    } catch (error) {
      setUpdateError(
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Update failed'
      );
    }
  };
  
  // Handle booking a class directly
  const handleBookClass = async (classId, bookingDate, bookingTime) => {
    setClassBookingSuccess(false);
    setClassBookingError('');
    
    try {
      const selectedClass = availableClasses.find(c => c._id === classId);
      
      if (!selectedClass) {
        setClassBookingError('Class not found');
        return;
      }
      
      // Check if class is at capacity
      if (classBookingCounts[classId] >= selectedClass.capacity) {
        setClassBookingError('This class is already at full capacity');
        return;
      }
      
      const token = localStorage.getItem('token');
      
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      };
      
      await axios.post(
        'http://localhost:5000/api/bookings',
        {
          classId: classId,
          bookingDate: bookingDate,
          bookingTime: bookingTime
        },
        config
      );
      
      setClassBookingSuccess(true);
      
      // Refresh user bookings
      const { data } = await axios.get('http://localhost:5000/api/bookings/user', config);
      setUserBookings(data);
      
      // Update booking count for this class
      setClassBookingCounts({
        ...classBookingCounts,
        [classId]: (classBookingCounts[classId] || 0) + 1
      });
      
      // Reset booking date and time
      setBookingDate('');
      setBookingTime('');
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setClassBookingSuccess(false);
      }, 3000);
    } catch (error) {
      setClassBookingError(
        error.response && error.response.data.message
          ? error.response.data.message
          : 'Booking failed'
      );
      
      // Clear error message after 3 seconds
      setTimeout(() => {
        setClassBookingError('');
      }, 3000);
    }
  };
  
  // Handle trainer filter change
  const handleTrainerFilterChange = (e) => {
    const trainerId = e.target.value;
    setSelectedTrainerFilter(trainerId);
    setSelectedClassId(null); // Reset selected class when trainer changes
    
    if (trainerId === '') {
      // Show all classes if no trainer is selected
      setFilteredClasses(availableClasses);
    } else {
      // Filter classes by selected trainer
      const filtered = availableClasses.filter(yogaClass => {
        // Make sure trainer exists and has an _id property
        if (yogaClass.trainer && yogaClass.trainer._id) {
          return yogaClass.trainer._id.toString() === trainerId.toString();
        }
        return false;
      });
      setFilteredClasses(filtered);
    }
  };
  
  // Handle booking date change
  const handleBookingDateChange = (e) => {
    setBookingDate(e.target.value);
  };
  
  // Handle booking time change
  const handleBookingTimeChange = (e) => {
    setBookingTime(e.target.value);
  };
  
  // Handle class selection
  const handleClassSelection = (classId) => {
    setSelectedClassId(classId);
  };
  
  // Handle booking of selected class
  const handleBookSelectedClass = async () => {
    if (!selectedClassId) {
      setClassBookingError('Please select a class first');
      return;
    }
    
    if (!bookingDate) {
      setClassBookingError('Please select a date for your booking');
      return;
    }
    
    if (!bookingTime) {
      setClassBookingError('Please select a time for your booking');
      return;
    }
    
    try {
      await handleBookClass(selectedClassId, bookingDate, bookingTime);
      setSelectedClassId(null); // Reset selection after booking
    } catch (error) {
      console.error('Error booking selected class:', error);
    }
  };
  
  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    localStorage.removeItem('token');
    navigate('/user-login');
  };
  
  if (loading) {
    return <div className="dashboard-container">Loading...</div>;
  }
  
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <img src="/yogaflowsandra_logos_HR.png" alt="YogaFlow Logo" className="dashboard-logo" />
        <h1>User Dashboard</h1>
      </div>
      
      <div className="dashboard-tabs">
        <button 
          className={activeTab === 'profile' ? 'tab-btn active' : 'tab-btn'} 
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button 
          className={activeTab === 'booking' ? 'tab-btn active' : 'tab-btn'} 
          onClick={() => setActiveTab('booking')}
        >
          Book a Class
        </button>
        <button 
          className={activeTab === 'my-bookings' ? 'tab-btn active' : 'tab-btn'} 
          onClick={() => setActiveTab('my-bookings')}
        >
          My Bookings
        </button>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
      
      <div className="dashboard-content">
        {activeTab === 'profile' && (
          <div className="profile-section">
            <h2>Profile Information</h2>
            
            {updateSuccess && (
              <div className="success-message">Profile updated successfully!</div>
            )}
            
            {updateError && (
              <div className="error-message">{updateError}</div>
            )}
            
            <div className="profile-mode-toggle">
              <button 
                className={profileMode === 'view' ? 'mode-btn active' : 'mode-btn'} 
                onClick={() => setProfileMode('view')}
              >
                View Profile
              </button>
              <button 
                className={profileMode === 'edit' ? 'mode-btn active' : 'mode-btn'} 
                onClick={() => setProfileMode('edit')}
              >
                Edit Profile
              </button>
            </div>
            
            {profileMode === 'view' ? (
              <div className="profile-view">
                <div className="profile-header">
                  <div className="profile-picture-large">
                    {profileImageUrl ? (
                      <img src={profileImageUrl} alt="Profile" />
                    ) : previewUrl ? (
                      <img src={previewUrl} alt="Profile Preview" />
                    ) : (
                      <div className="profile-placeholder">
                        <i className="fas fa-user"></i>
                      </div>
                    )}
                  </div>
                  <div className="profile-name-email">
                    <h3>{profileData.name}</h3>
                    <p>{profileData.email}</p>
                  </div>
                </div>
                
                <div className="profile-details">
                  <div className="profile-detail-item">
                    <h4>Personal Information</h4>
                    <p><strong>Age:</strong> {profileData.age || 'Not specified'}</p>
                    <p><strong>Gender:</strong> {profileData.gender ? profileData.gender.charAt(0).toUpperCase() + profileData.gender.slice(1) : 'Not specified'}</p>
                  </div>
                  
                  <div className="profile-detail-item">
                    <h4>Yoga Experience</h4>
                    <p><strong>Level:</strong> {profileData.experience ? profileData.experience.charAt(0).toUpperCase() + profileData.experience.slice(1) : 'Not specified'}</p>
                  </div>
                  
                  <div className="profile-detail-item">
                    <h4>Health Conditions</h4>
                    <p>{profileData.healthConditions || 'None specified'}</p>
                  </div>
                  
                  <div className="profile-detail-item">
                    <h4>Yoga Goals</h4>
                    <p>{profileData.goal || 'None specified'}</p>
                  </div>
                  
                  <div className="profile-detail-item">
                    <h4>Preferences</h4>
                    <p>{profileData.preferences || 'None specified'}</p>
                  </div>
                  
                  <button 
                    className="edit-profile-btn" 
                    onClick={() => setProfileMode('edit')}
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleProfileUpdate}>
                <div className="profile-picture-section">
                  <div className="profile-picture">
                    {previewUrl ? (
                      <img src={previewUrl} alt="Profile Preview" />
                    ) : profileImageUrl ? (
                      <img src={profileImageUrl} alt="Profile" />
                    ) : (
                      <div className="profile-placeholder">
                        <i className="fas fa-user"></i>
                      </div>
                    )}
                  </div>
                  <div className="profile-picture-upload">
                    <label htmlFor="profile-picture">Upload Profile Picture</label>
                    <input 
                      type="file" 
                      id="profile-picture" 
                      accept="image/*"
                      onChange={handlePictureChange}
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={profileData.name}
                    onChange={handleProfileChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleProfileChange}
                    required
                    disabled
                  />
                  <small>Email cannot be changed</small>
                </div>
                
                <div className="form-group">
                  <label htmlFor="age">Age</label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    value={profileData.age}
                    onChange={handleProfileChange}
                    min="18"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="gender">Gender</label>
                  <select
                    id="gender"
                    name="gender"
                    value={profileData.gender}
                    onChange={handleProfileChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="experience">Yoga Experience</label>
                  <select
                    id="experience"
                    name="experience"
                    value={profileData.experience}
                    onChange={handleProfileChange}
                  >
                    <option value="">Select Experience Level</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="healthConditions">Health Conditions</label>
                  <textarea
                    id="healthConditions"
                    name="healthConditions"
                    value={profileData.healthConditions}
                    onChange={handleProfileChange}
                    rows="3"
                    placeholder="List any health conditions or injuries"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="goal">Yoga Goals</label>
                  <textarea
                    id="goal"
                    name="goal"
                    value={profileData.goal}
                    onChange={handleProfileChange}
                    rows="3"
                    placeholder="What are your yoga goals?"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="preferences">Preferences</label>
                  <textarea
                    id="preferences"
                    name="preferences"
                    value={profileData.preferences}
                    onChange={handleProfileChange}
                    rows="3"
                    placeholder="Any preferences for your yoga practice?"
                  />
                </div>
                
                <button type="submit" className="submit-btn">Update Profile</button>
              </form>
            )}
          </div>
        )}
        
        {activeTab === 'booking' && (
          <div className="classes-section">
            <h2>Book a Yoga Class</h2>
            
            {classBookingSuccess && (
              <div className="success-message">Class booked successfully!</div>
            )}
            
            {classBookingError && (
              <div className="error-message">{classBookingError}</div>
            )}
            
            <div className="trainer-filter">
              <label htmlFor="trainerFilter">Select Trainer:</label>
              <select
                id="trainerFilter"
                value={selectedTrainerFilter}
                onChange={handleTrainerFilterChange}
                className="trainer-select"
              >
                <option value="">All Trainers</option>
                {trainers.map(trainer => (
                  <option key={trainer._id} value={trainer._id}>
                    {trainer.name} - {trainer.specialization}
                  </option>
                ))}
              </select>
            </div>
            
            {filteredClasses.length === 0 ? (
              <p>No classes available for the selected trainer.</p>
            ) : (
              <>
                <div className="classes-list">
                  {filteredClasses.map(yogaClass => {
                    // Calculate capacity percentage
                    const bookedCount = classBookingCounts[yogaClass._id] || 0;
                    const capacityPercentage = (bookedCount / yogaClass.capacity) * 100;
                    const isFull = bookedCount >= yogaClass.capacity;
                    const isAlmostFull = capacityPercentage >= 75 && !isFull;
                    const isSelected = selectedClassId === yogaClass._id;
                    
                    return (
                      <div 
                        key={yogaClass._id} 
                        className={`class-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => !isFull && handleClassSelection(yogaClass._id)}
                      >
                        <div className="class-header">
                          <h3>{yogaClass.title}</h3>
                          <span className={`class-type ${yogaClass.sessionType}`}>
                            {yogaClass.sessionType === 'online' ? 'Online (Zoom)' : 'In-Person'}
                          </span>
                        </div>
                        <div className="class-details">
                          <p><strong>Trainer:</strong> {yogaClass.trainer.name}</p>
                          <p><strong>Specialization:</strong> {yogaClass.trainer.specialization}</p>
                          <p><strong>Date:</strong> {new Date(yogaClass.date).toLocaleDateString()}</p>
                          <p><strong>Time:</strong> {yogaClass.startTime} - {yogaClass.endTime}</p>
                          <p><strong>Description:</strong> {yogaClass.description}</p>
                          
                          <div className="capacity-indicator">
                            <span className="capacity-text">
                              {bookedCount}/{yogaClass.capacity}
                            </span>
                            <div className="capacity-bar">
                              <div 
                                className={`capacity-fill ${isAlmostFull ? 'almost-full' : ''} ${isFull ? 'full' : ''}`} 
                                style={{ width: `${Math.min(capacityPercentage, 100)}%` }}
                              ></div>
                            </div>
                            <span className="capacity-text">
                              {isFull ? 'Full' : `${yogaClass.capacity - bookedCount} spots left`}
                            </span>
                          </div>
                          
                          {isFull && (
                            <div className="full-message">This class is full</div>
                          )}
                          
                          {isSelected && !isFull && (
                            <div className="selected-message">Class selected</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {selectedClassId && (
                  <div className="booking-action">
                    <div className="date-time-booking">
                      <div className="date-booking">
                        <label htmlFor="bookingDate">Select Booking Date:</label>
                        <input
                          type="date"
                          id="bookingDate"
                          value={bookingDate}
                          onChange={handleBookingDateChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="date-select"
                          required
                        />
                      </div>
                      
                      <div className="time-booking">
                        <label htmlFor="bookingTime">Select Booking Time:</label>
                        <input
                          type="time"
                          id="bookingTime"
                          value={bookingTime}
                          onChange={handleBookingTimeChange}
                          className="time-select"
                          required
                        />
                      </div>
                    </div>
                    
                    <button 
                      className="book-selected-btn"
                      onClick={handleBookSelectedClass}
                    >
                      Book Selected Class
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
        
        {activeTab === 'my-bookings' && (
          <div className="bookings-section">
            <h2>My Bookings</h2>
            
            {cancelSuccess && (
              <div className="success-message">{cancelSuccess}</div>
            )}
            
            {cancelError && (
              <div className="error-message">{cancelError}</div>
            )}
            
            {userBookings.length === 0 ? (
              <p>You don't have any bookings yet.</p>
            ) : (
              <div className="bookings-list">
                {userBookings.map(booking => (
                  <div key={booking._id} className="booking-card">
                    <div className="booking-header">
                      <h3>Class with {booking.trainer.name}</h3>
                      <span className={`booking-status ${booking.status.toLowerCase()}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="booking-details">
                      <p><strong>Date:</strong> {booking.date ? new Date(booking.date).toLocaleDateString() : 'Not specified'}</p>
                      <p><strong>Time:</strong> {booking.time || 'Not specified'}</p>
                      <p><strong>Type:</strong> {booking.classType === 'online' ? 'Online (Zoom)' : 'In-Person'}</p>
                      {booking.classType === 'online' && booking.status === 'Confirmed' && booking.zoomLink && (
                        <p>
                          <strong>Zoom Link:</strong> 
                          <a 
                            href={booking.zoomLink} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="zoom-link"
                          >
                            Join Zoom Meeting
                          </a>
                        </p>
                      )}
                      {booking.class && (
                        <p><strong>Class:</strong> {booking.class.title}</p>
                      )}
                    </div>
                    {booking.status !== 'Cancelled' && (
                      <div className="booking-actions">
                        <button 
                          className="cancel-btn" 
                          onClick={() => handleCancelBooking(booking._id)}
                        >
                          Cancel Booking
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;
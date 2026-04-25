import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [visitors, setVisitors] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    purpose: '',
    host: '',
    entryTime: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.purpose.trim()) newErrors.purpose = 'Purpose is required';
    if (!formData.host.trim()) newErrors.host = 'Host name is required';
    if (!formData.entryTime) newErrors.entryTime = 'Entry time is required';
    
    // Prevent invalid phone number input - exactly 10 digits
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Valid 10-digit phone number required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Restrict phone field to numbers only
    if (name === 'phone' && value !== '' && !/^\d+$/.test(value)) {
      return;
    }
    // Limit phone to 10 digits
    if (name === 'phone' && value.length > 10) {
      return;
    }
    
    setFormData({ ...formData, [name]: value });
    
    // Clear error for the field dynamically
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleGeneratePass = (e) => {
    e.preventDefault();
    if (validate()) {
      const newVisitor = {
        id: Date.now(),
        ...formData,
        status: 'Inside'
      };
      // Visitor entry dynamically added without reload
      setVisitors([newVisitor, ...visitors]);
      
      // Reset form
      setFormData({
        name: '',
        purpose: '',
        host: '',
        entryTime: '',
        phone: ''
      });
      setErrors({});
    }
  };

  const handleExit = (id) => {
    setVisitors(visitors.map(visitor => 
      visitor.id === id ? { ...visitor, status: 'Exited' } : visitor
    ));
  };

  return (
    <div className="app-container">
      <header className="page-header">
        <h1>Visitor Gate Pass System</h1>
      </header>

      <main className="main-content">
        <div className="layout-grid">
          
          {/* Form Side */}
          <section className="glass-panel form-section">
            <div className="panel-header">
              <h2>New Registration</h2>
            </div>
            
            <form onSubmit={handleGeneratePass} noValidate>
              <div className="form-group">
                <label>Visitor Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? 'has-error' : ''}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? 'has-error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>Purpose of Visit</label>
                <input
                  type="text"
                  name="purpose"
                  placeholder="e.g. Meeting, Interview"
                  value={formData.purpose}
                  onChange={handleInputChange}
                  className={errors.purpose ? 'has-error' : ''}
                />
                {errors.purpose && <span className="error-text">{errors.purpose}</span>}
              </div>

              <div className="form-group">
                <label>Person to Meet</label>
                <input
                  type="text"
                  name="host"
                  placeholder="Host name"
                  value={formData.host}
                  onChange={handleInputChange}
                  className={errors.host ? 'has-error' : ''}
                />
                {errors.host && <span className="error-text">{errors.host}</span>}
              </div>

              <div className="form-group">
                <label>Entry Time</label>
                <input
                  type="time"
                  name="entryTime"
                  value={formData.entryTime}
                  onChange={handleInputChange}
                  className={errors.entryTime ? 'has-error' : ''}
                />
                {errors.entryTime && <span className="error-text">{errors.entryTime}</span>}
              </div>

              <button type="submit" className="submit-btn primary-btn">
                Generate Gate Pass
              </button>
            </form>
          </section>

          {/* Log Side */}
          <section className="glass-panel log-section">
            <div className="panel-header">
              <h2>Visitor Log</h2>
            </div>
            
            <div className="visitor-list">
              {visitors.length === 0 ? (
                <div className="empty-state">
                  <p>No visitors registered today.</p>
                </div>
              ) : (
                visitors.map((visitor) => (
                  <div 
                    key={visitor.id} 
                    className={`visitor-card ${visitor.status.toLowerCase()}`}
                  >
                    <div className="card-header">
                      <div className="user-info">
                        <div className="avatar-placeholder">
                          {visitor.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3>{visitor.name}</h3>
                          <p className="visit-purpose">{visitor.purpose}</p>
                        </div>
                      </div>
                      <span className={`status-badge ${visitor.status.toLowerCase()}`}>
                        {visitor.status}
                      </span>
                    </div>
                    
                    <div className="card-details">
                      <div className="detail-item">
                        <span>Host: {visitor.host}</span>
                      </div>
                      <div className="detail-item">
                        <span>Entry: {visitor.entryTime}</span>
                      </div>
                    </div>
                    
                    <div className="card-actions">
                      {visitor.status === 'Inside' ? (
                        <button 
                          className="exit-btn" 
                          onClick={() => handleExit(visitor.id)}
                        >
                          Mark Exit
                        </button>
                      ) : (
                        <span className="exited-text">Visitor has exited</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;

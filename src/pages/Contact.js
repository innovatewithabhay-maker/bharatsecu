import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your enquiry! We will contact you soon.');
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: "fa-phone",
      title: "Phone",
      detail: "+91 8123669142",
      subtitle: "Call us anytime",
      link: "tel:+918123669142"
    },
    {
      icon: "fa-whatsapp",
      title: "WhatsApp", 
      detail: "+91 8123669142",
      subtitle: "Message us directly",
      link: "https://wa.me/918123669142"
    },
    {
      icon: "fa-envelope",
      title: "Email",
      detail: "info@bharatsecurity.com",
      subtitle: "Send us an email",
      link: "mailto:info@bharatsecurity.com"
    },
    {
      icon: "fa-map-marker-alt",
      title: "Address", 
      detail: "Shop No 30L, Rama Equator, Near Morawadi Chowk, Pimpri-411018",
      subtitle: "Visit our office",
      link: "https://maps.google.com/?q=Shop+No+30L+Rama+Equator+Near+Morawadi+Chowk+Pimpri+411018"
    },
    {
      icon: "fa-clock",
      title: "Business Hours",
      detail: "Open until 10:00 PM",
      subtitle: "Today's timing"
    }
  ];

  const handleContactClick = (link) => {
    if (link) {
      window.open(link, '_blank');
    }
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <h1>Contact Us</h1>
            <p>Get in touch for security solutions</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-main-section">
        <div className="container">
          <div className="contact-compact-grid">
            {/* Contact Info */}
            <div className="contact-info-side">
              <h3>Get In Touch</h3>
              <div className="contact-info-cards">
                {contactInfo.map((item, index) => (
                  <div 
                    key={index} 
                    className={`contact-info-card ${item.link ? 'clickable' : ''}`}
                    onClick={() => handleContactClick(item.link)}
                  >
                    <div className="contact-icon">
                      <i className={`fas ${item.icon}`}></i>
                    </div>
                    <div className="contact-details">
                      <h4>{item.title}</h4>
                      <p className="detail">{item.detail}</p>
                      <p className="subtitle">{item.subtitle}</p>
                    </div>
                    {item.link && (
                      <div className="contact-arrow">
                        <i className="fas fa-chevron-right"></i>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="quick-action">
                <a href="tel:+918123669142" className="btn gold">
                  <i className="fas fa-phone"></i>
                  Call Now
                </a>
                <a href="https://wa.me/918123669142" className="btn secondary" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-whatsapp"></i>
                  WhatsApp
                </a>
              </div>

              {/* Social Links */}
              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="#" className="social-link">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-side">
              <h3>Send Enquiry</h3>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <div className="input-with-icon">
                    <i className="fas fa-user"></i>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-with-icon">
                    <i className="fas fa-phone"></i>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-with-icon">
                    <i className="fas fa-envelope"></i>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-with-icon">
                    <i className="fas fa-shield-alt"></i>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Service</option>
                      <option value="office">Office Security</option>
                      <option value="warehouse">Warehouse Security</option>
                      <option value="school">School Security</option>
                      <option value="residential">Residential Security</option>
                      <option value="event">Event Security</option>
                      <option value="emergency">Emergency Security</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-with-icon textarea-icon">
                    <i className="fas fa-comment"></i>
                    <textarea
                      name="message"
                      placeholder="Tell us about your security requirement"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                </div>
                <button type="submit" className="btn gold full-width">
                  <i className="fas fa-paper-plane"></i>
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h3>Our Location</h3>
          <div className="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.264635819971!2d73.8067435758874!3d18.563253982539438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf66efd34d33%3A0x1c38e63b8f1b3b0f!2sMorwadi%20Chowk%2C%20Pimpri%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%" 
              height="300" 
              style={{border:0, borderRadius: '12px'}} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Bharat Security Services Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
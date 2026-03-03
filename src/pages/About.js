import React from 'react';
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div className="hero-badge">Since 1996</div>
            <h1>Bharat Security Services</h1>
            <p className="hero-subtitle">29+ Years of Trust & Excellence in Security Solutions</p>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="number">29+</span>
                <span className="label">Years</span>
              </div>
              <div className="hero-stat">
                <span className="number">500+</span>
                <span className="label">Personnel</span>
              </div>
              <div className="hero-stat">
                <span className="number">200+</span>
                <span className="label">Clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <div className="section-tag">Our Story</div>
              <h2>Building Trust Since 1996</h2>
              <div className="story-text">
                <p>
                  Founded by <span className="highlight">Sudhir Kumar Mishra</span>, Bharat Security Services started as a small security agency with a big vision. Today, we stand as Pune's most trusted security partner.
                </p>
                <p>
                  For over <span className="highlight">29 years</span>, we are protected businesses, institutions, and homes across Pune. Our journey from a local service to a comprehensive security solutions provider reflects our unwavering commitment to safety and excellence.
                </p>
                <p>
                  Located at <span className="highlight">Shop No 30L, Rama Equator, Near Morawadi Chowk, Pimpri</span>, we continue to serve with the same dedication that has defined us since day one.
                </p>
              </div>
              
              <div className="achievement-cards">
                <div className="achievement-card">
                  <div className="achievement-icon"><i className="fas fa-shield-alt"></i></div>
                  <div className="achievement-content">
                    <h4>Verified Personnel</h4>
                    <p>Background checked & trained professionals</p>
                  </div>
                </div>
                <div className="achievement-card">
                  <div className="achievement-icon"><i className="fas fa-bolt"></i></div>
                  <div className="achievement-content">
                    <h4>24/7 Support</h4>
                    <p>Round-the-clock security monitoring</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="story-visual">
              <div className="image-container">
                <img 
                  src="https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-4cq9fl95bv.jpg" 
                  alt="Professional Security Team" 
                />
                <div className="image-overlay">
                  <div className="overlay-text">Trusted Security Partner</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="mv-section">
        <div className="container">
          <div className="mv-cards">
            <div className="mv-card mission">
              <div className="card-header">
                <div className="card-icon"><i className="fas fa-bullseye"></i></div>
                <h3>Our Mission</h3>
              </div>
              <p>To provide reliable security solutions that ensure complete safety through trained personnel and advanced security protocols for peace of mind.</p>
            </div>
            
            <div className="mv-card vision">
              <div className="card-header">
                <div className="card-icon"><i className="fas fa-rocket"></i></div>
                <h3>Our Vision</h3>
              </div>
              <p>To be Pune's most trusted security partner, recognized for unwavering commitment and excellence in protecting people and property.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Info */}
      <section className="business-section">
        <div className="container">
          <div className="section-tag">Business Details</div>
          <h2>Company Information</h2>
          
          <div className="business-grid">
            <div className="info-card">
              <div className="info-header">
                <div className="info-icon"><i className="fas fa-building"></i></div>
                <h4>Business Details</h4>
              </div>
              <div className="info-content">
                <div className="info-item">
                  <span className="label">Established</span>
                  <span className="value">1996</span>
                </div>
                <div className="info-item">
                  <span className="label">Owner</span>
                  <span className="value">Sudhir Kumar Mishra</span>
                </div>
                <div className="info-item">
                  <span className="label">GSTIN</span>
                  <span className="value">27AVDPM8339E2ZE</span>
                </div>
                <div className="info-item">
                  <span className="label">Employees</span>
                  <span className="value">100-500</span>
                </div>
              </div>
            </div>
            
            <div className="info-card contact">
              <div className="info-header">
                <div className="info-icon"><i className="fas fa-phone-alt"></i></div>
                <h4>Get In Touch</h4>
              </div>
              <div className="info-content">
                <div className="contact-item">
                  <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
                  <div className="contact-detail">
                    <div className="contact-label">Address</div>
                    <div className="contact-value">Near Morawadi Chowk, Pimpri, Pune</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon"><i className="fas fa-mobile-alt"></i></div>
                  <div className="contact-detail">
                    <div className="contact-label">Phone</div>
                    <div className="contact-value highlight">+91 8123669142</div>
                  </div>
                </div>
                {/* <button className="btn gold full-width">
                  <span>View Digital Catalogue</span>
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
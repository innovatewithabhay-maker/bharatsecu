import React from 'react';
import { useNavigate } from 'react-router-dom';
import "./Services.css";

const Services = () => {
  const navigate = useNavigate();

  const handleGetQuote = (serviceTitle) => {
    // Redirect to contact page with service pre-selected
    navigate('/contact', { 
      state: { 
        selectedService: serviceTitle,
        source: 'services-page'
      }
    });
  };

  const handleCallNow = () => {
    window.open('tel:+918123669142', '_self');
  };

  const services = [
    {
      id: 1,
      icon: "fas fa-building",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Corporate Office Security",
      description: "Professional security for offices, IT parks with access control and surveillance.",
      moq: "Minimum 1 Month"
    },
    {
      id: 2,
      icon: "fas fa-warehouse",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Warehouse Security",
      description: "Complete protection for storage facilities with systematic patrolling.",
      moq: "Minimum 1 Month"
    },
    {
      id: 3,
      icon: "fas fa-graduation-cap",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "School Security",
      description: "Child-safe security protocols for educational institutions.",
      moq: "Minimum 1 Month"
    },
    {
      id: 4,
      icon: "fas fa-home",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Residential Security",
      description: "Security solutions for apartments and gated communities.",
      moq: "Minimum 1 Month"
    },
    {
      id: 5,
      icon: "fas fa-university",
      image: "https://images.unsplash.com/photo-1550565118-3a14e8d0386f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Banking Security",
      description: "Specialized security for ATM centers and banking facilities.",
      moq: "Minimum 1 Month"
    },
    {
      id: 6,
      icon: "fas fa-calendar-alt",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Event Security",
      description: "Crowd control and security for events and gatherings.",
      moq: "Per Event Basis"
    },
    {
      id: 7,
      icon: "fas fa-hospital",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Hospital Security",
      description: "Security services for healthcare facilities and hospitals.",
      moq: "Minimum 1 Month"
    },
    {
      id: 8,
      icon: "fas fa-exclamation-triangle",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Emergency Security",
      description: "Immediate security response for emergency situations.",
      moq: "24/7 Available"
    },
    {
      id: 9,
      icon: "fas fa-user-shield",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Executive Protection",
      description: "Personal protection for executives and VIP individuals.",
      moq: "Custom Packages"
    },
    {
      id: 10,
      icon: "fas fa-shield-alt",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&fit=crop",
      title: "Armed Security",
      description: "Licensed armed personnel for high-risk environments.",
      moq: "Special License Required"
    }
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-content">
            <h1>Our Security Services</h1>
            <p>Comprehensive protection solutions across Pune with 29+ years of trusted service</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="container">
          <div className="services-compact-grid">
            {services.map(service => (
              <div key={service.id} className="service-compact-card">
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                  <div className="service-icon">
                    <i className={service.icon}></i>
                  </div>
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-meta">
                    <span className="moq">{service.moq}</span>
                    <button 
                      className="btn-small"
                      onClick={() => handleGetQuote(service.title)}
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="quick-contact">
        <div className="container">
          <div className="contact-compact">
            <h3>Need Professional Security Services?</h3>
            <p>Get a customized security solution for your specific needs</p>
            <div className="contact-actions">
              <button className="btn gold"> 
                {/* onClick={handleCallNow} */}
                <i className="fas fa-phone"></i> Call +91 8123669142
              </button>
              <button 
                className="btn secondary" 
                onClick={() => navigate('/contact')}
              >
                <i className="fas fa-file-alt"></i> Get Free Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
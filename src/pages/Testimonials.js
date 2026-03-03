import React from 'react';
import "./pages.css"

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Sharma",
      position: "Warehouse Owner",
      company: "Sharma Logistics",
      rating: 5,
      text: "Bharat Security Services has been protecting our warehouse for over 5 years. Their team is professional, reliable, and always responsive to our security needs.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 2,
      name: "Priya Patel",
      position: "Office Manager",
      company: "Tech Solutions Pvt Ltd",
      rating: 5,
      text: "Excellent service for our corporate office. The security personnel are well-trained, courteous, and maintain excellent access control.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 3,
      name: "Amit Kumar",
      position: "School Principal",
      company: "Delhi Public School",
      rating: 5,
      text: "The security team for our school is exceptional. They understand child safety protocols and maintain a safe environment for our students.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 4,
      name: "Sanjay Mehta",
      position: "Resident Welfare President",
      company: "Green Valley Apartments",
      rating: 4,
      text: "Professional service for our residential complex. Regular patrols and quick response to any security concerns. Highly recommended.",
      image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ];

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="testimonials-page">
      {/* Hero Section */}
      <section className="testimonials-hero">
        <div className="container">
          <div className="testimonials-hero-content">
            <h1>Client Testimonials</h1>
            <p>What Our Clients Say About Our Services</p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="testimonials-grid-section">
        <div className="container">
          <div className="testimonials-compact-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="client-image">
                    <img src={testimonial.image} alt={testimonial.name} />
                  </div>
                  <div className="client-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.position}</p>
                    <p className="company">{testimonial.company}</p>
                  </div>
                </div>
                <div className="testimonial-rating">
                  <span className="stars">{renderStars(testimonial.rating)}</span>
                </div>
                <div className="testimonial-text">
                  <p>"{testimonial.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="rating-summary">
        <div className="container">
          <div className="summary-content">
            <h3>4.8 ★ Overall Rating</h3>
            <p>Based on 27+ client reviews</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
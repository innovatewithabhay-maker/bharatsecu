import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: "We have been using Bharat Security Services for our corporate office for over 5 years. Their guards are professional, punctual, and well-trained. The management is responsive to our needs and quick to address any concerns.",
      author: "Rajesh Kumar, Corporate Office Manager",
      stars: 5
    },
    {
      text: "The security team provided for our warehouse has been exceptional. They are vigilant and professional. We've seen a significant improvement in security since partnering with Bharat Security Services.",
      author: "Priya Sharma, Warehouse Owner",
      stars: 5
    },
    {
      text: "Their emergency response team was deployed quickly when we needed additional security for a corporate event. The service was professional and efficient. Highly recommended!",
      author: "Anil Patel, Event Manager",
      stars: 5
    }
  ];

  const galleryImages = [
    {
      id: 1,
      src: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-z7nyd9gnw4.jpg?imwidth=463.3333333333333",
      alt: "Security Team"
    },
    {
      id: 2,
      src: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-4cq9fl95bv.jpg?imwidth=310.6666666666667",
      alt: "Event Security"
    },
    {
      id: 3,
      src: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-i0pe5n6n3c.jpg?imwidth=310.6666666666667",
      alt: "Corporate Security"
    },
    {
      id: 4,
      src: "https://content.jdmagicbox.com/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-atm-i10o9gsen1.jpg?imwidth=310.6666666666667",
      alt: "Industrial Security"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will contact you shortly.');
    e.target.reset();
  };

  const renderStars = (count) => {
    return Array.from({ length: count }, (_, i) => (
      <i key={i} className="fas fa-star"></i>
    ));
  };

  return (
    <>
      {/* <Header /> */}
      <Hero />
      
      {/* WhatsApp Float Button */}
      <a 
        href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20your%20security%20services" 
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <i className="fab fa-whatsapp"></i>
      </a>

      {/* Highlights Section */}
      <section className="highlights">
        <div className="container">
          <div className="highlight-cards">
            <div className="highlight-card">
              <div className="highlight-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Verified Personnel</h3>
              <p>All our security guards are thoroughly verified and trained</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>24/7 Service</h3>
              <p>Round-the-clock security solutions for your peace of mind</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">
                <i className="fas fa-award"></i>
              </div>
              <h3>Certified Company</h3>
              <p>Licensed and certified security service provider</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>Quick Response</h3>
              <p>Emergency response team available 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-title">
            <h2>About Us</h2>
            <p>With over 25 years of experience, we are Pune's trusted security partner</p>
          </div>
          <div className="about-content">
            <div className="about-text">
              <h3>Your Trusted Security Partner Since 1996</h3>
              <p>Bharat Security Services has been a leading name in the security industry in Pune since 1996. We specialize in providing comprehensive security solutions tailored to meet the unique needs of our clients across various sectors.</p>
              <p>Our mission is to ensure safety, security, and peace of mind for our clients through professional security services, well-trained personnel, and cutting-edge security strategies.</p>
              
              <div className="about-features">
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <span>Licensed & Insured</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <span>Background Verified Guards</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <span>24/7 Customer Support</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <span>Customized Security Plans</span>
                </div>
              </div>
              
              <a href="#contact" className="btn">Contact Us Today</a>
            </div>
            <div className="about-image">
              <img src="https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-i0pe5n6n3c.jpg?imwidth=310.6666666666667" alt="Security Team" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Comprehensive security solutions tailored to your specific needs</p>
          </div>
          <div className="service-cards">
            <div className="service-card">
              <div className="service-content">
                <h3>Corporate Security</h3>
                <p>Professional security services for offices, IT parks, and commercial establishments with access control and surveillance.</p>
                <a href="#contact" className="btn">Request Service</a>
              </div>
            </div>
            <div className="service-card">
              <div className="service-content">
                <h3>Warehouse Security</h3>
                <p>24/7 protection for warehouses, godowns, and storage facilities with trained personnel and monitoring systems.</p>
                <a href="#contact" className="btn">Request Service</a>
              </div>
            </div>
            <div className="service-card">
              <div className="service-content">
                <h3>Residential Security</h3>
                <p>Security solutions for residential complexes, apartments, and gated communities with access management.</p>
                <a href="#contact" className="btn">Request Service</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery" id="gallery">
        <div className="container">
          <div className="section-title">
            <h2>Our Gallery</h2>
            <p>Take a look at our security services in action</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <div key={image.id} className="gallery-item">
                <img src={image.src} alt={image.alt} />
                <div className="gallery-overlay">
                  <i className="fas fa-search-plus"></i>
                </div>
              </div>
            ))}
          </div>
          <div className="gallery-btn">
            <a href="/gallery" className="btn btn-secondary">
              View Full Gallery <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose" id="why-choose">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Us</h2>
            <p>Discover what makes Bharat Security Services the preferred choice</p>
          </div>
          <div className="features-grid">
            <div className="feature-box">
              <i className="fas fa-user-shield"></i>
              <h3>Trained Professionals</h3>
              <p>Our security personnel undergo rigorous training and background verification.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-history"></i>
              <h3>25+ Years Experience</h3>
              <p>With over two decades in the industry, we understand security needs better.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-cogs"></i>
              <h3>Customized Solutions</h3>
              <p>We tailor our security services to meet your specific requirements.</p>
            </div>
            <div className="feature-box">
              <i className="fas fa-headset"></i>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer support and emergency response teams.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials" id="testimonials">
        <div className="container">
          <div className="section-title">
            <h2>Client Testimonials</h2>
            <p>What our valued clients say about our services</p>
          </div>
          <div className="testimonial-slider">
            <div 
              className="testimonial-track" 
              style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-slide">
                  <div className="testimonial-card">
                    <div className="testimonial-stars">
                      {renderStars(testimonial.stars)}
                    </div>
                    <p className="testimonial-text">{testimonial.text}</p>
                    <p className="testimonial-author">– {testimonial.author}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="testimonial-nav">
              {testimonials.map((_, index) => (
                <div
                  key={index}
                  className={`testimonial-dot ${index === currentTestimonial ? 'active' : ''}`}
                  onClick={() => setCurrentTestimonial(index)}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="section-title">
            <h2>Contact Us</h2>
            <p>Get in touch for a free security consultation</p>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-text">
                    <h4>Address</h4>
                    <p>Near Morawadi Chowk, Pimpri, Pune, Maharashtra</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div className="contact-text">
                    <h4>Phone</h4>
                    <p>+91-XXXXXXXXXX</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="contact-text">
                    <h4>Email</h4>
                    <p>info@bharatsecurity.in</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <div className="contact-text">
                    <h4>WhatsApp</h4>
                    <p>+91-9876543210</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="contact-text">
                    <h4>Working Hours</h4>
                    <p>24/7 Service Available</p>
                  </div>
                </div>
              </div>
              <div className="map">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.731665510929!2d73.80685931489406!3d18.627733987352472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9cbe0733e69%3A0x9e32e68ce3b8e6f1!2sPimpri%2C%20Pimpri-Chinchwad%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1647856787897!5m2!1sen!2sin" 
                  allowFullScreen 
                  loading="lazy"
                  title="Bharat Security Services Location"
                ></iframe>
              </div>
            </div>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" className="form-control" placeholder="Your Phone" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service Interested In</label>
                  <select id="service" className="form-control" required>
                    <option value="">Select a Service</option>
                    <option value="corporate">Corporate Security</option>
                    <option value="warehouse">Warehouse Security</option>
                    <option value="residential">Residential Security</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" className="form-control" placeholder="Your Message" required></textarea>
                </div>
                <button type="submit" className="btn">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      
    </>
  );
};

export default Home;
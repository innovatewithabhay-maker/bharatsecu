import React from 'react'

const Footer = () => {
  return (
    <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>Bharat Security Services</h3>
              <p>Trusted security solutions since 1996, protecting businesses, homes, and assets across Pune with professional and reliable security personnel.</p>
              <div className="social-links">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#why-choose">Why Choose Us</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Our Services</h3>
              <ul className="footer-links">
                <li><a href="#services">Corporate Security</a></li>
                <li><a href="#services">Warehouse Security</a></li>
                <li><a href="#services">Residential Security</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Contact Info</h3>
              <ul className="footer-links">
                <li><i className="fas fa-map-marker-alt"></i> Near Morawadi Chowk, Pimpri, Pune</li>
                <li><i className="fas fa-phone-alt"></i> +91-XXXXXXXXXX</li>
                <li><i className="fas fa-envelope"></i> info@bharatsecurity.in</li>
                <li><i className="fab fa-whatsapp"></i> +91-9876543210</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>Copyright © 2025 Bharat Security Services | Designed by DigitalPriorities</p>
          </div>
        </div>
      </footer>
  )
}

export default Footer

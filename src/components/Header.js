import React, { useState, useEffect } from 'react';
import logo from "../assets/logo1.png"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header id="header" className={isScrolled ? 'scrolled' : ''}>
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <div style={{ 
              width: '50px', 
              height: '50px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              marginRight: '10px', 
              borderRadius: '4px' 
            }}>
              {/* Replace with your actual logo */}
                <img 
                    src={logo} 
                    alt="Bharat Security Services Logo" 
                    width="64" 
                    height="64" 
                    style={{borderRadius: '8px', objectFit: 'cover'}} 
                    />
            </div>
            <h1>Bharat <span>Security Services</span></h1>
          </div>
          
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="/" onClick={closeMenu}>Home</a></li>
            <li><a href="/about" onClick={closeMenu}>About</a></li>
            <li><a href="/services" onClick={closeMenu}>Services</a></li>
            <li><a href="/gallery" onClick={closeMenu}>Gallery</a></li>
            <li><a href="/testimonials" onClick={closeMenu}>Testimonials</a></li>
            <li><a href="/contact" onClick={closeMenu}>Contact</a></li>
          </ul>
          
          <div className="menu-toggle" onClick={toggleMenu}>
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </div>
        </nav>
      </div>

      <style jsx>{`
        header {
          background-color: rgba(30, 58, 95, 0.95);
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        header.scrolled {
          background-color: var(--primary);
          padding: 10px 0;
        }
        
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 0;
        }
        
        .logo {
          display: flex;
          align-items: center;
        }
        
        .logo h1 {
          font-size: 1.4rem;
          color: white;
        }
        
        .logo span {
          color: var(--secondary);
        }
        
        .nav-links {
          display: flex;
          list-style: none;
        }
        
        .nav-links li {
          margin-left: 30px;
        }
        
        .nav-links a {
          text-decoration: none;
          color: white;
          font-weight: 500;
          transition: color 0.3s ease;
          font-family: 'Montserrat', sans-serif;
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 0.5px;
        }
        
        .nav-links a:hover {
          color: var(--secondary);
        }
        
        .get-quote-btn {
          display: inline-block;
        }
        
        .menu-toggle {
          display: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: white;
        }
        
        @media (max-width: 768px) {
          .menu-toggle {
            display: block;
          }
          
          .nav-links {
            position: fixed;
            top: 80px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 80px);
            background: #1e3a5fc9;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            padding-top: 50px;
            transition: left 0.3s ease;
            box-shadow: 0 5px 10px rgba(0,0,0,0.1);
          }
          
          .nav-links.active {
            left: 0;
          }
          
          .nav-links li {
            margin: 15px 0;
          }
          
          .get-quote-btn {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
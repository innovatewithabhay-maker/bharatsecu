import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-z7nyd9gnw4.jpg?imwidth=463.3333333333333",
      title: "Professional Security Solutions Since 1996",
      description: "Protecting businesses, homes, and assets across Pune with reliable and trained security personnel. Your safety is our priority."
    },
    {
      image: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-i0pe5n6n3c.jpg?imwidth=310.6666666666667",
      title: "Warehouse & Industrial Security",
      description: "24/7 protection for warehouses, godowns, and storage facilities with trained personnel and monitoring systems."
    },  
    {
      image: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-4cq9fl95bv.jpg?imwidth=310.6666666666667",
      title: "Residential Security Solutions",
      description: "Security services for residential complexes, apartments, and gated communities with access management."
    },   
    {
      image: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234790/IMG-20230506-WA0020_1_z0s92z.jpg",
      title: "Residential Security Solutions",
      description: "Security services for residential complexes, apartments, and gated communities with access management."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero" id="home">
      <div className="hero-slider">
        <div 
          className="hero-slides" 
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="hero-slide">
              <img src={slide.image} alt={slide.title} />
              <div className="hero-content">
                <h1>{slide.title}</h1>/images/
                <p>{slide.description}</p>
                <div className="hero-buttons">
                  <a href="#contact" className="btn">Get Free Quote</a>
                  <a href="#services" className="btn btn-secondary">Our Services</a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="slider-btn prev" onClick={prevSlide}>
          <i className="fas fa-chevron-left"></i>
        </button>
        <button className="slider-btn next" onClick={nextSlide}>
          <i className="fas fa-chevron-right"></i>
        </button>
        
        <div className="slider-nav">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            ></div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hero {
          height: 100vh;
          position: relative;
          overflow: hidden;
          margin-top: 0;
        }
        
        .hero-slider {
          height: 100%;
          position: relative;
        }
        
        .hero-slides {
          display: flex;
          height: 100vh;
          transition: transform 0.8s ease;
        }
        
        .hero-slide {
          min-width: 100%;
          height: 100%;
          position: relative;
        }
        
        .hero-slide::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: rgb(30 58 95 / 38%);
          z-index: 1;
        }
        
        .hero-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        
        .hero-content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: left;
          color: white;
          z-index: 2;
          width: 90%;
          max-width: 700px;
        }
        
        .hero h1 {
          font-size: 3.5rem;
          margin-bottom: 20px;
          line-height: 1.2;
        }
        
        .hero p {
          font-size: 1.2rem;
          margin-bottom: 30px;
          max-width: 600px;
        }
        
        .hero-buttons {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }
        
        .slider-nav {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          z-index: 3;
        }
        
        .slider-dot {
          width: 12px;
          height: 12px;
          background: rgba(255,255,255,0.5);
          border-radius: 50%;
          margin: 0 5px;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        
        .slider-dot.active {
          background: white;
        }
        
        .slider-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0,0,0,0.5);
          color: white;
          border: none;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          font-size: 1.2rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
          z-index: 3;
        }
        
        .slider-btn:hover {
          background: rgba(0,0,0,0.8);
        }
        
        .prev {
          left: 20px;
        }
        
        .next {
          right: 20px;
        }
        
        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.2rem;
          }
          
          .hero-buttons {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .hero-buttons .btn {
            width: 100%;
            max-width: 250px;
            text-align: center;
          }
          
          .slider-btn {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }
        }
        
        @media (max-width: 576px) {
          .hero h1 {
            font-size: 1.8rem;
          }
          
          .hero p {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
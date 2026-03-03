import React, { useState, useRef, useEffect } from 'react';
import "./pages.css"

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('photos');
  const [showFullGallery, setShowFullGallery] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loadedImages, setLoadedImages] = useState(new Set());
  const observerRef = useRef(null);

  const galleryImages = [
    {
      id: 1,
      src: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-z7nyd9gnw4.jpg",
      title: "Warehouse Security Team",
      category: "Industrial"
    },
    {
      id: 2,
      src: "https://content.jdmagicbox.com/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-atm-i10o9gsen1.jpg",
      title: "ATM Security",
      category: "Banking"
    },
    {
      id: 3,
      src: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-i0pe5n6n3c.jpg",
      title: "Corporate Security",
      category: "Commercial"
    },
    {
      id: 4,
      src: "https://content.jdmagicbox.com/v2/comp/pune/d8/020pxx20.xx20.180922110026.e2d8/catalogue/bharat-security-services-pimpri-pune-security-services-for-godown-4cq9fl95bv.jpg",
      title: "Event Security",
      category: "Events"
    },
    {
      id: 5,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234810/IMG_5359_hizset.jpg",
      title: "Security Training",
      category: "Training"
    },
    {
      id: 6,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234790/IMG-20230506-WA0020_1_z0s92z.jpg",
      title: "Emergency Response",
      category: "Emergency"
    },
    {
      id: 7,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234807/IMG_20210211_135940_1_qkxals.jpg",
      title: "Patrol Services",
      category: "Patrol"
    },
    {
      id: 8,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234797/20250424_175037_wpjn92.jpg",
      title: "Access Control",
      category: "Commercial"
    },
    {
      id: 9,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234790/IMG_20220210_224501_po7tmk.jpg",
      title: "CCTV Monitoring",
      category: "Technology"
    },
    {
      id: 10,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234789/IMG-20230527-WA0007_1_tlxp2p.jpg",
      title: "Security Assessment",
      category: "Consulting"
    },
    {
      id: 11,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234789/IMG-20230527-WA0011_ohis8o.jpg",
      title: "Mobile Patrol",
      category: "Patrol"
    },
    {
      id: 12,
      src: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764234812/IMG_20210211_112643_qjvibg.jpg",
      title: "",
      category: "Emergency"
    }
  ];

  const galleryVideos = [
    {
      id: 1,
      publicId: "VID-20250126-WA0011_nflynb",
      title: "Emergency Response Drill",
      category: "Emergency",
      thumbnail: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764235691/video3_j1ud2v.jpg"
    },
    {
      id: 2,
      publicId: "1705983883535927_rybm3u",
      title: "Event Security Management",
      category: "Events",
      thumbnail: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764235863/video1_oxutea.jpg"
    },
    {
      id: 3,
      publicId: "1101_1_bhmxje",
      title: "Event Security Management",
      category: "Events",
      thumbnail: "https://res.cloudinary.com/dmqie3tyb/image/upload/v1764235691/video1_cwju5z.jpg"
    }
  ];

  // Get Cloudinary video URL
  const getCloudinaryVideoUrl = (publicId) => {
    return `https://res.cloudinary.com/dmqie3tyb/video/upload/${publicId}.mp4`;
  };

  //videos
  const videoRefs = useRef([]);

  const handleVideoPlay = (index) => {
    videoRefs.current.forEach((video, i) => {
      if (video && i !== index) {
        video.pause();
      }
    });
  };



  // Lazy loading setup
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            const src = img.getAttribute('data-src');
            if (src) {
              img.src = src;
              img.removeAttribute('data-src');
            }
            observerRef.current.unobserve(img);
          }
        });
      },
      { rootMargin: '50px 0px', threshold: 0.1 }
    );

    const lazyImages = document.querySelectorAll('.lazy-image');
    lazyImages.forEach(img => observerRef.current.observe(img));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [activeTab, showFullGallery]);

  const handleImageLoad = (imageId) => {
    setLoadedImages(prev => new Set(prev).add(imageId));
  };

  const openImageModal = (image) => {
    setSelectedImage(image);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    if (!selectedImage) return;
    
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % galleryImages.length;
    } else {
      newIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    }
    
    setSelectedImage(galleryImages[newIndex]);
  };

  // Share functionality
  const shareOnWhatsApp = (image) => {
    const text = `Check out this security service: ${image.title}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text + ' ' + image.src)}`;
    window.open(url, '_blank');
  };

  // Get initial images (first 6) or all images for full gallery
  const displayedImages = showFullGallery ? galleryImages : galleryImages.slice(0, 6);

  return (
    <div className={`gallery-page ${showFullGallery ? 'full-gallery-open' : ''}`}>
      {/* Background Content that gets blurred when full gallery is open */}
      <div className={`background-content ${showFullGallery ? 'blurred' : ''}`}>
        {/* Hero Section */}
        <section className="gallery-hero">
          <div className="container">
            <div className="gallery-hero-content">
              <h1>OUR GALLERY</h1>
              <p>Security Operations in Action</p>
            </div>
          </div>
        </section>

        {/* Gallery Tabs */}
        <section className="gallery-tabs-section">
          <div className="container">
            <div className="gallery-tabs">
              <button 
                className={`tab-button ${activeTab === 'photos' ? 'active' : ''}`}
                onClick={() => setActiveTab('photos')}
              >
                Photo Gallery
              </button>
              <button 
                className={`tab-button ${activeTab === 'videos' ? 'active' : ''}`}
                onClick={() => setActiveTab('videos')}
              >
                Video Gallery
              </button>
            </div>
          </div>
        </section>

        {/* Photo Gallery */}
        {activeTab === 'photos' && (
          <section className="gallery-grid-section">
            <div className="container">
              <div className="section-header">
                <h2>Photo Gallery</h2>
                <p>Browse through our security service portfolio</p>
              </div>
              <div className="gallery-compact-grid">
                {displayedImages.map(image => (
                  <div key={image.id} className="gallery-item">
                    <div className="gallery-image">
                      <img
                        className="lazy-image"
                        src={loadedImages.has(image.id) ? image.src : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23f0f0f0'/%3E%3C/svg%3E"}
                        data-src={image.src}
                        alt={image.title}
                        onLoad={() => handleImageLoad(image.id)}
                      />
                      <div className="image-overlay">
                        <div className="image-title">{image.title}</div>
                        <div className="image-category">{image.category}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {galleryImages.length > 6 && !showFullGallery && (
                <div className="gallery-actions">
                  <button 
                    className="view-full-gallery-btn"
                    onClick={() => setShowFullGallery(true)}
                  >
                    View Full Gallery
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        
      {/* Video Gallery */}
      {activeTab === 'videos' && (
        <section className="video-gallery-section">
          <div className="container">
            <div className="section-header">
              <h2>Video Gallery</h2>
              <p>Watch our security services in action</p>
            </div>
            <div className="video-gallery-grid">
              {galleryVideos.map((video, index) => (
                <div key={video.id} className="video-item">
                  <div className="video-wrapper">
                    <video
                      controls
                      preload="metadata"
                      poster={video.thumbnail}
                      ref={(el) => (videoRefs.current[index] = el)}
                      onPlay={() => handleVideoPlay(index)}
                    >
                      <source src={getCloudinaryVideoUrl(video.publicId)} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  <div className="video-info">
                    <div className="video-title">{video.title}</div>
                    <div className="video-category">{video.category}</div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>
      )}

      </div>

      {/* Full Gallery Overlay - Phone Gallery Style */}
      {showFullGallery && (
        <div className="full-gallery-overlay">
          <div className="full-gallery-container">
            {/* Header */}
            <div className="full-gallery-header">
              <div className="gallery-header-top">
                <button 
                  className="back-button"
                  onClick={() => setShowFullGallery(false)}
                >
                  ← Back
                </button>
                <h2>Gallery</h2>
                <div className="header-actions">
                  <span>{galleryImages.length} Items</span>
                </div>
              </div>
              
            </div>

            {/* Gallery Grid - Phone Style */}
            <div className="phone-gallery-grid">
              {galleryImages.map(image => (
                <div 
                  key={image.id} 
                  className="phone-gallery-item"
                  onClick={() => openImageModal(image)}
                >
                  <div className="phone-image-container">
                    <img
                      src={image.src}
                      alt={image.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="phone-image-info">
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Image Modal - Full Screen Image View */}
      {selectedImage && (
        <div className="image-modal-overlay" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeImageModal}>
              ×
            </button>
            <button className="modal-nav-btn prev" onClick={() => navigateImage('prev')}>
              ‹
            </button>
            <button className="modal-nav-btn next" onClick={() => navigateImage('next')}>
              ›
            </button>
            
            <div className="modal-image-container">
              <img 
                src={selectedImage.src} 
                alt={selectedImage.title}
                className="modal-image"
              />
            </div>
            
            <div className="modal-image-info">
              <div className="modal-header">
                <h3>{selectedImage.title}</h3>
                <button 
                  className="whatsapp-share-modal-btn"
                  onClick={() => shareOnWhatsApp(selectedImage)}
                >
                  <span><i className="fab fa-whatsapp"></i></span> Share
                </button>
              </div>
              <div className="image-details">
                <span className="category-tag">{selectedImage.category}</span>
              </div>
              <div className="image-counter">
                {galleryImages.findIndex(img => img.id === selectedImage.id) + 1} / {galleryImages.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
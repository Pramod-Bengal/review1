import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Offers from './components/Offers';
import RoomSelector from './components/RoomSelector';
import Dining from './components/Dining';
import Footer from './components/Footer';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Scroll Reveal Intersection Observer
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.1, // Trigger when 10% of the element is visible
      rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly from bottom of screen
    });

    revealElements.forEach(el => observer.observe(el));
    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const openBookingDrawer = () => setIsBookingOpen(true);

  return (
    <div className="app-container">
      {/* Premium Header/Navigation */}
      <Navbar 
        isBookingOpen={isBookingOpen} 
        setIsBookingOpen={setIsBookingOpen} 
        onOpenBooking={openBookingDrawer} 
      />

      {/* Main Hero Slider Section */}
      <Hero onOpenBooking={openBookingDrawer} />

      {/* Intro Heritage Statement */}
      <section 
        style={{
          padding: '8rem 2rem',
          textAlign: 'center',
          backgroundColor: 'var(--color-dark)',
          position: 'relative'
        }}
      >
        <div 
          className="reveal"
          style={{ 
            maxWidth: '850px', 
            margin: '0 auto', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1.5rem',
            alignItems: 'center'
          }}
        >
          <span className="section-subtitle">A Legacy of Grandeur</span>
          <h2 className="section-title">The Legend Reborn</h2>
          <p 
            style={{ 
              color: 'var(--color-text-muted-light)', 
              fontSize: '1.05rem', 
              lineHeight: '1.8', 
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontWeight: '300'
            }}
          >
            "Since our inception, The Bengal Grand has stood as a custodian of majesty, offering travelers a sanctuaries of unparalleled service, architecture, and luxury. Guided by the visionary spirit of the ujbull Portfolio, we invite you to experience the finest traditions of hospitality."
          </p>
          <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--color-gold)', margin: '1rem 0' }}></div>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: '600' }}>
            UJBULL • FOUNDER
          </span>
        </div>
      </section>

      {/* Interactive Rooms Section */}
      <div className="reveal">
        <RoomSelector onBookRoom={openBookingDrawer} />
      </div>

      {/* Custom Experiences (Ayurvedic Wellness Spa Showcase) */}
      <section 
        id="experiences"
        style={{
          padding: '8rem 2rem',
          backgroundColor: 'var(--color-dark)',
          position: 'relative'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }} className="reveal">
          <div 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '5rem' 
            }}
            className="experience-flex"
          >
            {/* Description Block */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <span className="section-subtitle">Sanctuary of the Soul</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>MAJESTIC AYURVEDIC WELLNESS SPA</h2>
              <p style={{ color: 'var(--color-text-muted-light)', fontSize: '0.9rem', lineHeight: '1.8', fontWeight: '300' }}>
                Rejuvenate your senses at our signature Wellness Spa, where ancient Ayurvedic traditions are fused with modern therapy methods. Immerse yourself in steam-infused pools under heritage brick arches, participate in sunrise yoga, or receive aromatherapy treatments customized by our master practitioners.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '0.5rem 0' }}>
                {[
                  'Bespoke therapy oils extracted from native Himalayan herbs',
                  'Tranquil steam chambers and private hydrotherapy rooms',
                  'Expert yoga instructors trained in traditional lineage ashrams'
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                    <div style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-gold)', borderRadius: '50%' }} />
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', fontWeight: '400' }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '1rem' }}>
                <button 
                  onClick={openBookingDrawer}
                  className="btn-gold"
                >
                  Book Spa Retreat
                </button>
              </div>
            </div>

            {/* Photo Block */}
            <div 
              style={{ 
                flex: 1.2, 
                height: '480px', 
                overflow: 'hidden', 
                border: '1px solid var(--color-border-dark)',
                position: 'relative'
              }}
              className="experience-img-container"
            >
              <img 
                src="/palace_wellness_spa.png" 
                alt="Ayurvedic Wellness Spa Sanctuary" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 1.5s cubic-bezier(0.25, 1, 0.5, 1)'
                }}
                className="experience-img"
              />
              <div 
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  background: 'linear-gradient(to top, rgba(13,12,10,0.5) 0%, transparent 100%)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Dining Showcase */}
      <div className="reveal">
        <Dining />
      </div>

      {/* Offers Slider Section */}
      <div className="reveal">
        <Offers />
      </div>

      {/* Footer Info Index */}
      <Footer />

      <style>{`
        .experience-img-container:hover .experience-img {
          transform: scale(1.08);
        }
        @media (max-width: 900px) {
          .experience-flex {
            flex-direction: column-reverse !important;
            gap: 2.5rem !important;
          }
          .experience-img-container {
            width: 100% !important;
            height: 320px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;

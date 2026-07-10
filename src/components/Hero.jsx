import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Search, ChevronRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: '/hero_palace_view.png',
    title: 'A Royal Heritage Refined',
    subtitle: 'Step into a world of timeless majesty and bespoke luxury.'
  },
  {
    image: '/palace_royal_suite.png',
    title: 'Palatial Suites & Sanctuaries',
    subtitle: 'Indulge in royal comfort, curated for the modern connoisseur.'
  },
  {
    image: '/palace_fine_dining.png',
    title: 'Legendary Culinary Artistry',
    subtitle: 'Embark on a gastronomic voyage across cultures and eras.'
  }
];

export default function Hero({ onOpenBooking }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 2rem'
      }}
    >
      {/* Background Slideshow with crossfade */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: index === currentSlide ? 1 : 0,
            transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)',
            transition: 'opacity 1.5s ease-in-out, transform 6s ease-in-out',
            zIndex: 1
          }}
        />
      ))}

      {/* Hero Content Overlay */}
      <div 
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          maxWidth: '900px',
          color: 'var(--color-text-light)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          paddingBottom: '5rem'
        }}
      >
        <span 
          style={{
            fontSize: '0.9rem',
            letterSpacing: '0.4em',
            textTransform: 'uppercase',
            color: 'var(--color-gold)',
            fontWeight: '600',
            animation: 'fadeInDown 1s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        >
          Welcome to the Pinnacle of Luxury
        </span>
        <h1 
          className="luxury-title"
          style={{ 
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 6vw, 4.8rem)', 
            fontWeight: '400',
            lineHeight: '1.1',
            letterSpacing: '0.02em',
            animation: 'fadeInUp 1.2s cubic-bezier(0.25, 1, 0.5, 1)'
          }}
        >
          {HERO_SLIDES[currentSlide].title}
        </h1>
        <p 
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.1rem, 2vw, 1.6rem)',
            color: 'var(--color-text-muted-light)',
            animation: 'fadeInUp 1.4s cubic-bezier(0.25, 1, 0.5, 1)',
            maxWidth: '650px'
          }}
        >
          {HERO_SLIDES[currentSlide].subtitle}
        </p>

        <div style={{ marginTop: '1.5rem', animation: 'fadeInUp 1.6s cubic-bezier(0.25, 1, 0.5, 1)' }}>
          <button 
            className="btn-gold" 
            onClick={onOpenBooking}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}
          >
            Explore Sanctuary <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Interactive Booking Bar (Bottom of Hero) */}
      <div 
        className="luxury-glass"
        style={{
          position: 'absolute',
          bottom: '3rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '90%',
          maxWidth: '1000px',
          zIndex: 10,
          padding: '1.25rem 2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '2rem',
          borderRadius: '4px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          animation: 'fadeInUp 1.8s cubic-bezier(0.25, 1, 0.5, 1)'
        }}
      >
        <div style={{ display: 'flex', gap: '2.5rem', flexGrow: 1, justifyContent: 'space-around' }} className="booking-bar-fields">
          {/* Field 1: Destination */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }} onClick={onOpenBooking}>
            <MapPin size={20} style={{ color: 'var(--color-gold)' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted-light)' }}>Destination</span>
              <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#fff' }}>Where to?</span>
            </div>
          </div>

          {/* Field 2: Dates */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }} onClick={onOpenBooking}>
            <Calendar size={20} style={{ color: 'var(--color-gold)' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted-light)' }}>Check In</span>
              <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#fff' }}>Select Date</span>
            </div>
          </div>

          {/* Field 3: Guests */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }} onClick={onOpenBooking}>
            <Calendar size={20} style={{ color: 'var(--color-gold)' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted-light)' }}>Guests</span>
              <span style={{ fontSize: '0.85rem', fontWeight: '500', color: '#fff' }}>2 Guests, 1 Room</span>
            </div>
          </div>
        </div>

        {/* Quick Book CTA */}
        <button 
          onClick={onOpenBooking}
          style={{
            backgroundColor: 'var(--color-gold)',
            color: 'var(--color-dark)',
            border: 'none',
            padding: '1rem 2rem',
            fontFamily: 'var(--font-sans)',
            fontWeight: '600',
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            cursor: 'pointer',
            transition: 'var(--transition-fast)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-gold-hover)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-gold)'}
        >
          <Search size={16} /> Book Now
        </button>
      </div>

      {/* Slide dots indicator */}
      <div 
        style={{
          position: 'absolute',
          right: '3rem',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          zIndex: 10
        }}
      >
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: index === currentSlide ? 'var(--color-gold)' : 'rgba(255,255,255,0.3)',
              border: 'none',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 800px) {
          .booking-bar-fields {
            flex-direction: column !important;
            gap: 1rem !important;
            align-items: flex-start !important;
          }
          .luxury-glass {
            position: relative !important;
            bottom: auto !important;
            left: auto !important;
            transform: none !important;
            width: 100% !important;
            margin-top: 2rem !important;
            flex-direction: column !important;
            padding: 1.5rem !important;
          }
          .luxury-glass button {
            width: 100% !important;
            justify-content: center !important;
            margin-top: 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}

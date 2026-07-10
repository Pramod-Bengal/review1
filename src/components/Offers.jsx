import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const OFFERS = [
  {
    id: 1,
    image: '/palace_royal_suite.png',
    title: 'THE ROYAL SUITE ESCAPE',
    description: 'Immersive palace suite privileges, including private butler service, breakfast in bed, and exclusive cocktail hours.',
    tag: 'Bespoke Sanctuary'
  },
  {
    id: 2,
    image: '/palace_wellness_spa.png',
    title: 'THE AYURVEDIC WELLNESS ODYSSEY',
    description: 'Unwind with personalized therapies at the Wellness Sanctuary, premium organic infusions, and a private yoga masterclass.',
    tag: 'Holistic Harmony'
  },
  {
    id: 3,
    image: '/hero_palace_view.png',
    title: 'MAJESTIC PALACE RETREATS',
    description: 'Create unforgettable memories. Complimentary royal dinner under the stars, premium airport transfers, and heritage tours.',
    tag: 'Palatial Wonder'
  },
  {
    id: 4,
    image: '/palace_fine_dining.png',
    title: 'MICHELIN CULINARY TRAIL',
    description: 'Indulge in a 7-course chef’s tasting menu at our signature restaurants, paired with vintage wines selected by our sommelier.',
    tag: 'Gastronomy Deluxe'
  }
];

export default function Offers() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? OFFERS.length - 3 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === OFFERS.length - 3 ? 0 : prev + 1));
  };

  return (
    <section 
      id="offers"
      style={{
        padding: '8rem 2rem',
        backgroundColor: 'var(--color-dark-surface)',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
          <div>
            <span className="section-subtitle">Exquisite Packages</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>LATEST OFFERS</h2>
          </div>
          
          {/* Custom Slider Navigation Controls */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={prevSlide}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: '1px solid var(--color-border-dark)',
                background: 'transparent',
                color: 'var(--color-gold)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-gold)';
                e.currentTarget.style.color = 'var(--color-dark)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--color-gold)';
              }}
            >
              <ArrowLeft size={20} />
            </button>
            <button 
              onClick={nextSlide}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: '1px solid var(--color-border-dark)',
                background: 'transparent',
                color: 'var(--color-gold)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-gold)';
                e.currentTarget.style.color = 'var(--color-dark)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--color-gold)';
              }}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div 
            style={{
              display: 'flex',
              transform: `translateX(-${currentIndex * (100 / 3)}%)`,
              transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
              gap: '2rem',
              width: '100%'
            }}
          >
            {OFFERS.map((offer) => (
              <div 
                key={offer.id}
                style={{
                  minWidth: 'calc(33.333% - 1.34rem)',
                  backgroundColor: 'var(--color-dark-card)',
                  border: '1px solid var(--color-border-dark)',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                className="offer-card"
              >
                {/* Offer Image */}
                <div style={{ height: '280px', width: '100%', overflow: 'hidden', position: 'relative' }}>
                  <span 
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      backgroundColor: 'var(--color-gold)',
                      color: 'var(--color-dark)',
                      padding: '0.4rem 0.8rem',
                      fontSize: '0.65rem',
                      fontWeight: '700',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      zIndex: 10
                    }}
                  >
                    {offer.tag}
                  </span>
                  <img 
                    src={offer.image} 
                    alt={offer.title} 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)'
                    }}
                    className="offer-image"
                  />
                </div>

                {/* Offer Content */}
                <div style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
                  <h3 
                    style={{ 
                      fontFamily: 'var(--font-serif)', 
                      fontSize: '1.25rem', 
                      color: 'var(--color-light-bg)',
                      letterSpacing: '0.05em',
                      fontWeight: '500'
                    }}
                  >
                    {offer.title}
                  </h3>
                  <p 
                    style={{ 
                      color: 'var(--color-text-muted-light)', 
                      fontSize: '0.85rem', 
                      lineHeight: '1.6',
                      fontWeight: '300'
                    }}
                  >
                    {offer.description}
                  </p>
                  <button 
                    style={{
                      marginTop: 'auto',
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-gold)',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      fontSize: '0.75rem',
                      letterSpacing: '0.15em',
                      textAlign: 'left',
                      cursor: 'pointer',
                      padding: '4px 0',
                      position: 'relative',
                      alignSelf: 'flex-start'
                    }}
                    className="offer-btn"
                  >
                    Explore Package &gt;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .offer-card:hover .offer-image {
          transform: scale(1.1);
        }
        .offer-btn::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: 0;
          left: 0;
          background-color: var(--color-gold);
          transition: width 0.3s ease;
        }
        .offer-btn:hover::after {
          width: 100%;
        }
        @media (max-width: 900px) {
          .offer-card {
            min-width: calc(50% - 1rem) !important;
          }
        }
        @media (max-width: 600px) {
          .offer-card {
            min-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}

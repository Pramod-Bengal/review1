import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Users, MapPin, Compass, Search, ChevronDown } from 'lucide-react';

export default function Navbar({ onOpenBooking, isBookingOpen, setIsBookingOpen }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [guests, setGuests] = useState('2 Guests');

  // Handle scroll detection for glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for booking with The Bengal Grand! Your reservation request for ${selectedDestination || 'The Royal Palace'} for ${guests} is being processed. Our royal concierge will contact you shortly.`);
    setIsBookingOpen(false);
  };

  return (
    <>
      {/* Navigation Header */}
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: isScrolled ? '1rem 3rem' : '1.5rem 3rem',
          transition: 'var(--transition-smooth)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: isScrolled ? 'rgba(13, 12, 10, 0.95)' : 'transparent',
          borderBottom: isScrolled ? '1px solid var(--color-border-dark)' : '1px solid rgba(255, 255, 255, 0.05)',
          backdropFilter: isScrolled ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(10px)' : 'none',
        }}
        className="navbar"
      >
        {/* Brand Logo */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', cursor: 'pointer' }}>
          <span style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.4rem',
            letterSpacing: '0.15em',
            fontWeight: '600',
            color: 'var(--color-light-bg)'
          }}>
            THE BENGAL GRAND
          </span>
          <span style={{
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            color: 'var(--color-gold)',
            textTransform: 'uppercase',
            marginTop: '2px',
            fontWeight: '600'
          }}>
            ujbull
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="nav-links-desktop" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {['Destinations', 'Hotels', 'Dining', 'Experiences', 'Offers'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: 'var(--color-text-light)',
                textDecoration: 'none',
                fontSize: '0.8rem',
                fontWeight: '500',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                transition: 'var(--transition-fast)',
                position: 'relative',
                paddingBottom: '4px'
              }}
              className="nav-link-hover"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button
            onClick={() => setIsBookingOpen(true)}
            className="btn-gold"
            style={{ padding: '0.7rem 1.6rem', fontSize: '0.75rem' }}
          >
            Book a Stay
          </button>
          
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-gold)',
              cursor: 'pointer',
              display: 'none', // Shown in CSS media query response
            }}
            className="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          backgroundColor: 'rgba(13, 12, 10, 0.98)',
          zIndex: 99,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          animation: 'fadeIn 0.3s ease'
        }}>
          {['Destinations', 'Hotels', 'Dining', 'Experiences', 'Offers'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: 'var(--color-text-light)',
                textDecoration: 'none',
                fontSize: '1.2rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-serif)'
              }}
              onClick={() => {
                setIsMobileMenuOpen(false);
                document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsBookingOpen(true);
            }}
            className="btn-gold"
            style={{ marginTop: '1rem' }}
          >
            Book a Stay
          </button>
        </div>
      )}

      {/* Slide-out Booking Drawer */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '100%',
        maxWidth: '480px',
        height: '100vh',
        backgroundColor: 'var(--color-dark-surface)',
        borderLeft: '1px solid var(--color-border-dark)',
        zIndex: 1000,
        transform: isBookingOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
        padding: '3rem 2.5rem',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Drawer Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--color-light-bg)' }}>Plan Your Journey</h3>
            <p style={{ color: 'var(--color-gold)', fontSize: '0.8rem', fontStyle: 'italic', marginTop: '4px' }}>The Bengal Grand Portfolio</p>
          </div>
          <button
            onClick={() => setIsBookingOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-text-muted-light)',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-gold)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-text-muted-light)'}
          >
            <X size={28} />
          </button>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flexGrow: 1 }}>
          {/* Destination Selector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-text-muted-light)' }}>
              Select Destination
            </label>
            <div style={{ position: 'relative' }}>
              <MapPin size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gold)' }} />
              <select
                required
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1rem 1rem 2.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--color-border-dark)',
                  color: 'var(--color-text-light)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  appearance: 'none',
                  outline: 'none',
                  borderRadius: '0'
                }}
              >
                <option value="" disabled style={{ background: 'var(--color-dark-surface)' }}>Choose Location...</option>
                <option value="Bengal Palace, Kolkata" style={{ background: 'var(--color-dark-surface)' }}>Bengal Palace, Kolkata</option>
                <option value="Himalayan Sanctuary, Darjeeling" style={{ background: 'var(--color-dark-surface)' }}>Himalayan Sanctuary, Darjeeling</option>
                <option value="Sundarbans Wilderness Lodge" style={{ background: 'var(--color-dark-surface)' }}>Sundarbans Wilderness Lodge</option>
                <option value="Taj-inspired Royal Mansion" style={{ background: 'var(--color-dark-surface)' }}>Taj-inspired Royal Mansion, Digha</option>
              </select>
              <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted-light)', pointerEvents: 'none' }} />
            </div>
          </div>

          {/* Dates */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-text-muted-light)' }}>
                Check In
              </label>
              <div style={{ position: 'relative' }}>
                <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gold)' }} />
                <input
                  type="date"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem 1rem 1rem 2.5rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--color-border-dark)',
                    color: 'var(--color-text-light)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.85rem',
                    outline: 'none',
                    borderRadius: '0'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-text-muted-light)' }}>
                Check Out
              </label>
              <div style={{ position: 'relative' }}>
                <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gold)' }} />
                <input
                  type="date"
                  required
                  style={{
                    width: '100%',
                    padding: '1rem 1rem 1rem 2.5rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--color-border-dark)',
                    color: 'var(--color-text-light)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.85rem',
                    outline: 'none',
                    borderRadius: '0'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Guests */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-text-muted-light)' }}>
              Guests & Rooms
            </label>
            <div style={{ position: 'relative' }}>
              <Users size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gold)' }} />
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem 1rem 1rem 2.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--color-border-dark)',
                  color: 'var(--color-text-light)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  appearance: 'none',
                  outline: 'none',
                  borderRadius: '0'
                }}
              >
                <option value="1 Guest, 1 Room" style={{ background: 'var(--color-dark-surface)' }}>1 Guest, 1 Room</option>
                <option value="2 Guests, 1 Room" style={{ background: 'var(--color-dark-surface)' }}>2 Guests, 1 Room</option>
                <option value="3 Guests, 1 Room" style={{ background: 'var(--color-dark-surface)' }}>3 Guests, 1 Room</option>
                <option value="4 Guests, 2 Rooms" style={{ background: 'var(--color-dark-surface)' }}>4 Guests, 2 Rooms</option>
                <option value="5+ Guests / Royal Suite" style={{ background: 'var(--color-dark-surface)' }}>5+ Guests / Royal Suite</option>
              </select>
              <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted-light)', pointerEvents: 'none' }} />
            </div>
          </div>

          <button
            type="submit"
            className="btn-gold"
            style={{ width: '100%', padding: '1.2rem', marginTop: 'auto', display: 'flex', gap: '0.5rem', justifyContent: 'center', alignItems: 'center' }}
          >
            <Compass size={18} /> Check Luxury Rates
          </button>
        </form>
      </div>

      {/* Drawer Overlay backdrop */}
      {isBookingOpen && (
        <div
          onClick={() => setIsBookingOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            zIndex: 999,
            animation: 'fadeIn 0.3s ease'
          }}
        />
      )}

      {/* CSS injection for responsive adjustments & sub-element styling */}
      <style>{`
        .nav-link-hover::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: 0;
          left: 0;
          background-color: var(--color-gold);
          transition: width 0.3s ease;
        }
        .nav-link-hover:hover {
          color: var(--color-gold) !important;
        }
        .nav-link-hover:hover::after {
          width: 100%;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 900px) {
          .nav-links-desktop {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: block !important;
          }
          .navbar {
            padding: 1rem 1.5rem !important;
          }
        }
      `}</style>
    </>
  );
}

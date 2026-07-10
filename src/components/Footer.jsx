import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Thank you! ${email} has been subscribed to The Bengal Grand updates & exclusive collections.`);
    setEmail('');
  };

  return (
    <footer 
      style={{
        backgroundColor: '#070605',
        color: 'var(--color-text-muted-light)',
        padding: '6rem 2rem 2rem',
        borderTop: '1px solid var(--color-border-dark)',
        fontSize: '0.85rem'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        {/* Top Grid: Newsletter subscription and Info */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr 1fr', gap: '3rem' }} className="footer-top-grid">
          
          {/* Column 1: Brand & Subscription */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#fff', letterSpacing: '0.1em' }}>
                THE BENGAL GRAND
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', letterSpacing: '0.25em', textTransform: 'uppercase', marginTop: '2px' }}>
                ujbull
              </span>
            </div>
            
            <p style={{ lineHeight: '1.6', color: 'var(--color-text-muted-light)', fontWeight: '300' }}>
              Subscribe to receive exclusive invitations, seasonal offers, and curated experiences from The Bengal Grand Portfolio.
            </p>

            <form onSubmit={handleSubscribe} style={{ display: 'flex', position: 'relative', marginTop: '0.5rem' }}>
              <input 
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.9rem 3rem 0.9rem 1rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--color-border-dark)',
                  color: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.85rem',
                  outline: 'none',
                  borderRadius: '0'
                }}
              />
              <button
                type="submit"
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                  bottom: 0,
                  padding: '0 1rem',
                  backgroundColor: 'var(--color-gold)',
                  border: 'none',
                  color: 'var(--color-dark)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'var(--transition-fast)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-gold-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--color-gold)'}
              >
                <Send size={16} />
              </button>
            </form>
          </div>

          {/* Column 2: Quick Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ color: '#fff', textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.8rem', fontWeight: '600' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Hotels', 'Dining', 'Wellness Spa', 'Timeless Weddings', 'Event Venues', 'Offers'].map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase().replace(' ', '')}`}
                  style={{ color: 'var(--color-text-muted-light)', textDecoration: 'none', transition: 'var(--transition-fast)' }}
                  className="footer-link"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Contact & Concierge */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ color: '#fff', textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.8rem', fontWeight: '600' }}>
              Royal Concierge
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                <Phone size={18} style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', textTransform: 'uppercase' }}>Bookings & Support</span>
                  <span style={{ color: '#fff', fontWeight: '500' }}>+1 800 111 825</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                <Mail size={18} style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', textTransform: 'uppercase' }}>General Inquiries</span>
                  <span style={{ color: '#fff', fontWeight: '500' }}>concierge@bengalgrand.com</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                <MapPin size={18} style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-gold)', textTransform: 'uppercase' }}>Corporate Office</span>
                  <span style={{ color: '#fff', fontWeight: '500' }}>ujbull Group, Kolkata, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Badges Bar (Taj style brand portfolio logos) */}
        <div 
          style={{ 
            borderBlock: '1px solid rgba(197, 168, 128, 0.1)', 
            paddingBlock: '2rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '3rem',
            flexWrap: 'wrap',
            opacity: 0.8
          }}
        >
          {['THE PALACE COLLECTION', 'BENGAL GRAND SANCTUARIES', 'UJBULL RESORTS', 'THE ROYAL BANQUETS', 'MAJESTIC WELLNESS'].map((badge) => (
            <span 
              key={badge}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '0.75rem',
                letterSpacing: '0.25em',
                color: 'var(--color-gold)',
                fontWeight: '500'
              }}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Bottom Bar: Copyright and Socials */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem',
            paddingTop: '1rem'
          }}
          className="footer-bottom"
        >
          <div>
            &copy; 2026 The Bengal Grand Hotels Company Limited. Built for ujbull Portfolio. All Rights Reserved.
          </div>
          
          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {[
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>, link: 'https://facebook.com' },
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>, link: 'https://twitter.com' },
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>, link: 'https://instagram.com' },
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>, link: 'https://linkedin.com' },
              { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>, link: 'https://youtube.com' }
            ].map((social, index) => (
              <a 
                key={index}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: 'var(--color-text-muted-light)',
                  transition: 'var(--transition-fast)'
                }}
                className="social-icon"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .footer-link:hover {
          color: var(--color-gold) !important;
          padding-left: 4px;
        }
        .social-icon:hover {
          color: var(--color-gold) !important;
          transform: translateY(-2px);
        }
        @media (max-width: 900px) {
          .footer-top-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
}

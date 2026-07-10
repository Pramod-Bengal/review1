import React, { useState } from 'react';
import { Bed, Grid, Users, Eye, CheckCircle2 } from 'lucide-react';

const ROOMS = [
  {
    id: 'deluxe',
    name: 'Palace Deluxe Room',
    price: '$450',
    size: '550 Sq Ft',
    occupancy: '2 Adults',
    view: 'Heritage Garden View',
    image: '/hero_palace_view.png',
    description: 'Beautifully appointed with heritage arches and plush furniture. Features a private balcony overlooking our curated gardens, combining classic Indian grandeur with state-of-the-art comforts.',
    amenities: ['King-sized premium mattress', 'Italian marble bathroom', 'Heritage garden balcony', 'High-speed fiber Wifi', 'Complimentary fruit platter']
  },
  {
    id: 'suite',
    name: 'Royal Heritage Suite',
    price: '$850',
    size: '1,200 Sq Ft',
    occupancy: '3 Adults',
    view: 'Palace Lake View',
    image: '/palace_royal_suite.png',
    description: 'An expansive royal sanctuary containing a separate grand living room, ornate canopied bed, and private dressing chamber. Perfect for guests seeking historic style combined with modern space.',
    amenities: ['Dedicated 24/7 Royal butler', 'Separate spacious living salon', 'In-room premium bar cabinet', 'Luxury airport chauffeured transit', 'Access to exclusive Taj-style Club Lounge']
  },
  {
    id: 'villa',
    name: 'The ujbull Grand Villa',
    price: '$2,450',
    size: '3,800 Sq Ft',
    occupancy: '6 Adults',
    view: 'Complete Panoramic Palace View',
    image: '/palace_wellness_spa.png',
    description: 'Our crown jewel. A multi-room luxury villa complete with its own private courtyard, heated plunge pool, dining room, and private massage sanctuary. Offers the absolute ultimate in privacy and palatial majesty.',
    amenities: ['Private courtyard & plunge pool', 'Personal master chef service', 'Private in-villa wellness treatments', 'Private security & chauffeur service', 'Premium cellar selection access']
  }
];

export default function RoomSelector({ onBookRoom }) {
  const [activeTab, setActiveTab] = useState('suite');

  const selectedRoom = ROOMS.find(r => r.id === activeTab);

  return (
    <section 
      id="hotels"
      style={{
        padding: '8rem 2rem',
        backgroundColor: 'var(--color-dark-surface)',
        borderBottom: '1px solid var(--color-border-dark)'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-subtitle">Royal Sanctuaries</span>
          <h2 className="section-title">ACCOMMODATIONS</h2>
        </div>

        {/* Room Selection Navigation Tabs */}
        <div 
          style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '1.5rem', 
            marginBottom: '4rem',
            flexWrap: 'wrap'
          }}
        >
          {ROOMS.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveTab(room.id)}
              style={{
                background: 'none',
                border: 'none',
                color: activeTab === room.id ? 'var(--color-gold)' : 'var(--color-text-muted-light)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.9rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                cursor: 'pointer',
                padding: '0.75rem 1.5rem',
                borderBottom: activeTab === room.id ? '2px solid var(--color-gold)' : '2px solid transparent',
                transition: 'var(--transition-fast)'
              }}
            >
              {room.name}
            </button>
          ))}
        </div>

        {/* Main Room Showroom Panel */}
        <div 
          className="luxury-glass"
          style={{
            display: 'flex',
            borderRadius: '4px',
            overflow: 'hidden',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
            animation: 'fadeIn 0.5s ease-out'
          }}
          key={activeTab} // Forces animation replay on tab change
        >
          {/* Room Image */}
          <div style={{ flex: 1.2, height: '500px', overflow: 'hidden', position: 'relative' }} className="showroom-img-wrapper">
            <img 
              src={selectedRoom.image} 
              alt={selectedRoom.name} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            <div 
              style={{
                position: 'absolute',
                top: 0, right: 0, bottom: 0, left: 0,
                background: 'linear-gradient(to top, rgba(13,12,10,0.4) 0%, transparent 100%)'
              }}
            />
          </div>

          {/* Room Specs & Details */}
          <div 
            style={{ 
              flex: 1, 
              padding: '3.5rem 3rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.75rem',
              backgroundColor: 'var(--color-dark-card)'
            }}
            className="showroom-details"
          >
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-gold)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Featured Sanctuary
              </span>
              <h3 
                style={{ 
                  fontFamily: 'var(--font-serif)', 
                  fontSize: '2rem', 
                  color: '#fff', 
                  marginTop: '0.25rem',
                  fontWeight: '400'
                }}
              >
                {selectedRoom.name}
              </h3>
            </div>

            <p style={{ color: 'var(--color-text-muted-light)', fontSize: '0.88rem', lineHeight: '1.7', fontWeight: '300' }}>
              {selectedRoom.description}
            </p>

            {/* Room Features Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', borderBlock: '1px solid var(--color-border-dark)', paddingBlock: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-text-light)', fontSize: '0.8rem' }}>
                <Grid size={18} style={{ color: 'var(--color-gold)' }} />
                <span>{selectedRoom.size}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-text-light)', fontSize: '0.8rem' }}>
                <Users size={18} style={{ color: 'var(--color-gold)' }} />
                <span>Max: {selectedRoom.occupancy}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-text-light)', fontSize: '0.8rem' }}>
                <Eye size={18} style={{ color: 'var(--color-gold)' }} />
                <span>{selectedRoom.view}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-text-light)', fontSize: '0.8rem' }}>
                <Bed size={18} style={{ color: 'var(--color-gold)' }} />
                <span>King Bed</span>
              </div>
            </div>

            {/* Amenities Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {selectedRoom.amenities.map((amenity, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.8rem', color: 'var(--color-text-muted-light)' }}>
                  <CheckCircle2 size={14} style={{ color: 'var(--color-gold)' }} />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>

            {/* Price and Booking Action */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted-light)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Starts from</span>
                <div style={{ fontSize: '2rem', fontFamily: 'var(--font-serif)', color: 'var(--color-gold)', fontWeight: '500' }}>
                  {selectedRoom.price} <span style={{ fontSize: '0.9rem', fontFamily: 'var(--font-sans)', color: 'var(--color-text-muted-light)' }}>/ Night</span>
                </div>
              </div>
              <button 
                onClick={onBookRoom}
                className="btn-gold"
                style={{ padding: '1rem 2rem' }}
              >
                Book Sanctuary
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 950px) {
          .luxury-glass {
            flex-direction: column !important;
          }
          .showroom-img-wrapper {
            width: 100% !important;
            height: 350px !important;
            flex: none !important;
          }
        }
      `}</style>
    </section>
  );
}

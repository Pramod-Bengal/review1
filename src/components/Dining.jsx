import React from 'react';

const DINING_BRANDS = [
  {
    id: 1,
    image: '/palace_fine_dining.png',
    title: 'THE WOOD ROOM',
    subtitle: 'Contemporary Heritage Gastronomy',
    description: 'Set under a majestic double-height vault supported by iconic hand-sculpted wooden pillars resembling tree trunks. Experience fine gourmet selections inspired by royal court menus of historical Bengal, reimagined with French culinary styles.'
  },
  {
    id: 2,
    image: '/hero_palace_view.png',
    title: 'THE BENGAL PAVILION',
    subtitle: 'Alfresco Lakeside Dining',
    description: 'Dine adjacent to our historic reflecting pool. Watch the sun slip below the palace arches as you enjoy authentic heritage recipes, charcoal-grilled tandoori delicacies, and classical string musicians playing under a canopy of stars.'
  }
];

const MENU_ITEMS = [
  {
    id: 1,
    name: 'Royal Chingri Malai Curry',
    price: '$38',
    description: 'Jumbo bay prawns slow-cooked in a silky coconut cream gravy infused with fresh ground cardamom, cinnamon, and organic ghee.'
  },
  {
    id: 2,
    name: 'Steamed Gandharaj Bhetki',
    price: '$42',
    description: 'Fillet of fresh sea bass marinated with the fragrant juice of Bengal’s native Gandharaj lime and mustard paste, wrapped in banana leaf and gently steamed.'
  },
  {
    id: 3,
    name: 'Kolkata Saffron Biryani',
    price: '$36',
    description: 'Fragrant basmati rice slow-dum cooked with tender pasture-raised lamb shank, baby potatoes, boiled egg, and a saffron-rose water extract.'
  },
  {
    id: 4,
    name: 'Golden Baked Sandesh Platter',
    price: '$18',
    description: 'Artisanal fresh cottage cheese sweetened with date palm jaggery, baked to golden perfection and topped with roasted pistachio shavings.'
  }
];

export default function Dining() {
  return (
    <section 
      id="dining"
      style={{
        padding: '8rem 2rem',
        backgroundColor: 'var(--color-dark)',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-subtitle">Exquisite Gastronomy</span>
          <h2 className="section-title">OUR LEGENDARY RESTAURANT BRANDS</h2>
          <div 
            style={{ 
              maxWidth: '600px', 
              margin: '1.5rem auto 0', 
              color: 'var(--color-text-muted-light)',
              fontSize: '0.95rem',
              lineHeight: '1.6',
              fontWeight: '300'
            }}
          >
            Step into a realm of culinary craftsmanship where a symphony of traditional heritage flavors and modern innovation creates an unforgettable epicurean voyage.
          </div>
        </div>

        {/* Dining Showcase Grid */}
        <div 
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '6rem' 
          }}
        >
          {DINING_BRANDS.map((brand, index) => (
            <div 
              key={brand.id}
              style={{
                display: 'flex',
                flexDirection: index % 2 === 0 ? 'row' : 'row-reverse',
                alignItems: 'center',
                gap: '4rem',
              }}
              className="dining-row"
            >
              {/* Image Block */}
              <div 
                style={{ 
                  flex: 1, 
                  height: '450px', 
                  overflow: 'hidden',
                  border: '1px solid var(--color-border-dark)',
                  position: 'relative'
                }}
                className="dining-img-container"
              >
                <img 
                  src={brand.image} 
                  alt={brand.title} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 1.2s cubic-bezier(0.25, 1, 0.5, 1)'
                  }}
                  className="dining-img"
                />
                <div 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to top, rgba(13,12,10,0.6) 0%, transparent 100%)'
                  }}
                />
              </div>

              {/* Text Block */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <span 
                  style={{ 
                    color: 'var(--color-gold)', 
                    fontSize: '0.8rem', 
                    letterSpacing: '0.2em', 
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}
                >
                  {brand.subtitle}
                </span>
                <h3 
                  style={{ 
                    fontFamily: 'var(--font-serif)', 
                    fontSize: '2.2rem', 
                    color: 'var(--color-light-bg)',
                    fontWeight: '400',
                    letterSpacing: '0.05em'
                  }}
                >
                  {brand.title}
                </h3>
                <p 
                  style={{ 
                    color: 'var(--color-text-muted-light)', 
                    fontSize: '0.9rem', 
                    lineHeight: '1.8',
                    fontWeight: '300'
                  }}
                >
                  {brand.description}
                </p>
                <div style={{ marginTop: '1rem' }}>
                  <button 
                    className="btn-outline"
                    style={{ padding: '0.8rem 1.8rem', fontSize: '0.75rem' }}
                  >
                    Reserve Table
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Horizontal Divider */}
        <div style={{ margin: '8rem 0 6rem', height: '1px', background: 'linear-gradient(to right, transparent, var(--color-border-dark), transparent)' }} />

        {/* Signature Culinary Delicacies (Food Menu) */}
        <div style={{ display: 'flex', gap: '5rem', alignItems: 'center' }} className="menu-row">
          {/* Menu Items List */}
          <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div>
              <span className="section-subtitle">Gourmet Masterpieces</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: 0 }}>SIGNATURE DELICACIES</h2>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {MENU_ITEMS.map((item) => (
                <div 
                  key={item.id} 
                  style={{ 
                    borderBottom: '1px dashed var(--color-border-dark)', 
                    paddingBottom: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}
                  className="menu-item-hover"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-light-bg)', fontWeight: '500' }}>
                      {item.name}
                    </h4>
                    <span style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: '600' }}>
                      {item.price}
                    </span>
                  </div>
                  <p style={{ color: 'var(--color-text-muted-light)', fontSize: '0.85rem', lineHeight: '1.6', fontWeight: '300' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Menu Photo Showcase */}
          <div 
            style={{ 
              flex: 1, 
              height: '520px', 
              position: 'relative',
              border: '1px solid var(--color-border-dark)',
              overflow: 'hidden'
            }}
            className="menu-img-container"
          >
            <img 
              src="/palace_food_platter.png" 
              alt="Signature Luxury Food Platter"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 1.5s cubic-bezier(0.25, 1, 0.5, 1)'
              }}
              className="menu-img"
            />
            <div 
              className="luxury-glass"
              style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                right: '2rem',
                padding: '1.5rem',
                border: '1px solid var(--color-border-dark)',
                textAlign: 'center'
              }}
            >
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-gold)', fontWeight: '600' }}>
                Chef de Cuisine Selection
              </span>
              <h4 style={{ fontFamily: 'var(--font-serif)', color: '#fff', fontSize: '1.2rem', marginTop: '0.5rem', fontWeight: '400' }}>
                The Royal Feast Platter
              </h4>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .dining-img-container:hover .dining-img {
          transform: scale(1.08);
        }
        .menu-item-hover {
          transition: transform 0.3s ease;
        }
        .menu-item-hover:hover {
          transform: translateX(8px);
        }
        .menu-img-container:hover .menu-img {
          transform: scale(1.08);
        }
        @media (max-width: 900px) {
          .dining-row {
            flex-direction: column !important;
            gap: 2.5rem !important;
          }
          .dining-img-container {
            width: 100% !important;
            height: 300px !important;
          }
          .menu-row {
            flex-direction: column-reverse !important;
            gap: 3rem !important;
          }
          .menu-img-container {
            width: 100% !important;
            height: 380px !important;
          }
        }
      `}</style>
    </section>
  );
}

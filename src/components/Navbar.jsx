import { useState, useEffect } from 'react'
import { MessageCircle, Menu, X, Sparkles, Heart } from 'lucide-react'
import logo from '../assets/logo.png'

const WHATSAPP = "https://wa.me/261344152451"

function NavBar() {
  const [active, setActive] = useState('Accueil')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const links = ['Accueil', 'Services', 'Galerie', 'Comment ça marche', 'Contact']

  // Détecter le scroll pour ajouter un effet
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (l) => {
    setActive(l)
    setMenuOpen(false)
  }

  return (
    <>
      <nav style={{
        background: scrolled ? 'rgba(255,255,255,0.95)' : '#FFFFFF',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255,107,157,0.15)'
          : '1.5px solid #FFD6E7',
        padding: '0 clamp(16px, 4vw, 40px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: scrolled ? '60px' : '70px',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: scrolled
          ? '0 4px 30px rgba(255,107,157,0.1)'
          : '0 2px 12px rgba(255,107,157,0.06)',
        transition: 'all 0.3s cubic-bezier(.4,0,.2,1)',
      }}>

        {/* Logo + Nom */}
        <a href="#accueil" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          textDecoration: 'none',
          position: 'relative',
        }}>
          {/* Logo avec anneau décoratif */}
          <div style={{
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              inset: '-3px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF6B9D, #E8457A)',
              opacity: 0.3,
              animation: 'pulse-ring 2s ease-in-out infinite',
            }} />
            <img src={logo} alt="Mami Kely" style={{
              height: 'clamp(38px, 5vw, 46px)',
              width: 'clamp(38px, 5vw, 46px)',
              borderRadius: '50%',
              objectFit: 'cover',
              position: 'relative',
              zIndex: 1,
              border: '2px solid #FFFFFF',
            }} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontFamily: "'Pacifico', cursive",
              fontSize: 'clamp(18px, 3vw, 22px)',
              color: '#E8457A',
              lineHeight: 1.1,
            }}>Mami Kely</span>
          </div>
        </a>

        {/* Liens - Desktop */}
        <div className="desktop-nav" style={{
          display: 'none',
          alignItems: 'center',
        }}>
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, '-')}`}
              onClick={() => setActive(l)}
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: active === l ? 800 : 700,
                fontSize: '13px',
                color: active === l ? '#E8457A' : '#6B5B63',
                textDecoration: 'none',
                padding: '8px 16px',
                borderRadius: '10px',
                background: active === l ? '#FFF0F5' : 'transparent',
                transition: 'all 0.2s',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (active !== l) {
                  e.currentTarget.style.color = '#E8457A'
                  e.currentTarget.style.background = '#FFF5F8'
                }
              }}
              onMouseLeave={(e) => {
                if (active !== l) {
                  e.currentTarget.style.color = '#6B5B63'
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              {l}
              {/* Petit point actif */}
              {active === l && (
                <span style={{
                  position: 'absolute',
                  bottom: '2px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  background: '#E8457A',
                }} />
              )}
            </a>
          ))}
        </div>

        {/* Actions - Desktop */}
        <div className="desktop-actions" style={{
          display: 'none',
          alignItems: 'center',
          gap: '10px',
        }}>
          {/* Bouton WhatsApp */}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            style={{
              background: 'linear-gradient(135deg, #3DB87A, #2DA86A)',
              color: '#FFFFFF',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: '13px',
              padding: '10px 20px',
              borderRadius: '14px',
              textDecoration: 'none',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s',
              boxShadow: '0 4px 16px rgba(61,184,122,0.25)',
              display: 'flex',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(61,184,122,0.35)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(61,184,122,0.25)'
            }}
          >
            {/* Effet de brillance */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
              transition: 'left 0.5s',
            }}
            className="shimmer"
            />
            <MessageCircle size={15} />
            Commander
            <Sparkles size={13} />
          </a>
        </div>

        {/* Bouton hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="hamburger-btn"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '42px',
            height: '42px',
            borderRadius: '14px',
            border: '1.5px solid #FFD6E7',
            background: menuOpen ? '#FFF0F5' : '#FFFFFF',
            cursor: 'pointer',
            color: '#E8457A',
            transition: 'all 0.3s',
            zIndex: 1001,
            position: 'relative',
            boxShadow: menuOpen ? '0 4px 16px rgba(255,107,157,0.15)' : 'none',
          }}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          <div style={{
            position: 'relative',
            width: '18px',
            height: '14px',
          }}>
            <span style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '2px',
              background: '#E8457A',
              borderRadius: '3px',
              transition: 'all 0.3s',
              transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
            }} />
            <span style={{
              position: 'absolute',
              top: '6px',
              left: 0,
              width: menuOpen ? '100%' : '65%',
              height: '2px',
              background: '#E8457A',
              borderRadius: '3px',
              transition: 'all 0.3s',
              opacity: menuOpen ? 0 : 1,
              marginLeft: menuOpen ? 0 : 'auto',
            }} />
            <span style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: '2px',
              background: '#E8457A',
              borderRadius: '3px',
              transition: 'all 0.3s',
              transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
            }} />
          </div>
        </button>

      </nav>

      {/* Overlay */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.4)',
        zIndex: 999,
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'auto' : 'none',
        transition: 'opacity 0.35s',
        backdropFilter: 'blur(4px)',
      }}
      onClick={() => setMenuOpen(false)}
      />

      {/* Menu mobile */}
      <div style={{
        position: 'fixed',
        top: '16px',
        right: '16px',
        width: 'min(340px, calc(100vw - 32px))',
        background: '#FFFFFF',
        zIndex: 1000,
        borderRadius: '24px',
        padding: '28px 24px 24px',
        boxShadow: '0 25px 70px rgba(0,0,0,0.2)',
        transform: menuOpen ? 'translateY(0) scale(1)' : 'translateY(-16px) scale(0.94)',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'auto' : 'none',
        transition: 'all 0.35s cubic-bezier(.34,1.56,.64,1)',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: 'calc(100vh - 32px)',
        overflow: 'auto',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
          paddingBottom: '20px',
          borderBottom: '1.5px solid #FFD6E7',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Heart size={18} color="#E8457A" fill="#E8457A" />
            <span style={{
              fontFamily: "'Pacifico', cursive",
              fontSize: '18px',
              color: '#E8457A',
            }}>Menu</span>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              border: '1.5px solid #FFD6E7',
              background: '#FFFFFF',
              color: '#E8457A',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#FFF0F5'
              e.currentTarget.style.borderColor = '#E8457A'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#FFFFFF'
              e.currentTarget.style.borderColor = '#FFD6E7'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Liens */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/ /g, '-')}`}
              onClick={() => handleLinkClick(l)}
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: active === l ? 800 : 700,
                fontSize: '15px',
                color: active === l ? '#E8457A' : '#3D2C33',
                background: active === l ? '#FFF0F5' : 'transparent',
                padding: '13px 18px',
                borderRadius: '14px',
                textDecoration: 'none',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
              onMouseEnter={(e) => {
                if (active !== l) e.currentTarget.style.background = '#FFF5F8'
              }}
              onMouseLeave={(e) => {
                if (active !== l) e.currentTarget.style.background = 'transparent'
              }}
            >
              {/* Icône par lien */}
              {l === 'Accueil' && <span style={{ fontSize: '16px' }}></span>}
              {l === 'Services' && <span style={{ fontSize: '16px' }}></span>}
              {l === 'Galerie' && <span style={{ fontSize: '16px' }}></span>}
              {l === 'Comment ça marche' && <span style={{ fontSize: '16px' }}></span>}
              {l === 'Contact' && <span style={{ fontSize: '16px' }}></span>}
              {l}
            </a>
          ))}
        </div>

        {/* Séparateur */}
        <div style={{
          height: '1.5px',
          background: 'linear-gradient(to right, #FFD6E7, transparent)',
          margin: '20px 0',
        }} />

        {/* Bouton WhatsApp */}
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          onClick={() => setMenuOpen(false)}
          style={{
            background: 'linear-gradient(135deg, #3DB87A, #2DA86A)',
            color: '#FFFFFF',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800,
            fontSize: '14px',
            padding: '16px 24px',
            borderRadius: '16px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: '0 6px 20px rgba(61,184,122,0.3)',
            transition: 'all 0.3s',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(61,184,122,0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(61,184,122,0.3)'
          }}
        >
          <MessageCircle size={18} />
          Commander sur WhatsApp
          <Sparkles size={14} />
        </a>

        {/* Petit texte */}
        <p style={{
          textAlign: 'center',
          fontFamily: "'Nunito', sans-serif",
          fontSize: '10px',
          color: '#C4A4B0',
          fontWeight: 600,
          marginTop: '16px',
        }}>
          Livraison en 1 à 2 semaines
        </p>
      </div>

      {/* Styles */}
      <style>{`
        @keyframes pulse-ring {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.1; }
        }
        
        @media (min-width: 769px) {
          .desktop-nav {
            display: flex !important;
            gap: 4px;
          }
          .desktop-actions {
            display: flex !important;
          }
          .hamburger-btn {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .desktop-actions {
            display: none !important;
          }
          .hamburger-btn {
            display: flex !important;
          }
        }
        
        .shimmer:hover {
          left: 100%;
        }
      `}</style>
    </>
  )
}

export default NavBar
import { useState, useEffect } from 'react'
import { Flower2, Sparkles, Clock, ShoppingBag, ChevronDown } from 'lucide-react'

const WHATSAPP = "https://wa.me/261344152451"

function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  return (
    <section id="accueil" style={{
      background: 'linear-gradient(145deg, #FF6B9D 0%, #E8457A 100%)',
      padding: 'clamp(50px, 8vw, 90px) clamp(16px, 5vw, 32px)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>

      {/* Décorations fond */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-50px',
        width: 'clamp(150px, 25vw, 250px)',
        height: 'clamp(150px, 25vw, 250px)',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.07)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-40px',
        left: '-40px',
        width: 'clamp(120px, 20vw, 200px)',
        height: 'clamp(120px, 20vw, 200px)',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)',
      }} />
      
      {/* Fleurs décoratives - cachées sur mobile */}
      <Flower2 size={22} style={{
        position: 'absolute',
        top: '12%',
        left: '8%',
        opacity: 0.2,
        color: 'white',
        display: window.innerWidth < 640 ? 'none' : 'block',
      }} />
      <Flower2 size={16} style={{
        position: 'absolute',
        top: '18%',
        right: '9%',
        opacity: 0.2,
        color: 'white',
        display: window.innerWidth < 640 ? 'none' : 'block',
      }} />
      <Flower2 size={14} style={{
        position: 'absolute',
        bottom: '20%',
        left: '15%',
        opacity: 0.18,
        color: 'white',
        display: window.innerWidth < 640 ? 'none' : 'block',
      }} />

      {/* Contenu principal */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'all 0.7s cubic-bezier(.34,1.56,.64,1)',
        width: '100%',
        maxWidth: '700px',
        margin: '0 auto',
        padding: '0 8px',
      }}>

        {/* Badge */}
        <div style={{
          display: 'inline-block',
          background: 'rgba(255,255,255,0.2)',
          color: '#FFFFFF',
          fontSize: 'clamp(9px, 1.2vw, 11px)',
          fontWeight: 800,
          padding: '5px 18px',
          borderRadius: '99px',
          marginBottom: 'clamp(14px, 2.5vw, 20px)',
          letterSpacing: '1.2px',
          fontFamily: "'Nunito', sans-serif",
          border: '1px solid rgba(255,255,255,0.3)',
        }}>
          HOUSSES DE TÉLÉPHONE • SUR COMMANDE
        </div>

        {/* Titre */}
        <h1 style={{
          fontFamily: "'Pacifico', cursive",
          fontSize: 'clamp(1.6rem, 5vw, 3rem)',
          color: '#FFFFFF',
          marginBottom: 'clamp(12px, 2vw, 18px)',
          lineHeight: 1.3,
          textShadow: '0 2px 16px rgba(0,0,0,0.12)',
          padding: '0 8px',
        }}>
          Ta housse parfaite,<br />livrée chez toi
          <Flower2
            size={window.innerWidth < 480 ? 20 : 28}
            style={{
              display: 'inline-block',
              marginLeft: '8px',
              opacity: 0.9,
              verticalAlign: 'middle',
            }}
          />
        </h1>

        {/* Description */}
        <p style={{
          color: 'rgba(255,255,255,0.92)',
          fontSize: 'clamp(13px, 1.6vw, 15px)',
          lineHeight: 1.8,
          maxWidth: '520px',
          margin: '0 auto clamp(24px, 4vw, 36px)',
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 600,
          padding: '0 12px',
        }}>
          Mami Kely te connecte aux meilleures housses des plateformes chinoises.
          <br />Commande sur WhatsApp — livraison en{' '}
          <strong style={{
            color: '#FFFFFF',
            textDecoration: 'underline',
            textDecorationColor: 'rgba(255,255,255,0.5)',
          }}>
            1 à 2 semaines
          </strong>.
        </p>

        {/* Boutons */}
        <div style={{
          display: 'flex',
          gap: 'clamp(10px, 2vw, 16px)',
          justifyContent: 'center',
          flexWrap: 'wrap',
          padding: '0 8px',
          marginBottom: 'clamp(20px, 3vw, 28px)',
        }}>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            style={{
              background: '#FFFFFF',
              color: '#E8457A',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(13px, 1.5vw, 15px)',
              padding: 'clamp(12px, 2vw, 14px) clamp(24px, 4vw, 32px)',
              borderRadius: '99px',
              textDecoration: 'none',
              boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'transform 0.2s, box-shadow 0.2s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.25)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.18)'
            }}
          >
            <ShoppingBag size={18} />
            Commander maintenant
            <Sparkles size={16} />
          </a>

          <a
            href="#services"
            style={{
              background: 'rgba(255,255,255,0.18)',
              color: '#FFFFFF',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(13px, 1.5vw, 15px)',
              padding: 'clamp(12px, 2vw, 14px) clamp(24px, 4vw, 32px)',
              borderRadius: '99px',
              textDecoration: 'none',
              border: '1.5px solid rgba(255,255,255,0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'background 0.2s',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.28)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.18)'
            }}
          >
            Nos services
            <ChevronDown size={18} />
          </a>
        </div>

        {/* Badge délai */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(255,255,255,0.14)',
          border: '1px solid rgba(255,255,255,0.28)',
          borderRadius: '99px',
          padding: 'clamp(8px, 1.5vw, 12px) clamp(16px, 3vw, 24px)',
          color: '#FFFFFF',
          fontFamily: "'Nunito', sans-serif",
          fontSize: 'clamp(11px, 1.3vw, 13px)',
          fontWeight: 700,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <Clock size={15} />
          Délai de livraison : 1 à 2 semaines
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: '#90EE90',
            display: 'inline-block',
            flexShrink: 0,
          }} />
        </div>

      </div>
    </section>
  )
}

export default Hero
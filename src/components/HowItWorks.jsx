import { useState, useEffect } from 'react'
import { MessageCircle, Search, ShoppingCart, Package, ArrowRight, Sparkles, Clock } from 'lucide-react'

const WHATSAPP = "https://wa.me/261344152451"

const steps = [
  {
    icon: <MessageCircle size={22} color="#FFFFFF" />,
    number: '01',
    title: 'Tu nous écris',
    description: 'Envoie-nous le modèle de ton téléphone sur WhatsApp.',
    color: '#3DB87A',
    gradient: 'linear-gradient(135deg, #3DB87A, #2DA86A)',
    shadow: 'rgba(61,184,122,0.35)',
  },
  {
    icon: <Search size={22} color="#FFFFFF" />,
    number: '02',
    title: 'On cherche pour toi',
    description: 'On compare les prix sur 5 plateformes chinoises.',
    color: '#FF6B9D',
    gradient: 'linear-gradient(135deg, #FF6B9D, #E8457A)',
    shadow: 'rgba(255,107,157,0.35)',
  },
  {
    icon: <ShoppingCart size={22} color="#FFFFFF" />,
    number: '03',
    title: 'Tu choisis',
    description: 'On t\'envoie les meilleures housses avec prix et avis.',
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
    shadow: 'rgba(139,92,246,0.35)',
  },
  {
    icon: <Package size={22} color="#FFFFFF" />,
    number: '04',
    title: 'Tu reçois',
    description: 'Livraison en 1 à 2 semaines directement chez toi.',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B, #FBBF24)',
    shadow: 'rgba(245,158,11,0.35)',
  },
]

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 200)
  }, [])

  return (
    <section id="comment-ça-marche" style={{
      background: '#FFFFFF',
      padding: 'clamp(60px, 8vw, 100px) clamp(16px, 4vw, 32px)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Décorations */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '-60px',
        width: 'clamp(200px, 30vw, 350px)',
        height: 'clamp(200px, 30vw, 350px)',
        background: 'radial-gradient(circle, rgba(255,107,157,0.05) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '5%',
        right: '-40px',
        width: 'clamp(150px, 25vw, 280px)',
        height: 'clamp(150px, 25vw, 280px)',
        background: 'radial-gradient(circle, rgba(232,69,122,0.04) 0%, transparent 70%)',
        borderRadius: '50%',
      }} />

      {/* Ligne de connexion (desktop uniquement) */}
      <div className="connection-line" style={{
        position: 'absolute',
        top: '52%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'min(75%, 750px)',
        height: '2px',
        background: 'linear-gradient(to right, #FFD6E7, #E8457A, #FFD6E7)',
        opacity: 0.5,
        zIndex: 0,
        display: 'none',
      }} />

      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: 'clamp(40px, 6vw, 60px)',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: '#FFF0F5',
          padding: '6px 18px',
          borderRadius: '99px',
          marginBottom: '14px',
        }}>
          <Sparkles size={14} color="#E8457A" />
          <span style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800,
            fontSize: '10px',
            color: '#E8457A',
            letterSpacing: '2.5px',
            textTransform: 'uppercase',
          }}>
            Processus simple
          </span>
          <Sparkles size={14} color="#E8457A" />
        </div>
        <h2 style={{
          fontFamily: "'Pacifico', cursive",
          fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
          color: '#3D2C33',
          marginBottom: '10px',
          lineHeight: 1.2,
        }}>
          Comment ça <span style={{ color: '#E8457A' }}>marche</span>
        </h2>
        <p style={{
          color: '#9B7B89',
          fontSize: 'clamp(13px, 1.4vw, 15px)',
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 600,
          maxWidth: '450px',
          margin: '0 auto',
        }}>
          En 4 étapes simples, ta housse parfaite arrive chez toi
        </p>
      </div>

      {/* Étapes */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
        gap: 'clamp(20px, 3vw, 32px)',
        maxWidth: '1100px',
        margin: '0 auto 48px',
        position: 'relative',
        zIndex: 1,
      }}>
        {steps.map((s, i) => (
          <div
            key={i}
            style={{
              position: 'relative',
              textAlign: 'center',
              padding: 'clamp(24px, 3vw, 32px) clamp(16px, 2vw, 24px)',
              background: activeStep === i ? '#FFFFFF' : 'transparent',
              borderRadius: '24px',
              border: activeStep === i ? '1.5px solid #FFD6E7' : '1.5px solid transparent',
              transition: 'all 0.3s cubic-bezier(.4,0,.2,1)',
              transform: activeStep === i ? 'translateY(-8px)' : 'none',
              boxShadow: activeStep === i
                ? `0 16px 40px ${s.shadow}`
                : 'none',
              opacity: isVisible ? 1 : 0,
              animation: isVisible ? `fadeInUp 0.5s ease ${i * 0.15}s forwards` : 'none',
            }}
            onMouseEnter={() => setActiveStep(i)}
            onMouseLeave={() => setActiveStep(null)}
          >
            {/* Cercle icône */}
            <div style={{
              width: 'clamp(60px, 8vw, 72px)',
              height: 'clamp(60px, 8vw, 72px)',
              borderRadius: '50%',
              background: s.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              boxShadow: `0 8px 24px ${s.shadow}`,
              transition: 'all 0.3s',
              transform: activeStep === i ? 'scale(1.1)' : 'scale(1)',
              position: 'relative',
            }}>
              {/* Anneau décoratif */}
              <div style={{
                position: 'absolute',
                inset: '-4px',
                borderRadius: '50%',
                border: `2px solid ${s.color}`,
                opacity: activeStep === i ? 0.5 : 0,
                transition: 'all 0.3s',
              }} />
              {s.icon}
            </div>

            {/* Numéro */}
            <div style={{
              position: 'absolute',
              top: '16px',
              right: '20px',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(28px, 4vw, 36px)',
              color: s.color,
              opacity: 0.08,
              lineHeight: 1,
            }}>
              {s.number}
            </div>

            {/* Titre */}
            <h3 style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(15px, 1.8vw, 17px)',
              color: '#3D2C33',
              marginBottom: '10px',
            }}>{s.title}</h3>

            {/* Description */}
            <p style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: 'clamp(12px, 1.3vw, 14px)',
              color: '#9B7B89',
              lineHeight: 1.7,
              fontWeight: 500,
            }}>{s.description}</p>

            {/* Flèche (sauf dernière étape) */}
            {i < steps.length - 1 && (
              <div style={{
                position: 'absolute',
                right: '-20px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#FFD6E7',
                display: window.innerWidth < 768 ? 'none' : 'block',
                transition: 'all 0.3s',
                opacity: activeStep === i ? 1 : 0.5,
              }}>
                <ArrowRight size={22} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Encadré délai + CTA */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Badge délai */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          background: '#FFF5F8',
          border: '2px solid #FFD6E7',
          borderRadius: '20px',
          padding: 'clamp(12px, 2vw, 16px) clamp(20px, 3vw, 32px)',
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(12px, 1.3vw, 14px)',
          color: '#3D2C33',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <span style={{
            background: '#E8457A',
            color: '#FFFFFF',
            padding: '4px 10px',
            borderRadius: '99px',
            fontSize: '10px',
            fontWeight: 900,
            letterSpacing: '0.5px',
          }}>
            INFO
          </span>
          <Clock size={16} color="#E8457A" />
          Toutes nos commandes sont sur commande
          <span style={{
            color: '#E8457A',
            fontWeight: 900,
          }}>
            • Livraison en 1 à 2 semaines max
          </span>
        </div>

        {/* Bouton WhatsApp */}
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'linear-gradient(135deg, #3DB87A, #2DA86A)',
            color: '#FFFFFF',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(14px, 1.5vw, 16px)',
            padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 40px)',
            borderRadius: '99px',
            textDecoration: 'none',
            boxShadow: '0 8px 28px rgba(61,184,122,0.35)',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(61,184,122,0.45)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 8px 28px rgba(61,184,122,0.35)'
          }}
        >
          <MessageCircle size={18} />
          Commencer ma commande
        </a>
      </div>

      {/* Styles */}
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

        @media (min-width: 769px) {
          .connection-line {
            display: block !important;
          }
        }
      `}</style>
    </section>
  )
}

export default HowItWorks
import { useState } from 'react'
import { Globe, ShoppingBag, Truck, Star, Shield, Zap, ChevronRight } from 'lucide-react'

const WHATSAPP = "https://wa.me/261344152451"

const platforms = [
  {
    name: 'PinDuoDuo',
    color: '#E8457A',
    gradient: 'linear-gradient(135deg, #E8457A, #FF6B9D)',
    icon: <Zap size={22} />,
    description: 'Prix ultra compétitifs',
    stats: 'Le moins cher',
    shadow: 'rgba(232,69,122,0.3)',
  },
  {
    name: 'AliExpress',
    color: '#FF6B37',
    gradient: 'linear-gradient(135deg, #FF6B37, #FF8C5A)',
    icon: <Globe size={22} />,
    description: 'Livraison internationale',
    stats: 'Le plus connu',
    shadow: 'rgba(255,107,55,0.3)',
  },
  {
    name: 'Taobao',
    color: '#FF5000',
    gradient: 'linear-gradient(135deg, #FF5000, #FF7A40)',
    icon: <ShoppingBag size={22} />,
    description: 'Choix immense',
    stats: 'Le plus varié',
    shadow: 'rgba(255,80,0,0.3)',
  },
  {
    name: '1688',
    color: '#E60012',
    gradient: 'linear-gradient(135deg, #E60012, #FF3B4A)',
    icon: <Truck size={22} />,
    description: 'Grossiste direct',
    stats: 'Prix usine',
    shadow: 'rgba(230,0,18,0.3)',
  },
  {
    name: 'Temu',
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
    icon: <Star size={22} />,
    description: 'Tendances mode',
    stats: 'Le plus tendance',
    shadow: 'rgba(139,92,246,0.3)',
  },
]

const features = [
  { icon: <Search size={16} />, text: 'Recherche multi-plateformes' },
  { icon: <Shield size={16} />, text: 'Avis vérifiés uniquement' },
  { icon: <Zap size={16} />, text: 'Meilleurs prix garantis' },
]

function Platforms() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section id="plateformes" style={{
      background: '#FFFFFF',
      padding: 'clamp(60px, 8vw, 100px) clamp(16px, 4vw, 32px)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Décorations */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: 'clamp(200px, 30vw, 350px)',
        height: 'clamp(200px, 30vw, 350px)',
        background: 'radial-gradient(circle, rgba(255,107,157,0.04) 0%, transparent 70%)',
        borderRadius: '50%',
        transform: 'translate(30%, -30%)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: 'clamp(150px, 25vw, 280px)',
        height: 'clamp(150px, 25vw, 280px)',
        background: 'radial-gradient(circle, rgba(232,69,122,0.03) 0%, transparent 70%)',
        borderRadius: '50%',
        transform: 'translate(-20%, 20%)',
      }} />

      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: 'clamp(32px, 5vw, 48px)',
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
          <Globe size={14} color="#E8457A" />
          <span style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800,
            fontSize: '10px',
            color: '#E8457A',
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            Partenaires
          </span>
        </div>
        <h2 style={{
          fontFamily: "'Pacifico', cursive",
          fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
          color: '#3D2C33',
          marginBottom: '10px',
          lineHeight: 1.2,
        }}>
          On cherche <span style={{ color: '#E8457A' }}>partout</span> pour toi
        </h2>
        <p style={{
          color: '#9B7B89',
          fontSize: 'clamp(13px, 1.4vw, 15px)',
          fontFamily: "'Nunito', sans-serif",
          fontWeight: 600,
          maxWidth: '500px',
          margin: '0 auto',
          lineHeight: 1.6,
        }}>
          On compare les prix sur les 5 plus grandes plateformes chinoises pour te dénicher la housse parfaite
        </p>
      </div>

      {/* Grille des plateformes */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
        gap: 'clamp(12px, 2vw, 20px)',
        maxWidth: '1000px',
        margin: '0 auto 40px',
        position: 'relative',
        zIndex: 1,
      }}>
        {platforms.map((p, i) => (
          <div
            key={i}
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #FFD6E7',
              borderRadius: 'clamp(16px, 2.5vw, 24px)',
              padding: 'clamp(20px, 3vw, 28px)',
              cursor: 'default',
              transition: 'all 0.3s cubic-bezier(.4,0,.2,1)',
              transform: hoveredIndex === i ? 'translateY(-6px)' : 'none',
              boxShadow: hoveredIndex === i
                ? `0 16px 40px ${p.shadow}`
                : '0 2px 12px rgba(0,0,0,0.04)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Barre colorée en haut */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: p.gradient,
              transform: hoveredIndex === i ? 'scaleX(1)' : 'scaleX(0)',
              transformOrigin: 'left',
              transition: 'transform 0.3s',
            }} />

            {/* Icône */}
            <div style={{
              width: 'clamp(46px, 6vw, 56px)',
              height: 'clamp(46px, 6vw, 56px)',
              borderRadius: 'clamp(14px, 2vw, 18px)',
              background: `linear-gradient(135deg, ${p.color}15, ${p.color}08)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
              color: p.color,
              transition: 'all 0.3s',
              transform: hoveredIndex === i ? 'scale(1.05) rotate(-5deg)' : 'none',
            }}>
              {p.icon}
            </div>

            {/* Nom */}
            <h3 style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(16px, 2vw, 19px)',
              color: '#3D2C33',
              marginBottom: '4px',
            }}>
              {p.name}
            </h3>

            {/* Description */}
            <p style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: 'clamp(11px, 1.2vw, 13px)',
              color: '#9B7B89',
              fontWeight: 600,
              marginBottom: '12px',
            }}>
              {p.description}
            </p>

            {/* Badge stats */}
            <span style={{
              display: 'inline-block',
              background: `linear-gradient(135deg, ${p.color}12, ${p.color}06)`,
              color: p.color,
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: '10px',
              padding: '5px 12px',
              borderRadius: '99px',
              letterSpacing: '0.5px',
            }}>
              {p.stats}
            </span>
          </div>
        ))}
      </div>

      {/* Features */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 'clamp(16px, 3vw, 32px)',
        maxWidth: '700px',
        margin: '0 auto 40px',
        position: 'relative',
        zIndex: 1,
      }}>
        {features.map((f, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(11px, 1.2vw, 13px)',
            color: '#6B5B63',
          }}>
            <span style={{
              color: '#E8457A',
              background: '#FFF0F5',
              padding: '6px',
              borderRadius: '8px',
              display: 'flex',
            }}>
              {f.icon}
            </span>
            {f.text}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
      }}>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: '#FFFFFF',
            color: '#E8457A',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 900,
            fontSize: 'clamp(13px, 1.4vw, 15px)',
            padding: 'clamp(12px, 2vw, 16px) clamp(24px, 4vw, 36px)',
            borderRadius: '99px',
            textDecoration: 'none',
            border: '2px solid #E8457A',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#E8457A'
            e.currentTarget.style.color = '#FFFFFF'
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(232,69,122,0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#FFFFFF'
            e.currentTarget.style.color = '#E8457A'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          Commande maintenant
          <ChevronRight size={18} />
        </a>
      </div>

      {/* Import manquant */}
      {typeof Search === 'undefined' && (
        <style>{`
          /* Fallback si Search n'est pas importé */
        `}</style>
      )}
    </section>
  )
}

// Ajout de l'import manquant
import { Search } from 'lucide-react'

export default Platforms
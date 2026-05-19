import { Heart, MessageCircle, Users } from 'lucide-react'
import logo from '../assets/logo.png'

const WHATSAPP = "https://wa.me/261344152451"
const FACEBOOK = "https://www.facebook.com/profile.php?id=61589236270412"

function Footer() {
  return (
    <footer style={{
      background: '#FFFFFF',
      borderTop: '1.5px solid #FFD6E7',
      padding: 'clamp(32px, 5vw, 48px) clamp(16px, 4vw, 32px)',
      textAlign: 'center',
    }}>

      {/* Logo + Nom */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '12px',
      }}>
        <img src={logo} alt="Mami Kely" style={{
          height: '44px',
          width: '44px',
          borderRadius: '50%',
          objectFit: 'cover',
        }} />
        <span style={{
          fontFamily: "'Pacifico', cursive",
          fontSize: '22px',
          color: '#E8457A',
        }}>Mami Kely</span>
      </div>

      <p style={{
        fontFamily: "'Nunito', sans-serif",
        fontSize: 'clamp(11px, 1.2vw, 13px)',
        color: '#9B7B89',
        fontWeight: 600,
        marginBottom: '20px',
        lineHeight: 1.6,
      }}>
        Ta housse parfaite, livrée chez toi en 1 à 2 semaines
      </p>

      {/* Réseaux sociaux */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        marginBottom: '24px',
      }}>
        {/* Facebook */}
        <a
          href={FACEBOOK}
          target="_blank"
          rel="noreferrer"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            background: '#FFF0F5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#E8457A',
            transition: 'all 0.25s',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#1877F2'
            e.currentTarget.style.color = '#FFFFFF'
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(24,119,242,0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#FFF0F5'
            e.currentTarget.style.color = '#E8457A'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
          aria-label="Facebook"
        >
          <Users size={20} />
        </a>

        {/* WhatsApp */}
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '14px',
            background: '#FFF0F5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#E8457A',
            transition: 'all 0.25s',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#3DB87A'
            e.currentTarget.style.color = '#FFFFFF'
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(61,184,122,0.3)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#FFF0F5'
            e.currentTarget.style.color = '#E8457A'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}
          aria-label="WhatsApp"
        >
          <MessageCircle size={20} />
        </a>
      </div>

      {/* Copyright */}
      <p style={{
        fontFamily: "'Nunito', sans-serif",
        fontSize: '11px',
        color: '#C4A4B0',
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '4px',
        flexWrap: 'wrap',
      }}>
        Mami Kely — 2026
      </p>

    </footer>
  )
}

export default Footer
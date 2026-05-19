import { MessageCircle, Heart } from 'lucide-react'

const WHATSAPP = "https://wa.me/261344152451"

function Contact() {
  return (
    <section id="contact" style={{
      background: 'linear-gradient(145deg, #FF6B9D 0%, #E8457A 100%)',
      padding: '80px 24px',
      textAlign: 'center',
    }}>

      <Heart size={40} color="white" style={{ marginBottom: '16px', opacity: 0.9 }} />
      
      <h2 style={{
        fontFamily: "'Pacifico', cursive",
        fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
        color: '#FFFFFF',
        marginBottom: '12px',
      }}>
        Prête à commander ?
      </h2>
      <p style={{
        color: 'rgba(255,255,255,0.9)',
        fontSize: '15px',
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 600,
        marginBottom: '36px',
        lineHeight: 1.7,
      }}>
        Envoie-nous un message sur WhatsApp avec ton modèle de téléphone,<br />
        et on s'occupe de tout pour toi !
      </p>

      <a href={WHATSAPP} target="_blank" rel="noreferrer" style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        background: '#FFFFFF',
        color: '#E8457A',
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 900,
        fontSize: '17px',
        padding: '16px 40px',
        borderRadius: '99px',
        textDecoration: 'none',
        boxShadow: '0 8px 28px rgba(0,0,0,0.2)',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <MessageCircle size={22} />
        Commander sur WhatsApp
      </a>

    </section>
  )
}

export default Contact
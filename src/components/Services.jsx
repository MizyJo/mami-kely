import { Search, DollarSign, Star, Truck, Smartphone, MessageCircle } from 'lucide-react'

const services = [
  {
    icon: <Search size={28} color="#E8457A" />,
    title: 'Recherche personnalisée',
    description: 'Tu nous dis ton modèle de téléphone, on trouve les plus belles housses pour toi.',
  },
  {
    icon: <DollarSign size={28} color="#E8457A" />,
    title: 'Prix imbattables',
    description: 'On compare les prix sur toutes les plateformes chinoises pour te dénicher la meilleure offre.',
  },
  {
    icon: <Star size={28} color="#E8457A" />,
    title: 'Avis vérifiés',
    description: 'On sélectionne uniquement les housses avec les meilleurs avis clients.',
  },
  {
    icon: <Truck size={28} color="#E8457A" />,
    title: 'Livraison 1 à 2 semaines',
    description: 'Commande aujourd\'hui, reçois ta housse dans 1 à 2 semaines maximum.',
  },
  {
    icon: <Smartphone size={28} color="#E8457A" />,
    title: 'Tous les modèles',
    description: 'iPhone, Samsung, Xiaomi, Huawei... on couvre toutes les marques de téléphone.',
  },
  {
    icon: <MessageCircle size={28} color="#E8457A" />,
    title: 'Commande WhatsApp',
    description: 'Envoie-nous un message avec ton modèle, on s\'occupe de tout pour toi.',
  },
]

function Services() {
  return (
    <section id="services" style={{
      background: '#FFFFFF',
      padding: '80px 24px',
      textAlign: 'center',
    }}>

      {/* Titre section */}
      <h2 style={{
        fontFamily: "'Pacifico', cursive",
        fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
        color: '#E8457A',
        marginBottom: '8px',
      }}>
        Nos services
      </h2>
      <p style={{
        color: '#9B7B89',
        fontSize: '14px',
        fontFamily: "'Nunito', sans-serif",
        fontWeight: 600,
        marginBottom: '48px',
      }}>
        Tout ce qu'il te faut pour trouver ta housse parfaite
      </p>

      {/* Grille de services */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        {services.map((s, i) => (
          <div key={i} style={{
            background: '#FFF5F8',
            border: '1px solid #FFD6E7',
            borderRadius: '20px',
            padding: '32px 24px 28px',
            transition: 'all 0.25s',
            cursor: 'default',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-6px)'
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(255,107,157,0.18)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}>
            <div style={{
              background: '#FFFFFF',
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
              border: '1.5px solid #FFD6E7',
            }}>
              {s.icon}
            </div>
            <h3 style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: '16px',
              color: '#3D2C33',
              marginBottom: '10px',
            }}>{s.title}</h3>
            <p style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: '13px',
              color: '#9B7B89',
              lineHeight: 1.7,
              fontWeight: 500,
            }}>{s.description}</p>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Services
import { useState, useEffect } from 'react'
import { Sparkles, Heart, ZoomIn } from 'lucide-react'

const WHATSAPP = "https://wa.me/261344152451"

// Import des images locales
import img1 from '../assets/1.jpeg'
import img2 from '../assets/2.jpeg'
import img3 from '../assets/3.jpeg'
import img4 from '../assets/4.jpeg'
import img5 from '../assets/5.jpeg'
import img6 from '../assets/6.jpeg'
import img7 from '../assets/7.jpeg'
import img8 from '../assets/8.jpeg'
import img9 from '../assets/9.jpeg'

const images = [
  { id: 1, src: img1, alt: 'Collection 1' },
  { id: 2, src: img2, alt: 'Collection 2' },
  { id: 3, src: img3, alt: 'Collection 3' },
  { id: 4, src: img4, alt: 'Collection 4' },
  { id: 5, src: img5, alt: 'Collection 5' },
  { id: 6, src: img6, alt: 'Collection 6' },
  { id: 7, src: img7, alt: 'Collection 7' },
  { id: 8, src: img8, alt: 'Collection 8' },
  { id: 9, src: img9, alt: 'Collection 9' },
]

function Gallery() {
  const [loadedImages, setLoadedImages] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)
  const [likedIds, setLikedIds] = useState([])

  useEffect(() => {
    images.forEach((_, i) => {
      setTimeout(() => {
        setLoadedImages(prev => [...prev, i])
      }, i * 80)
    })
  }, [])

  const toggleLike = (e, id) => {
    e.stopPropagation()
    setLikedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  return (
    <>
      <section id="galerie" style={{
        background: '#FFFFFF',
        padding: 'clamp(60px, 8vw, 100px) clamp(16px, 4vw, 40px)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Décorations */}
        <div style={{
          position: 'absolute',
          top: '-80px',
          right: '-80px',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,107,157,0.06) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-60px',
          left: '-60px',
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232,69,122,0.05) 0%, transparent 70%)',
        }} />

        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: 'clamp(36px, 5vw, 56px)',
          position: 'relative',
          zIndex: 1,
        }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '12px',
            background: '#FFF0F5',
            padding: '6px 20px',
            borderRadius: '99px',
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
              Galerie
            </span>
            <Sparkles size={14} color="#E8457A" />
          </div>
          <h2 style={{
            fontFamily: "'Pacifico', cursive",
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            color: '#3D2C33',
            marginBottom: '8px',
            lineHeight: 1.2,
          }}>
            Des housses qui font <span style={{ color: '#E8457A' }}>rêver</span>
          </h2>
          <p style={{
            color: '#9B7B89',
            fontSize: 'clamp(13px, 1.4vw, 15px)',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 600,
            maxWidth: '400px',
            margin: '0 auto',
          }}>
            Laisse-toi inspirer par notre collection tendance
          </p>
        </div>

        {/* Grille */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 'clamp(10px, 1.5vw, 16px)',
          maxWidth: '800px',
          margin: '0 auto 40px',
          position: 'relative',
          zIndex: 1,
        }}>
          {images.map((img, i) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              onMouseEnter={() => setHoveredId(img.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                position: 'relative',
                aspectRatio: '1',
                borderRadius: 'clamp(16px, 2.5vw, 24px)',
                overflow: 'hidden',
                cursor: 'pointer',
                opacity: loadedImages.includes(i) ? 1 : 0,
                transform: loadedImages.includes(i)
                  ? 'translateY(0) scale(1)'
                  : 'translateY(40px) scale(0.9)',
                transition: `
                  opacity 0.5s ease ${i * 0.08}s,
                  transform 0.5s cubic-bezier(.34,1.56,.64,1) ${i * 0.08}s,
                  box-shadow 0.3s ease
                `,
                boxShadow: hoveredId === img.id
                  ? '0 16px 40px rgba(232,69,122,0.2)'
                  : '0 4px 16px rgba(0,0,0,0.05)',
                ...(i === 0 && {
                  gridColumn: 'span 2',
                  gridRow: 'span 2',
                  borderRadius: 'clamp(20px, 3vw, 28px)',
                }),
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s cubic-bezier(.4,0,.2,1)',
                  transform: hoveredId === img.id ? 'scale(1.1)' : 'scale(1)',
                }}
              />

              {/* Gradient overlay au hover */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: `
                  linear-gradient(
                    180deg,
                    transparent 40%,
                    rgba(232,69,122,0.6) 100%
                  )
                `,
                opacity: hoveredId === img.id ? 1 : 0,
                transition: 'opacity 0.35s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                padding: 'clamp(12px, 2vw, 20px)',
                gap: '8px',
              }}>

                {/* Icône zoom */}
                <ZoomIn
                  size={28}
                  color="white"
                  style={{
                    opacity: hoveredId === img.id ? 1 : 0,
                    transform: hoveredId === img.id ? 'translateY(0)' : 'translateY(10px)',
                    transition: 'all 0.3s ease 0.05s',
                    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))',
                  }}
                />

                {/* Badge */}
                <span style={{
                  background: 'rgba(255,255,255,0.95)',
                  color: '#E8457A',
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(10px, 1vw, 12px)',
                  padding: '6px 16px',
                  borderRadius: '99px',
                  opacity: hoveredId === img.id ? 1 : 0,
                  transform: hoveredId === img.id ? 'translateY(0)' : 'translateY(10px)',
                  transition: 'all 0.3s ease 0.1s',
                  backdropFilter: 'blur(4px)',
                }}>
                  Agrandir
                </span>
              </div>

              {/* Bouton like */}
              <button
                onClick={(e) => toggleLike(e, img.id)}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  width: 'clamp(30px, 4vw, 38px)',
                  height: 'clamp(30px, 4vw, 38px)',
                  borderRadius: '50%',
                  border: 'none',
                  background: likedIds.includes(img.id)
                    ? '#E8457A'
                    : 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(8px)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.25s',
                  color: likedIds.includes(img.id) ? '#FFFFFF' : '#9B7B89',
                  opacity: hoveredId === img.id || likedIds.includes(img.id) ? 1 : 0,
                  transform: (hoveredId === img.id || likedIds.includes(img.id))
                    ? 'scale(1)'
                    : 'scale(0.8)',
                }}
              >
                <Heart
                  size={14}
                  fill={likedIds.includes(img.id) ? '#FFFFFF' : 'none'}
                />
              </button>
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
              background: 'linear-gradient(135deg, #FF6B9D, #E8457A)',
              color: '#FFFFFF',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(14px, 1.5vw, 16px)',
              padding: 'clamp(14px, 2vw, 18px) clamp(28px, 4vw, 42px)',
              borderRadius: '99px',
              textDecoration: 'none',
              boxShadow: '0 8px 30px rgba(232,69,122,0.35)',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 12px 36px rgba(232,69,122,0.45)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(232,69,122,0.35)'
            }}
          >
            <Sparkles size={18} />
            Je veux la mienne
            <Sparkles size={18} />
          </a>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.92)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(16px, 4vw, 40px)',
            cursor: 'zoom-out',
            backdropFilter: 'blur(10px)',
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div style={{
            position: 'relative',
            maxWidth: 'min(90vw, 550px)',
            width: '100%',
          }}>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              style={{
                width: '100%',
                aspectRatio: '1',
                objectFit: 'cover',
                borderRadius: '28px',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
                animation: 'zoomIn 0.4s cubic-bezier(.34,1.56,.64,1)',
              }}
            />
            {/* Compteur */}
            <div style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(10px)',
              color: '#FFFFFF',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 700,
              fontSize: '12px',
              padding: '6px 14px',
              borderRadius: '99px',
            }}>
              {selectedImage.id} / {images.length}
            </div>
          </div>

          {/* Bouton commander */}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              bottom: 'clamp(24px, 5vw, 40px)',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#3DB87A',
              color: '#FFFFFF',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 800,
              fontSize: '14px',
              padding: '14px 28px',
              borderRadius: '99px',
              textDecoration: 'none',
              boxShadow: '0 8px 24px rgba(61,184,122,0.4)',
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateX(-50%) translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 12px 28px rgba(61,184,122,0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateX(-50%) translateY(0)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(61,184,122,0.4)'
            }}
          >
            Commander ce style
          </a>
        </div>
      )}

      <style>{`
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.85);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  )
}

export default Gallery
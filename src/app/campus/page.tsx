'use client';
import Link from 'next/link';
import Image from 'next/image';

const facilities = [
  { icon: '🏫', title: 'Bright Classrooms', desc: 'Spacious, colorful, air-conditioned classrooms with smart boards, reading corners, and age-appropriate furniture.' },
  { icon: '🛝', title: 'Safe Playground', desc: 'Large outdoor play area with swings, slides, climbing frames, and a sand pit — all with soft rubber flooring.' },
  { icon: '🎨', title: 'Art & Craft Studio', desc: 'A dedicated creative space stocked with paints, clay, paper, and recycled materials for artistic expression.' },
  { icon: '🎵', title: 'Music Room', desc: 'A soundproofed music room with keyboards, drums, xylophones, and other instruments.' },
  { icon: '📚', title: 'Mini Library', desc: '1000+ colorful picture books, story books, and learning games to build a love of reading.' },
  { icon: '🖥️', title: 'Computer Lab', desc: '20 child-friendly computers with educational software and weekly digital literacy sessions.' },
  { icon: '🍽️', title: 'Dining Hall', desc: 'A cheerful dining space where fresh, nutritious meals are served daily.' },
  { icon: '🏥', title: 'Wellness Room', desc: 'A dedicated sick bay with a trained nurse on duty every day, and a counseling room.' },
];

const photos = [
  { src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80', caption: 'Our Classrooms' },
  { src: '/playtime.jpeg', caption: 'Play Time' },
  { src: '/artstudio.jpeg', caption: 'Art Studio' },
  { src: '/learningtogether.jpeg', caption: 'Learning Together' },
  { src: '/storytime.jpg', caption: 'Story Time' },
  { src: '/sciencefun.jpeg', caption: 'Science Fun' },
];

export default function Campus() {
  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)', transition: 'background 0.3s ease, color 0.3s ease' }}>
      {/* Hero Section - Theme Aware */}
      <section style={{ background: 'linear-gradient(135deg, var(--accent-light), var(--bg))', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Explore Our Space</p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, marginBottom: 20 }}>Our Beautiful Campus 🏫</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 18, lineHeight: 1.8 }}>
            Spread across 12,000 sq. ft., our campus is thoughtfully designed to be a second home for your child — safe, joyful, and full of opportunities.
          </p>
        </div>
      </section>

      {/* Campus Photo Gallery - Theme Aware Grid */}
      <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12 }}>Campus Photo Gallery 📸</h2>
            <p style={{ color: 'var(--text-muted)' }}>A glimpse into the vibrant world inside Sunshine Kids</p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: 24 
          }}>
            {photos.map((p, i) => (
              <div 
                key={i} 
                className="gallery-card"
                style={{ 
                  borderRadius: 18, 
                  overflow: 'hidden', 
                  boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
                  background: 'var(--nav-bg)',
                  border: '1px solid rgba(128,128,128,0.08)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s'
                }}
              >
                <Image src={p.src} alt={p.caption} width={400} height={280}
                  style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }} />
                <div style={{ padding: '14px 18px', background: 'var(--primary-light)', textAlign: 'center' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14 }}>📷 {p.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities - Theme Aware */}
      <section style={{ padding: '80px 24px', background: 'var(--bg2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 12 }}>World-Class Facilities 🌟</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {facilities.map(f => (
              <div 
                key={f.title} 
                className="facility-card"
                style={{ 
                  background: 'var(--nav-bg)', 
                  borderRadius: 20, 
                  padding: 28, 
                  boxShadow: '0 4px 16px rgba(0,0,0,0.04)', 
                  borderLeft: '4px solid var(--primary)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s'
                }}
              >
                <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: 19, color: 'var(--text)', marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scoped styles for hover transitions */}
      <style>{`
        .gallery-card:hover, .facility-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.08) !important;
        }
      `}</style>
    </div>
  );
}
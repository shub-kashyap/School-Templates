import Image from 'next/image';
import Link from 'next/link';

const programs = [
  {
    title: 'Playgroup', age: '1.5 – 3 Years', icon: '🎈', color: '#FFE8D6', accent: '#FF6B35',
    img: '/sciencefun.jpeg',
    desc: 'Our Playgroup is the perfect first step for your little one. In a warm, stimulating environment, toddlers explore colors, textures, music, and social interaction through guided play.',
    highlights: ['Sensory play activities', 'Music & movement', 'Basic social skills', 'Toilet training support', 'Storytime & rhymes', 'Parent-child bonding sessions'],
  },
  {
    title: 'Nursery', age: '3 – 4 Years', icon: '🌱', color: '#E8F5E9', accent: '#4CAF50',
    img: '/storytime.jpg',
    desc: 'Nursery introduces children to a more structured environment while keeping learning fun. Children develop language skills, creative thinking, and begin understanding numbers and letters.',
    highlights: ['Pre-reading & pre-writing', 'Art & craft projects', 'Outdoor exploration', 'Show & tell sessions', 'Introduction to numbers', 'Group activities & games'],
  },
  {
    title: 'Junior KG', age: '4 – 5 Years', icon: '🔤', color: '#E3F2FD', accent: '#2196F3',
    img: '/kids6.png',
    desc: 'Junior KG is where real academic foundations are built. Children learn phonics, sight words, basic math concepts, and science through hands-on experiments and interactive activities.',
    highlights: ['Phonics & reading readiness', 'Math concepts (1–50)', 'Basic science experiments', 'Computer introduction', 'Drawing & coloring', 'Field trips & nature walks'],
  },
  {
    title: 'Senior KG', age: '5 – 6 Years', icon: '🔭', color: '#F3E5F5', accent: '#9C27B0',
    img: '/kid1.png',
    desc: 'Senior KG prepares children for Class 1 with confidence. Advanced literacy, numeracy, critical thinking, and project-based learning make learning an exciting adventure.',
    highlights: ['Reading simple books', 'Writing sentences', 'Math (1–100, addition)', 'Environmental science', 'Public speaking skills', 'Digital literacy basics'],
  },
];

const extras = [
  { icon: '🎵', title: 'Music & Dance', desc: 'Weekly sessions with trained music and dance teachers to nurture artistic talent.' },
  { icon: '⚽', title: 'Sports & Yoga', desc: 'Age-appropriate physical activities to build coordination, strength, and discipline.' },
  { icon: '🖥️', title: 'Computer Lab', desc: 'Fun, age-appropriate computer sessions to introduce digital literacy early.' },
  { icon: '🎭', title: 'Drama & Theatre', desc: 'Annual plays and skits to build confidence, expression, and public speaking.' },
  { icon: '🌿', title: 'Nature & Science', desc: 'Garden visits, mini-experiments, and nature walks to spark scientific curiosity.' },
  { icon: '📖', title: 'Library Time', desc: 'Dedicated library sessions with 1000+ books to nurture a love of reading.' },
];

export default function Programs() {
  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, var(--accent-light), var(--bg))', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>What We Teach</p>
          <h1 className="section-title">Our Learning Programs 📚</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 18, lineHeight: 1.8 }}>
            Carefully designed programs for children aged 1.5 to 6 years, blending internationally inspired curriculum with the warmth of Indian values.
          </p>
        </div>
      </section>

      {programs.map((p, i) => (
        <section key={p.title} style={{ padding: '80px 24px', background: i % 2 === 0 ? 'white' : 'var(--bg)' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', direction: i % 2 === 1 ? 'rtl' : 'ltr' }}>
            <div style={{ direction: 'ltr' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: p.color, padding: '6px 18px', borderRadius: 50, marginBottom: 20, border: `1px solid ${p.accent}30` }}>
                <span style={{ fontSize: 20 }}>{p.icon}</span>
                <span style={{ color: p.accent, fontWeight: 700, fontSize: 14 }}>Ages {p.age}</span>
              </div>
              <h2 style={{ fontSize: 36, fontWeight: 800, color: 'var(--text)', marginBottom: 16 }}>{p.title} Program</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, fontSize: 16, marginBottom: 28 }}>{p.desc}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 32 }}>
                {p.highlights.map(h => (
                  <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ color: p.accent, fontWeight: 700 }}>✓</span>
                    <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{h}</span>
                  </div>
                ))}
              </div>
              <Link href="/admissions" style={{ background: p.accent, color: 'white', padding: '12px 28px', borderRadius: 50, fontWeight: 700, textDecoration: 'none', fontSize: 15 }}>Enroll in {p.title} →</Link>
            </div>
            <div style={{ direction: 'ltr', borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
              <Image src={p.img} alt={p.title} width={500} height={380} style={{ width: '100%', height: 380, objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
          <style>{`@media(max-width:768px){section > div{grid-template-columns:1fr!important;direction:ltr!important}}`}</style>
        </section>
      ))}

      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #1A1A2E, #16213E)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px,4vw,38px)', fontWeight: 800, color: 'white', marginBottom: 16 }}>Extra-Curricular Activities 🌟</h2>
            <p style={{ color: '#aaa', fontSize: 17 }}>Because learning goes beyond the classroom!</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {extras.map(e => (
              <div key={e.title} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 18, padding: 28, display: 'flex', gap: 18 }}>
                <div style={{ fontSize: 36, flexShrink: 0 }}>{e.icon}</div>
                <div>
                  <h3 style={{ color: '#FFD93D', fontWeight: 700, marginBottom: 8 }}>{e.title}</h3>
                  <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.7 }}>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

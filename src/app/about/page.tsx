import Image from 'next/image';
import Link from 'next/link';

const team = [
  { name: 'Mrs. Sunita Verma', role: 'Principal & Founder', exp: '20+ years', emoji: '👩‍🏫' },
  { name: 'Mrs. Pooja Agarwal', role: 'Head of Curriculum', exp: '14 years', emoji: '📚' },
  { name: 'Mr. Ravi Kumar', role: 'Activity Coordinator', exp: '10 years', emoji: '🎨' },
  { name: 'Mrs. Anita Singh', role: 'Child Psychologist', exp: '12 years', emoji: '🧠' },
];

const values = [
  { icon: '💛', title: 'Love & Nurturing', desc: 'We treat every child with warmth, patience, and genuine care — just like family.' },
  { icon: '🌍', title: 'Inclusive Environment', desc: 'Every child is unique and celebrated. We embrace diversity and individual learning styles.' },
  { icon: '🎯', title: 'Holistic Development', desc: 'We focus on emotional, social, physical, and cognitive growth — not just academics.' },
  { icon: '🤝', title: 'Parent Partnership', desc: 'We believe parents are co-educators. Open communication is at the heart of our approach.' },
];

export default function About() {
  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, var(--accent-light), var(--bg))', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Our Story</p>
          <h1 className="section-title">About Sunshine Kids School 🌟</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 18, lineHeight: 1.8 }}>
            Founded in 2005, Sunshine Kids began with a simple dream — to create a school where every child feels loved, curious, and confident. Today, we&apos;re proud to have nurtured over 5,000+ children across 18+ years.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'var(--nav-bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 20, color: 'var(--text)' }}>A Place Where Magic Happens Every Day ✨</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: 20, fontSize: 16 }}>
              At Sunshine Kids, we believe the early years are the most critical in a child&apos;s life. Our approach blends play-based learning with structured curriculum inspired by the best international early childhood education practices.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: 28, fontSize: 16 }}>
              Our spacious, colorful classrooms are designed to spark curiosity. Every corner — from the reading nook to the art studio to the music room — is created with your child&apos;s development in mind.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {[['5000+', 'Alumni', '#FF6B35', 'var(--primary-light)'], ['18', 'Years', '#4CAF50', '#E8F5E9'], ['15+', 'Awards', '#2196F3', '#E3F2FD']].map(([n, l, c, bg]) => (
                <div key={l} style={{ textAlign: 'center', background: bg, borderRadius: 16, padding: '20px 24px' }}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: c }}>{n}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
            <Image src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=600&q=80" alt="Kids learning" width={600} height={450} style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>
        <style>{`@media(max-width:768px){section > div{grid-template-columns:1fr!important}}`}</style>
      </section>

      <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-sub">The beliefs that guide everything we do at Sunshine Kids.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28 }}>
            {values.map(v => (
              <div key={v.title} style={{ background: 'var(--nav-bg)', borderRadius: 20, padding: 32, textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{v.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: 20, marginBottom: 12, color: 'var(--text)' }}>{v.title}</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 15 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: 'var(--nav-bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="section-title">Meet Our Wonderful Team 👨‍👩‍👧‍👦</h2>
            <p className="section-sub">Passionate educators dedicated to making every child&apos;s journey extraordinary.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 28 }}>
            {team.map(m => (
              <div key={m.name} style={{ background: 'linear-gradient(135deg, #FFF9F0, #FFF3EE)', borderRadius: 20, padding: 32, textAlign: 'center', border: '1px solid #FFE0CC' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B35, #FFD93D)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 16px' }}>{m.emoji}</div>
                <h3 style={{ fontWeight: 800, fontSize: 17, color: 'var(--text)', marginBottom: 6 }}>{m.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{m.role}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Experience: {m.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', background: 'linear-gradient(135deg, #4CAF50, #45A049)', textAlign: 'center' }}>
        <h2 style={{ fontSize: 32, fontWeight: 900, color: 'white', marginBottom: 16 }}>Come Visit Us! 🏫</h2>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 17, marginBottom: 28 }}>Schedule a school tour and see the magic for yourself.</p>
        <Link href="/contact" style={{ background: 'var(--nav-bg)', color: '#4CAF50', padding: '14px 36px', borderRadius: 50, fontWeight: 800, fontSize: 16, textDecoration: 'none' }}>Book a Visit →</Link>
      </section>
    </div>
  );
}

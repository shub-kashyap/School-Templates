import Link from 'next/link';

const steps = [
  { num: '01', title: 'Fill Online Form', desc: 'Complete our simple online inquiry form or visit us in person. Takes just 5 minutes!', icon: '📝' },
  { num: '02', title: 'School Visit', desc: 'Schedule a campus tour to meet our teachers and see the facilities for yourself.', icon: '🏫' },
  { num: '03', title: 'Interaction Session', desc: 'A friendly, relaxed interaction with our teachers to understand your child\'s needs.', icon: '🤝' },
  { num: '04', title: 'Complete Enrollment', desc: 'Submit documents and fees to secure your child\'s seat. Welcome to the family!', icon: '🎉' },
];

const fees = [
  { program: 'Playgroup', age: '1.5–3 yrs', monthly: '₹3,500', admission: '₹8,000', annual: '₹5,000' },
  { program: 'Nursery', age: '3–4 yrs', monthly: '₹4,000', admission: '₹8,000', annual: '₹5,000' },
  { program: 'Junior KG', age: '4–5 yrs', monthly: '₹4,500', admission: '₹10,000', annual: '₹6,000' },
  { program: 'Senior KG', age: '5–6 yrs', monthly: '₹5,000', admission: '₹10,000', annual: '₹6,000' },
];

const docs = ['Birth Certificate (original + photocopy)', 'Aadhar Card of child and parent', '4 passport size photos of child', '2 photos of parent/guardian', 'Previous school records (if any)', 'Address proof (utility bill / rent agreement)', 'Blood group certificate'];

export default function Admissions() {
  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, var(--accent-light), var(--bg))', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary-light)', padding: '8px 20px', borderRadius: 50, marginBottom: 20 }}>
            <span>🎒</span><span style={{ color: 'var(--primary)', fontWeight: 700 }}>Admissions Open for 2025–26 Session</span>
          </div>
          <h1 className="section-title">Join the Sunshine Family! 🌟</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 18, lineHeight: 1.8 }}>
            Secure your child&apos;s seat in one of Kanpur&apos;s most loved schools. Limited seats available — don&apos;t miss out!
          </p>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '80px 24px', background: 'var(--nav-bg)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 className="section-title">Simple 4-Step Admission Process</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 28 }}>
            {steps.map((s, i) => (
              <div key={s.num} style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B35, #FFD93D)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 30 }}>{s.icon}</div>
                <div style={{ position: 'absolute', top: 8, left: '58%', fontWeight: 900, color: 'var(--primary)', opacity: 0.3, fontSize: 40 }}>{s.num}</div>
                <h3 style={{ fontWeight: 800, fontSize: 18, color: 'var(--text)', marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
                {i < 3 && <div style={{ display: 'none' }}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title">Fee Structure 2025–26 💰</h2>
            <p className="section-sub">Transparent, affordable fees with no hidden charges.</p>
          </div>
          <div style={{ background: 'var(--nav-bg)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', background: 'var(--dark)', padding: '16px 24px', gap: 16 }}>
              {['Program', 'Age Group', 'Monthly Fee', 'Admission Fee'].map(h => (
                <div key={h} style={{ color: '#FFD93D', fontWeight: 700, fontSize: 14 }}>{h}</div>
              ))}
            </div>
            {fees.map((f, i) => (
              <div key={f.program} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', padding: '18px 24px', gap: 16, background: i % 2 === 0 ? 'white' : 'var(--bg)', borderBottom: '1px solid #f0f0f0' }}>
                <div style={{ fontWeight: 700, color: 'var(--primary)' }}>{f.program}</div>
                <div style={{ color: 'var(--text-muted)' }}>{f.age}</div>
                <div style={{ fontWeight: 600, color: 'var(--text)' }}>{f.monthly}</div>
                <div style={{ fontWeight: 600, color: '#4CAF50' }}>{f.admission}</div>
              </div>
            ))}
            <div style={{ padding: '16px 24px', background: 'var(--primary-light)', fontSize: 13, color: 'var(--text-muted)' }}>
              * Annual charges: ₹5,000–6,000 (includes books, uniform set, and activity supplies). Bus facility available separately.
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginTop: 28 }}>
            {['Sibling Discount: 10%', 'Annual Payment: 5% Off', 'EMI Available', 'Scholarships for Merit'].map(o => (
              <div key={o} style={{ background: 'var(--nav-bg)', border: '1px solid #FFD93D', borderRadius: 12, padding: '14px 20px', textAlign: 'center', fontWeight: 600, color: 'var(--text)', fontSize: 14 }}>🌟 {o}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents */}
      <section style={{ padding: '80px 24px', background: 'var(--nav-bg)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title">Documents Required 📄</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 14, marginTop: 36, textAlign: 'left' }}>
            {docs.map(d => (
              <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg)', borderRadius: 12, padding: '14px 18px' }}>
                <span style={{ color: '#4CAF50', fontWeight: 700, flexShrink: 0 }}>✓</span>
                <span style={{ color: '#444', fontSize: 14 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, #9C27B0, #7B1FA2)', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🎓</div>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: 'white', marginBottom: 16 }}>Start Your Child&apos;s Journey Today!</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 17, marginBottom: 36, lineHeight: 1.7 }}>
            Visit us Monday–Saturday between 9 AM and 1 PM, or give us a call. We&apos;d love to meet your family!
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" style={{ background: 'var(--nav-bg)', color: '#9C27B0', padding: '14px 36px', borderRadius: 50, fontWeight: 800, fontSize: 16, textDecoration: 'none' }}>Contact Us →</Link>
            <a href="tel:+919876543210" style={{ background: 'transparent', color: 'white', padding: '14px 36px', borderRadius: 50, fontWeight: 800, fontSize: 16, textDecoration: 'none', border: '2px solid white' }}>📞 Call Now</a>
          </div>
        </div>
      </section>
    </div>
  );
}

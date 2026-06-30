import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#FDFBF7', color: '#4A4A4A', padding: '64px 24px 32px', borderTop: '2px solid #F0EAD6' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 48, marginBottom: 48 }}>
          
          {/* Branding Section */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #FFD93D, #FF6B35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🌟</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 18, color: '#2D2D2D' }}>Sunshine Kids</div>
                <div style={{ fontSize: 11, color: '#D4A017', fontWeight: 700, letterSpacing: '0.5px' }}>SCHOOL & DAYCARE</div>
              </div>
            </div>
            <p style={{ color: '#777', lineHeight: 1.8, fontSize: 14 }}>
              Nurturing young minds since 2005. A place where every child shines bright and discovers the joy of learning.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 20, color: '#D4A017', textTransform: 'uppercase', fontSize: 13, letterSpacing: '1px' }}>Quick Links</h4>
            {[['/', 'Home'], ['/about', 'About Us'], ['/programs', 'Programs'], ['/campus', 'Campus'], ['/admissions', 'Admissions'], ['/contact', 'Contact']].map(([href, label]) => (
              <Link key={href} href={href} style={{ display: 'block', color: '#5C5C5C', textDecoration: 'none', marginBottom: 10, fontSize: 14, fontWeight: 500 }}>
                → {label}
              </Link>
            ))}
          </div>

          {/* Programs */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 20, color: '#D4A017', textTransform: 'uppercase', fontSize: 13, letterSpacing: '1px' }}>Programs</h4>
            {['Playgroup (1.5–3 yrs)', 'Nursery (3–4 yrs)', 'Junior KG (4–5 yrs)', 'Senior KG (5–6 yrs)', 'After School Care', 'Summer Camp'].map(p => (
              <p key={p} style={{ color: '#5C5C5C', fontSize: 14, marginBottom: 10 }}>✨ {p}</p>
            ))}
          </div>

          {/* Contact Us */}
          <div>
            <h4 style={{ fontWeight: 700, marginBottom: 20, color: '#D4A017', textTransform: 'uppercase', fontSize: 13, letterSpacing: '1px' }}>Contact Us</h4>
            <p style={{ color: '#5C5C5C', fontSize: 14, marginBottom: 12 }}>📍 123 Sunshine Avenue, Kanpur</p>
            <p style={{ color: '#5C5C5C', fontSize: 14, marginBottom: 12 }}>📞 +91 98765 43210</p>
            <p style={{ color: '#5C5C5C', fontSize: 14, marginBottom: 12 }}>✉️ hello@sunshinekids.in</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                <div key={i} style={{ width: 38, height: 38, borderRadius: '8px', background: '#F0EAD6', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }}>{icon}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid #E6DDC6', paddingTop: 24, textAlign: 'center', color: '#999', fontSize: 13 }}>
          © 2025 Sunshine Kids School & Daycare. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
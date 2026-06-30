'use client';
import { useState } from 'react';

const faqs = [
  { q: 'What are the school timings?', a: 'School hours are 8:00 AM to 12:30 PM. Extended daycare is available till 6:00 PM for working parents.' },
  { q: 'Do you provide a bus facility?', a: 'Yes! We have school buses covering major areas in Kanpur. Bus fee ranges from ₹800–1,200/month depending on the route.' },
  { q: 'What is the teacher-to-child ratio?', a: 'We maintain a 1:8 ratio for Playgroup and Nursery, and 1:12 for KG classes to ensure personal attention.' },
  { q: 'Do you provide meals?', a: 'Yes, we provide a healthy mid-morning snack and lunch. The weekly menu is shared with parents every Monday.' },
  { q: 'Are there any summer programs?', a: 'Yes! We run a 6-week Summer Camp every May–June with art, sports, dance, coding, and cooking activities.' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', child: '', program: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSent(true);
      } else {
        setError(data.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('Failed to connect to the server. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, var(--accent-light), var(--bg))', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Get In Touch</p>
          <h1 className="section-title">We&apos;d Love to Hear From You 💬</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 18, lineHeight: 1.8 }}>
            Have questions? Want to visit? Or just want to say hello? Reach out — we&apos;re always happy to talk about your child!
          </p>
        </div>
      </section>

      {/* Contact info + Form */}
      <section style={{ padding: '80px 24px', background: 'var(--nav-bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 60 }}>
          {/* Info */}
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: 'var(--text)', marginBottom: 32 }}>Find Us</h2>
            {[
              { icon: '📍', title: 'Address', lines: ['123 Sunshine Avenue,', 'Civil Lines, Kanpur,', 'Uttar Pradesh – 208001'] },
              { icon: '📞', title: 'Phone', lines: ['+91 98765 43210', '+91 87654 32109 (Admissions)'] },
              { icon: '✉️', title: 'Email', lines: ['hello@sunshinekids.in', 'admissions@sunshinekids.in'] },
              { icon: '🕐', title: 'School Hours', lines: ['Mon – Fri: 8:00 AM – 12:30 PM', 'Daycare: till 6:00 PM', 'Saturday: 9:00 AM – 1:00 PM'] },
            ].map(c => (
              <div key={c.title} style={{ display: 'flex', gap: 18, marginBottom: 32 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{c.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 6 }}>{c.title}</div>
                  {c.lines.map(l => <div key={l} style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.8 }}>{l}</div>)}
                </div>
              </div>
            ))}

            <div style={{ background: 'var(--bg)', borderRadius: 18, padding: 24 }}>
              <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 16 }}>🗺️ Google Maps Location</div>
              <div style={{ background: '#e8e8e8', borderRadius: 12, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
                📍 Sunshine Kids School<br />Civil Lines, Kanpur UP
              </div>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: 'var(--bg)', borderRadius: 24, padding: 40 }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text)', marginBottom: 8 }}>Send Us a Message 📩</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: 14 }}>We&apos;ll reply within 24 hours on working days.</p>

            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text)', marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>Thank you for reaching out! Our team will contact you within 24 hours. We can&apos;t wait to meet your little one! 🌟</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Parent Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #e8e8e8', fontSize: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Phone Number *</label>
                    <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #e8e8e8', fontSize: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Email Address</label>
                  <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #e8e8e8', fontSize: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Child&apos;s Name</label>
                    <input value={form.child} onChange={e => setForm({ ...form, child: e.target.value })}
                      placeholder="Child's name"
                      style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #e8e8e8', fontSize: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Interested Program</label>
                    <select value={form.program} onChange={e => setForm({ ...form, program: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #e8e8e8', fontSize: 14, outline: 'none', fontFamily: 'inherit', background: 'var(--nav-bg)', boxSizing: 'border-box' }}>
                      <option value="">Select program</option>
                      <option>Playgroup (1.5–3 yrs)</option>
                      <option>Nursery (3–4 yrs)</option>
                      <option>Junior KG (4–5 yrs)</option>
                      <option>Senior KG (5–6 yrs)</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#444', marginBottom: 6 }}>Your Message</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    rows={4} placeholder="Any questions or specific requirements..."
                    style={{ width: '100%', padding: '12px 16px', borderRadius: 10, border: '2px solid #e8e8e8', fontSize: 14, outline: 'none', fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }} />
                </div>
                {error && (
                  <div style={{ color: '#D63384', background: '#FCE4EC', padding: '12px 16px', borderRadius: 10, marginBottom: 16, fontSize: 14, fontWeight: 600, border: '1px solid rgba(255, 111, 180, 0.3)' }}>
                    ⚠️ {error}
                  </div>
                )}
                <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', textAlign: 'center', border: 'none', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
                  {loading ? 'Sending Message... ⏳' : 'Send Message 🚀'}
                </button>
              </form>
            )}
          </div>
        </div>
        <style>{`@media(max-width:768px){section > div{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* FAQs */}
      <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title">Frequently Asked Questions ❓</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {faqs.map(f => (
              <div key={f.q} style={{ background: 'var(--nav-bg)', borderRadius: 16, padding: 24, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 10, fontSize: 16 }}>🙋 {f.q}</div>
                <div style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: 15 }}>{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

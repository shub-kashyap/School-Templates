'use client';
import Link from 'next/link';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const stats = [
  { num: '500+', label: 'Happy Students', icon: '👧' },
  { num: '18+', label: 'Years of Excellence', icon: '🏆' },
  { num: '45+', label: 'Expert Teachers', icon: '👩‍🏫' },
  { num: '98%', label: 'Parent Satisfaction', icon: '❤️' },
];

const programs = [
  { title: 'Playgroup', age: '1.5 – 3 Years', desc: 'First steps into learning through play, music, and creative exploration in a safe, loving space.', icon: '🎈', color: '#FFE8D6', border: '#FF6B35' },
  { title: 'Nursery', age: '3 – 4 Years', desc: 'Building social skills and curiosity with structured yet fun activities, storytelling, and art.', icon: '🌱', color: '#E8F5E9', border: '#4CAF50' },
  { title: 'Junior KG', age: '4 – 5 Years', desc: 'Introduction to letters, numbers, and concepts — setting a solid foundation for school readiness.', icon: '🔤', color: '#E3F2FD', border: '#2196F3' },
  { title: 'Senior KG', age: '5 – 6 Years', desc: 'Advanced learning with reading, writing, math, and science experiments to spark curiosity.', icon: '🔭', color: '#F3E5F5', border: '#9C27B0' },
];

const features = [
  { icon: '🛡️', title: 'Safe & Secure', desc: 'CCTV surveillance, secure entry, trained staff, and regular safety drills for your child\'s protection.' },
  { icon: '🍎', title: 'Healthy Meals', desc: 'Nutritionist-approved, home-style meals served fresh every day. No junk food policy.' },
  { icon: '🎨', title: 'Creative Arts', desc: 'Daily art, craft, music, and dance sessions to nurture your child\'s creativity and self-expression.' },
  { icon: '📱', title: 'Daily Updates', desc: 'Real-time photos and activity updates sent to parents via our school app every single day.' },
  { icon: '🌳', title: 'Outdoor Play', desc: 'Large, safe playground with age-appropriate equipment to keep kids active and healthy.' },
  { icon: '📚', title: 'Smart Learning', desc: 'Interactive smart boards and digital learning tools blended with hands-on activities.' },
];

const testimonials = [
  { name: 'Priya Sharma', child: 'Mother of Aarav, 4 yrs', text: 'My son looks forward to school every single day! The teachers are so caring and the activities are amazing. Best decision we made!', avatar: 'PS' },
  { name: 'Rahul Gupta', child: 'Father of Isha, 3 yrs', text: 'The progress we\'ve seen in our daughter in just 6 months is incredible. She can now read small words and loves painting!', avatar: 'RG' },
  { name: 'Anjali Singh', child: 'Mother of Rohan, 5 yrs', text: 'The school feels like a second home. The daily photo updates keep us connected. Highly recommend to all parents!', avatar: 'AS' },
];

export default function Home() {
  // Gallery data (referenced from /public)
  const galleryImages = [
    '/kids-1.jpg',
    '/kids-2.jpg',
    '/kids-3.jpg',
    '/kids-4.jpg',
  ];

  return (
    <div>
      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, var(--bg) 0%, var(--bg2) 50%, var(--bg) 100%)', padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,217,61,0.15)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,107,53,0.1)', pointerEvents: 'none' }} />
        
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary-light)', padding: '8px 18px', borderRadius: 50, marginBottom: 24, border: '1px solid var(--accent)' }}>
              <span>🌟</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 14 }}>Admissions Open for 2025–26</span>
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 58px)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, color: 'var(--text)' }}>
              Where Every Child<br />
              <span style={{ color: 'var(--primary)' }}>Shines</span> &{' '}
              <span style={{ color: '#FFD93D' }}>Grows</span> 🌈
            </h1>
            <p style={{ fontSize: 18, color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
              A joyful, safe, and stimulating place where children aged 1.5–6 years discover the magic of learning through play, creativity, and friendship.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link href="/admissions" className="btn-primary">Enroll Your Child 🎒</Link>
              <Link href="/campus" className="btn-secondary">Take a Tour 🏫</Link>
            </div>
            <div style={{ marginTop: 36, display: 'flex', gap: 32, flexWrap: 'wrap' }}>
              {stats.map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11, marginBottom: 2 }}>{s.icon}</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--primary)' }}>{s.num}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
              <Image
                src="/Photo1.png"
                alt="Happy kids in classroom"
                width={600} height={450}
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
              />
            </div>
            <div style={{ position: 'absolute', bottom: -20, left: -20, background: 'var(--nav-bg)', borderRadius: 16, padding: '14px 20px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 28 }}>⭐</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--text)' }}>4.9/5 Rating</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>500+ Happy Families</div>
              </div>
            </div>
          </div>
        </div>

        <style>{`@media(max-width:768px){section > div{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* PROGRAMS */}
      <section style={{ padding: '80px 24px', background: 'var(--nav-bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>What We Offer</p>
            <h2 className="section-title">Programs Designed for Little Learners</h2>
            <p className="section-sub">Age-appropriate programs that blend learning and play to help every child reach their full potential.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {programs.map(p => (
              <div key={p.title} style={{ background: p.color, border: `2px solid ${p.border}20`, borderRadius: 20, padding: 32, transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ''; (e.currentTarget as HTMLDivElement).style.boxShadow = ''; }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>{p.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: 22, marginBottom: 6, color: 'var(--text)' }}>{p.title}</h3>
                <div style={{ display: 'inline-block', background: p.border, color: 'white', padding: '4px 12px', borderRadius: 50, fontSize: 12, fontWeight: 700, marginBottom: 14 }}>{p.age}</div>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 15 }}>{p.desc}</p>
                <Link href="/programs" style={{ display: 'inline-block', marginTop: 20, color: 'var(--primary)', fontWeight: 700, textDecoration: 'none', fontSize: 14 }}>Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPUS FACILITIES */}
      <section style={{ padding: '80px 24px', background: 'var(--bg2)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Our Environment</p>
            <h2 className="section-title">World-Class Campus Facilities 🏫</h2>
            <p className="section-sub">Thoughtfully designed spaces that are safe, joyful, and full of learning opportunities for your little one.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[
              { icon: '🏫', title: 'Bright Classrooms', desc: 'Spacious, air-conditioned rooms with smart boards, reading nooks, and child-safe furniture.' },
              { icon: '🛝', title: 'Safe Playground', desc: 'Large outdoor area with soft rubber flooring, swings, slides, and sand pits.' },
              { icon: '🎨', title: 'Art & Craft Studio', desc: 'Creative studio stocked with safe paints, clay, and recycled materials.' },
              { icon: '📚', title: 'Mini Library', desc: '1000+ colorful picture books and learning games to spark a love for reading.' },
            ].map(f => (
              <div 
                key={f.title} 
                className="facility-card"
                style={{ 
                  background: 'var(--nav-bg)', 
                  borderRadius: 20, 
                  padding: 32, 
                  boxShadow: '0 4px 16px rgba(0,0,0,0.03)', 
                  borderLeft: '4px solid var(--primary)', 
                  transition: 'transform 0.25s ease, box-shadow 0.25s' 
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: 19, color: 'var(--text)', marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link href="/campus" className="btn-secondary" style={{ padding: '12px 32px' }}>Explore Full Campus Tour →</Link>
          </div>
        </div>

        <style>{`
          .facility-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.08) !important;
          }
        `}</style>
      </section>

      {/* GALLERY SECTION with Hover Zoom & Labels */}
<section style={{ padding: '80px 24px', background: 'var(--nav-bg)' }}>
  <div style={{ maxWidth: 1200, margin: '0 auto' }}>
    
    <div style={{ textAlign: 'center', marginBottom: 56 }}>
      <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Moments at Sunshine Kids</p>
      <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: 'var(--text)', marginBottom: 16 }}>Explore Our Vibrant Campus</h2>
    </div>

    <Swiper
      modules={[Navigation, Pagination, A11y]}
      spaceBetween={16}
      slidesPerView={1}
      navigation={true}
      pagination={{ clickable: true }}
      breakpoints={{
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 16 },
      }}
      style={{
        padding: '0 0 50px 0',
        '--swiper-navigation-color': 'var(--primary)',
        '--swiper-pagination-color': 'var(--primary)',
      } as React.CSSProperties}
    >
      {[
        { src: '/kid1.png', title: 'Creative Play', desc: 'Building with blocks' },
        { src: '/kids5.png', title: 'Smart Learning', desc: 'Math & Logic' },
        { src: '/kids3.png', title: 'Art & Expression', desc: 'Drawing classes' },
        { src: '/kids6.png', title: 'Group Activities', desc: 'Fun with friends' },
      ].map((item, i) => (
        <SwiperSlide key={i}>
          <div 
            className="gallery-item"
            style={{ 
              aspectRatio: '1', 
              overflow: 'hidden', 
              borderRadius: 24, 
              position: 'relative', 
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              cursor: 'pointer'
            }}
          >
            {/* Image with Zoom Transition */}
            <div className="zoom-container" style={{ width: '100%', height: '100%', transition: 'transform 0.4s ease' }}>
              <Image
                src={item.src}
                alt={item.title}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            
            {/* Content Overlay */}
            <div style={{ 
              position: 'absolute', 
              bottom: 0, 
              left: 0, 
              right: 0, 
              background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)', 
              padding: '20px', 
              color: 'white',
              zIndex: 1
            }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>{item.title}</h3>
              <p style={{ margin: '4px 0 0', fontSize: '12px', opacity: 0.9 }}>{item.desc}</p>
            </div>

            {/* Hover Logic using internal style tag */}
            <style jsx>{`
              .gallery-item:hover .zoom-container {
                transform: scale(1.1);
              }
            `}</style>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>

      {/* WHY US */}
      <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Why Choose Us</p>
            <h2 className="section-title">A School That Truly Cares</h2>
            <p className="section-sub">Everything we do is thoughtfully designed to help your child thrive — body, mind, and heart.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
            {features.map(f => (
              <div 
                key={f.title} 
                className="why-card"
                style={{ 
                  background: 'var(--nav-bg)', 
                  border: '1px solid rgba(128,128,128,0.08)', 
                  borderRadius: 20, 
                  padding: 28, 
                  display: 'flex', 
                  gap: 20,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s'
                }}
              >
                <div style={{ 
                  width: 52, 
                  height: 52, 
                  borderRadius: 14, 
                  background: 'var(--primary-light)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: 26, 
                  flexShrink: 0 
                }}>{f.icon}</div>
                <div>
                  <h3 style={{ fontWeight: 800, color: 'var(--text)', marginBottom: 8, fontSize: 18 }}>{f.title}</h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: 14 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .why-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.06) !important;
          }
        `}</style>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Parent Voices</p>
            <h2 className="section-title">What Families Say About Us 💬</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
            {testimonials.map(t => (
              <div key={t.name} style={{ background: 'var(--nav-bg)', borderRadius: 20, padding: 32, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <div style={{ color: '#FFD93D', fontSize: 24, marginBottom: 16 }}>★★★★★</div>
                <p style={{ color: '#444', lineHeight: 1.8, fontSize: 15, marginBottom: 24, fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #FF6B35, #FFD93D)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text)' }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t.child}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg, var(--primary), var(--accent))', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🎒</div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, color: 'white', marginBottom: 16 }}>Ready to Join the Sunshine Family?</h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, marginBottom: 36, lineHeight: 1.7 }}>Limited seats available for 2025–26 session. Secure your child's spot today!</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/admissions" style={{ background: 'var(--nav-bg)', color: 'var(--primary)', padding: '14px 36px', borderRadius: 50, fontWeight: 800, fontSize: 16, textDecoration: 'none' }}>Apply Now →</Link>
            <Link href="/contact" style={{ background: 'transparent', color: 'white', padding: '14px 36px', borderRadius: 50, fontWeight: 800, fontSize: 16, textDecoration: 'none', border: '2px solid white' }}>Schedule a Visit</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
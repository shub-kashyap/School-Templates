'use client';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/programs', label: 'Programs' },
  { href: '/campus', label: 'Campus' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  return (
    <nav className="glass-navbar" style={{
      background: 'var(--nav-bg)',
      boxShadow: '0 4px 30px rgba(0,0,0,0.03)',
      position: 'sticky', top: 0, zIndex: 1000,
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72,
      }}>
        {/* Logo Container with Rotate/Scale Animation */}
        <Link href="/" className="logo-container" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="logo-badge" style={{
            width: 44, height: 44, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent), var(--primary))',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
            boxShadow: '0 4px 12px var(--btn-shadow)',
          }}>🌟</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 19, color: 'var(--text)', lineHeight: 1.1, letterSpacing: '-0.5px' }}>Sunshine Kids</div>
            <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>School & Daycare</div>
          </div>
        </Link>

        {/* Desktop Nav Links with Sliding Underline Animation */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => {
            const isActive = path === l.href;
            return (
              <Link 
                key={l.href} 
                href={l.href} 
                className={`nav-link ${isActive ? 'active' : ''}`}
                style={{
                  padding: '8px 18px', 
                  borderRadius: 12, 
                  fontWeight: 600, 
                  fontSize: 14,
                  color: isActive ? 'var(--nav-active-color)' : 'var(--text-muted)',
                  textDecoration: 'none', 
                  position: 'relative',
                  display: 'inline-block',
                }}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        {/* Hamburger Menu Icon with Transition */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', outline: 'none' }}
          className="hamburger"
        >
          <div className={`hamburger-icon ${open ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu with Smooth Slide & Fade Transition */}
      <div 
        className={`mobile-menu ${open ? 'open' : ''}`}
        style={{
          background: 'var(--nav-bg)',
          borderTop: '1px solid rgba(128, 128, 128, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          overflow: 'hidden',
          transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s ease, padding 0.35s ease',
          maxHeight: open ? '360px' : '0px',
          opacity: open ? 1 : 0,
          padding: open ? '16px 24px' : '0px 24px',
        }}
      >
        {links.map(l => (
          <Link 
            key={l.href} 
            href={l.href} 
            onClick={() => setOpen(false)} 
            style={{
              padding: '12px 18px', 
              borderRadius: 12, 
              fontWeight: 600,
              fontSize: 15,
              color: path === l.href ? 'var(--nav-active-color)' : 'var(--text)',
              background: path === l.href ? 'var(--nav-active-bg)' : 'transparent',
              textDecoration: 'none',
              transition: 'all 0.2s',
            }}
          >
            {l.label}
          </Link>
        ))}
      </div>

      {/* Scoped CSS styling for advanced hover indicator, glassmorphism, & hamburger morph */}
      <style>{`
        /* Glassmorphism navigation effect */
        .glass-navbar {
          opacity: 0.98;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(128, 128, 128, 0.08);
          transition: background 0.3s ease, border-color 0.3s ease;
        }

        /* Logo rotation micro-animation */
        .logo-badge {
          transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s;
        }
        .logo-container:hover .logo-badge {
          transform: rotate(360deg) scale(1.1);
          box-shadow: 0 6px 18px var(--btn-shadow);
        }

        /* Nav link sliding underline */
        .nav-link {
          transition: color 0.3s ease, background-color 0.3s ease;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 18px;
          right: 18px;
          height: 3px;
          background: var(--primary);
          border-radius: 4px;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-link:hover {
          color: var(--primary) !important;
          background-color: var(--primary-light);
        }
        .nav-link:hover::after,
        .nav-link.active::after {
          transform: scaleX(1);
          transform-origin: left;
        }
        .nav-link.active {
          color: var(--nav-active-color) !important;
          background-color: var(--nav-active-bg);
        }

        /* Hamburger morph animation */
        .hamburger-icon {
          width: 30px;
          height: 20px;
          position: relative;
          transform: rotate(0deg);
          transition: .5s ease-in-out;
          cursor: pointer;
        }
        .hamburger-icon span {
          display: block;
          position: absolute;
          height: 3px;
          width: 100%;
          background: var(--text);
          border-radius: 9px;
          opacity: 1;
          left: 0;
          transform: rotate(0deg);
          transition: .25s ease-in-out;
        }
        .hamburger-icon span:nth-child(1) { top: 0px; }
        .hamburger-icon span:nth-child(2) { top: 8px; }
        .hamburger-icon span:nth-child(3) { top: 16px; }

        .hamburger-icon.open span:nth-child(1) {
          top: 8px;
          transform: rotate(135deg);
        }
        .hamburger-icon.open span:nth-child(2) {
          opacity: 0;
          left: -60px;
        }
        .hamburger-icon.open span:nth-child(3) {
          top: 8px;
          transform: rotate(-135deg);
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

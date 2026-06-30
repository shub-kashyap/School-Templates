'use client';
import { useState, useEffect } from 'react';
import { useTheme, THEMES, ThemeName } from '@/context/ThemeContext';

const COLORS = [
  { name: 'sunshine' as ThemeName, primary: '#FF6B35', accent: '#FFD93D', label: 'Sunshine' },
  { name: 'ocean'    as ThemeName, primary: '#0077B6', accent: '#00B4D8', label: 'Ocean'    },
  { name: 'forest'   as ThemeName, primary: '#2D6A4F', accent: '#52B788', label: 'Forest'   },
  { name: 'candy'    as ThemeName, primary: '#D63384', accent: '#FF6FB4', label: 'Candy'    },
  { name: 'lavender' as ThemeName, primary: '#8B5CF6', accent: '#EC4899', label: 'Lavender' },
  { name: 'sunshine' as ThemeName, primary: '#E53935', accent: '#FFC107', label: 'Red'      },
];

// Extra standalone colours that just swap --primary + --accent without a full theme
const EXTRA_COLORS = [
  { label: 'Red',    primary: '#E53935', accent: '#FFC107' },
  { label: 'Violet', primary: '#7B1FA2', accent: '#CE93D8' },
  { label: 'Teal',   primary: '#00796B', accent: '#80CBC4' },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [spin, setSpin]  = useState(false);

  // Spin gear icon every few seconds as an attention hint
  useEffect(() => {
    const id = setInterval(() => {
      setSpin(true);
      setTimeout(() => setSpin(false), 700);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Fixed side panel */}
      <div style={{
        position: 'fixed',
        top: '50%',
        right: 0,
        transform: 'translateY(-50%)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
      }}>
        {/* Slide-out panel */}
        <div style={{
          background: '#fff',
          borderRadius: '16px 0 0 16px',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.18)',
          padding: open ? '20px 18px' : '0',
          width: open ? 210 : 0,
          overflow: 'hidden',
          transition: 'width 0.35s cubic-bezier(.4,0,.2,1), padding 0.35s',
          whiteSpace: 'nowrap',
        }}>
          {/* Header */}
          <p style={{
            fontSize: 11, fontWeight: 800, textTransform: 'uppercase',
            letterSpacing: '0.1em', color: '#888', marginBottom: 14,
          }}>
            🎨 Choose Colour
          </p>

          {/* Theme swatches — 2 columns */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
            {THEMES.map(t => (
              <button
                key={t.name}
                title={t.label}
                onClick={() => setTheme(t.name)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 5,
                  padding: '10px 6px',
                  borderRadius: 12,
                  border: theme.name === t.name
                    ? `3px solid ${t.vars['--primary']}`
                    : '3px solid transparent',
                  background: theme.name === t.name
                    ? t.vars['--primary-light']
                    : '#f5f5f5',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {/* Two-tone circle */}
                <span style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${t.vars['--primary']} 50%, ${t.vars['--accent']} 50%)`,
                  boxShadow: theme.name === t.name
                    ? `0 0 0 3px white, 0 0 0 5px ${t.vars['--primary']}`
                    : '0 2px 6px rgba(0,0,0,0.15)',
                  display: 'block',
                  flexShrink: 0,
                  transition: 'box-shadow 0.2s',
                }} />
                <span style={{
                  fontSize: 10, fontWeight: 700,
                  color: theme.name === t.name ? t.vars['--primary'] : '#555',
                }}>
                  {t.emoji} {t.label}
                </span>
              </button>
            ))}
          </div>

          <p style={{ fontSize: 10, color: '#aaa', textAlign: 'center' }}>
            Saved automatically ✓
          </p>
        </div>

        {/* Gear tab */}
        <button
          onClick={() => setOpen(o => !o)}
          title="Style Switcher"
          aria-label="Open style switcher"
          style={{
            width: 46,
            height: 46,
            borderRadius: open ? '0 10px 10px 0' : '10px 0 0 10px',
            background: `var(--primary)`,
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '-3px 2px 12px rgba(0,0,0,0.2)',
            transition: 'background 0.3s, border-radius 0.3s',
            flexShrink: 0,
          }}
        >
          <svg
            width="22" height="22" viewBox="0 0 24 24" fill="white"
            style={{
              transition: 'transform 0.7s ease',
              transform: spin ? 'rotate(180deg)' : open ? 'rotate(90deg)' : 'rotate(0deg)',
            }}
          >
            <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94
              c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58
              c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32
              c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96
              c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81
              c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84
              c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35
              C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33
              c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87
              C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58
              C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94
              l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61
              l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22
              l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94
              l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84
              c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54
              c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96
              c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32
              c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z
              M12,15.6c-1.98,0-3.6-1.62-3.6-3.6
              s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6
              S13.98,15.6,12,15.6z"/>
          </svg>
        </button>
      </div>

      <style>{`
        @media (max-width: 480px) {
          /* Shift up slightly on mobile so it doesn't overlap bottom nav */
          div[style*="position: fixed"][style*="top: 50%"] {
            top: 40% !important;
          }
        }
      `}</style>
    </>
  );
}

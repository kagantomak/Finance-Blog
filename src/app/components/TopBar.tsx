"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const LANGUAGES = [
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'tr', label: 'TR', flag: '🇹🇷' },
  { code: 'es', label: 'ES', flag: '🇪🇸' },
  { code: 'zh', label: 'ZH', flag: '🇨🇳' },
]

export default function TopBar() {
  const [selected, setSelected] = useState('en')
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 left-0 right-0 z-[9999] isolate w-full bg-white border-b border-gray-200">
      <div className="flex w-full items-center px-8 py-3">
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Hidden Levers home"
        >
          <Image
            src="/icon.png"
            alt="Blog Logo"
            width={28}
            height={28}
            priority
          />
          <div className="flex items-center gap-0">
            <span style={{ fontFamily: 'Georgia, serif', fontSize: '14px', fontWeight: '700', color: '#111' }}>
              The Builder's Guide&nbsp;
            </span>
            <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '14px', fontWeight: '700', color: '#961212' }}>
              to the Markets
            </span>
          </div>
        </Link>

        <div className="ml-auto" />

        {/* Language selector */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setOpen(o => !o)}
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: '13px',
              fontWeight: '600',
              color: '#111',
              background: 'transparent',
              border: '0.5px solid #ddd',
              borderRadius: '5px',
              padding: '4px 10px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            {LANGUAGES.find(l => l.code === selected)?.flag} {selected.toUpperCase()} <span style={{ fontSize: '10px' }}>▾</span>
          </button>

          {open && (
            <div style={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              right: 0,
              background: '#fff',
              border: '0.5px solid #ddd',
              borderRadius: '6px',
              overflow: 'hidden',
              zIndex: 100,
              minWidth: '64px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}>
              {LANGUAGES.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => { setSelected(lang.code); setOpen(false); }}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '8px 12px',
                    fontFamily: 'Georgia, serif',
                    fontSize: '13px',
                    fontWeight: selected === lang.code ? '700' : '400',
                    color: selected === lang.code ? '#961212' : '#111',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {lang.flag} {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
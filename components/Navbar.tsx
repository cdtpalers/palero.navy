import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../constants';

const NAV_ITEMS = [
  { label: '_ABOUT', href: '#about', id: 'about' },
  { label: '_JOURNEY', href: '#journey', id: 'journey' },
  { label: '_AI_LAB', href: '#experiments', id: 'experiments' },
  { label: '_CONTACT', href: '#contact', id: 'contact' },
];

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-navy-comment/15 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="font-mono font-bold text-base sm:text-lg tracking-tight flex items-center gap-2.5 group"
        >
          <img
            src="/profile.jpg"
            alt={PROFILE.fullName}
            className="w-7 h-7 rounded-full object-cover border border-navy-gold/60 shadow-[0_0_8px_rgba(224,179,84,0.35)]"
          />
          <span className="text-navy-fg group-hover:text-navy-cyan transition-colors">
            {PROFILE.brand}
          </span>
          <span className="text-navy-gold animate-cursor-blink">_</span>
        </a>

        {/* Desktop Nav */}
        <div className="flex items-center gap-3 sm:gap-6">
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`font-mono text-xs tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'text-navy-gold drop-shadow-[0_0_8px_rgba(224,179,84,0.35)]'
                      : 'text-navy-comment hover:text-navy-fg'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-navy-comment hover:text-navy-gold hover:bg-navy-comment/10 transition-colors focus:outline-none"
            title={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Tactical Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Tactical Dark Mode'}
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden px-2.5 py-1.5 rounded-md border border-navy-comment/25 font-mono text-xs text-navy-fg hover:border-navy-cyan/40 transition-colors"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? '[CLOSE]' : '[MENU]'}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-navy-comment/15 bg-navy-bg/95 backdrop-blur-xl px-6 py-4 space-y-2 animate-fade-in"
          aria-label="Mobile"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-2 font-mono text-sm transition-colors ${
                  isActive ? 'text-navy-gold' : 'text-navy-muted hover:text-navy-fg'
                }`}
              >
                <span className="text-navy-cyan mr-2">▸</span>
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Navbar;

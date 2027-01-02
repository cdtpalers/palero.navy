import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../constants';

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'Biography', href: '#about' },
  { id: 'experiments', label: 'AI & Tech Lab', href: '#experiments' },
  { id: 'toolkit', label: 'Toolkit', href: '#toolkit' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'journey', label: 'PMA Journey', href: '#journey' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const NavIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'hero':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'about':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'experiments':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'toolkit':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <line x1="12" y1="3" x2="12" y2="5" />
          <line x1="12" y1="19" x2="12" y2="21" />
          <line x1="3" y1="12" x2="5" y2="12" />
          <line x1="19" y1="12" x2="21" y2="12" />
        </svg>
      );
    case 'credentials':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'journey':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2" />
          <line x1="12" y1="7" x2="12" y2="21" />
          <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
  }
};

const Sidebar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (reachedBottom) {
        setActiveId(NAV_LINKS[NAV_LINKS.length - 1].id);
        return;
      }

      let current = NAV_LINKS[0].id;
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const SidebarContent = (
    <div className="flex flex-col flex-1 justify-between">
      <div>
        {/* Avatar & Identity */}
        <div className="flex flex-col items-center text-center pt-1 pb-5 border-b border-navy-comment/15">
          <div className="relative mb-3.5">
            <div className="w-20 h-20 rounded-full p-[2px] bg-gradient-to-tr from-navy-cyan via-navy-blue to-navy-gold shadow-[0_0_20px_rgba(3,105,161,0.18)]">
              <img
                src="/profile.jpg"
                alt={PROFILE.fullName}
                className="w-full h-full rounded-full object-cover bg-navy-dark"
              />
            </div>
            <span
              className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-navy-green border-2 border-navy-surface"
              title="PMA Cadet · Active"
            />
          </div>

          <span className="font-mono text-[10px] tracking-widest uppercase text-navy-gold mb-1 font-semibold">
            {PROFILE.status}
          </span>
          <h2 className="font-display font-bold text-lg text-navy-fg tracking-tight leading-snug">
            {PROFILE.fullName}
          </h2>
          <p className="text-xs text-navy-muted mt-0.5">
            Future PH Navy Ensign · AI Hobbyist
          </p>

          {/* Compact Circular Action Icons */}
          <div className="flex items-center gap-2 mt-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              title="GitHub"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-navy-comment/20 bg-navy-elevated flex items-center justify-center text-navy-muted hover:text-navy-cyan hover:border-navy-cyan/40 transition-colors"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              title="Email"
              aria-label="Email"
              className="w-9 h-9 rounded-full border border-navy-comment/20 bg-navy-elevated flex items-center justify-center text-navy-muted hover:text-navy-cyan hover:border-navy-cyan/40 transition-colors"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <a
              href={`tel:${PROFILE.phoneHref}`}
              title="Phone"
              aria-label="Phone"
              className="w-9 h-9 rounded-full border border-navy-comment/20 bg-navy-elevated flex items-center justify-center text-navy-muted hover:text-navy-cyan hover:border-navy-cyan/40 transition-colors"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Tokyo Night Dark Mode'}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border border-navy-comment/20 bg-navy-elevated flex items-center justify-center text-navy-muted hover:text-navy-gold hover:border-navy-gold/40 transition-colors"
            >
              {theme === 'dark' ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>

          {/* Side-by-side Pill CTAs */}
          <div className="grid grid-cols-2 gap-2 w-full mt-4">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-full text-xs font-semibold text-center bg-navy-cyan text-navy-btnfg hover:brightness-110 transition-all shadow-[0_6px_18px_rgba(3,105,161,0.22)]"
            >
              Connect
            </a>
            <a
              href="#experiments"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-full text-xs font-medium text-center border border-navy-comment/25 text-navy-fg hover:border-navy-gold/50 hover:text-navy-gold transition-colors"
            >
              AI Lab
            </a>
          </div>
        </div>

        {/* Vertical Navigation Rail */}
        <nav className="py-4 space-y-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-navy-elevated text-navy-fg border border-navy-cyan/35 shadow-sm'
                    : 'text-navy-muted hover:text-navy-fg hover:bg-navy-elevated/60 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={isActive ? 'text-navy-cyan' : 'text-navy-comment'}>
                    <NavIcon id={link.id} />
                  </span>
                  <span className="font-medium">{link.label}</span>
                </span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-navy-cyan" />
                )}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Bottom Telemetry Card */}
      <div className="mt-4 rounded-xl p-3.5 bg-navy-elevated/70 border border-navy-comment/15 font-mono text-[10px] text-navy-comment space-y-2">
        <div className="flex items-center justify-between pb-1.5 border-b border-navy-comment/15">
          <span className="inline-flex items-center gap-1.5 text-navy-green font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-green animate-pulse" />
            CADET STATUS
          </span>
          <span className="text-navy-gold font-semibold">2027</span>
        </div>
        <div className="flex items-center justify-between">
          <span>RANK</span>
          <span className="text-navy-fg font-medium">Incoming Ensign</span>
        </div>
        <div className="flex items-center justify-between">
          <span>COORD</span>
          <span>{PROFILE.coordinates}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>BASE</span>
          <span className="text-navy-muted">{PROFILE.locationShort}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-40 bento-card border-x-0 border-t-0 rounded-none px-4 h-16 flex items-center justify-between backdrop-blur-xl">
        <a href="#hero" className="flex items-center gap-2.5 min-w-0">
          <img
            src="/profile.jpg"
            alt={PROFILE.fullName}
            className="w-9 h-9 rounded-full object-cover border border-navy-cyan/50 shrink-0"
          />
          <div className="min-w-0">
            <div className="font-mono font-bold text-xs tracking-wider text-navy-fg truncate">
              {PROFILE.brand}
            </div>
            <div className="text-[10px] text-navy-gold font-mono font-medium">
              PMA CLASS OF 2027
            </div>
          </div>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Tokyo Night Dark Mode'}
            className="w-10 h-10 rounded-xl border border-navy-comment/20 bg-navy-elevated/70 flex items-center justify-center text-navy-muted hover:text-navy-gold transition-colors"
          >
            {theme === 'dark' ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
              </svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="h-10 px-3.5 rounded-xl border border-navy-comment/25 bg-navy-elevated/70 font-mono text-xs font-medium text-navy-fg flex items-center gap-1.5"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <span>MENU</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[290px] max-w-[85vw] h-full bento-card rounded-none rounded-r-2xl p-5 overflow-y-auto flex flex-col animate-fade-in">
            <div className="flex justify-end mb-1 shrink-0">
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-8 h-8 rounded-lg border border-navy-comment/20 flex items-center justify-center text-navy-muted hover:text-navy-fg"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-[264px] shrink-0">
        <div className="sticky top-6 bento-card rounded-2xl p-5 h-[calc(100vh-3rem)] overflow-y-auto flex flex-col">
          {SidebarContent}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

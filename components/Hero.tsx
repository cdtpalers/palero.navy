import React from 'react';
import { PROFILE, AFFILIATIONS, FOCUS_PILLS } from '../constants';
import { FocusPill } from '../types';

const PillIcon: React.FC<{ icon: FocusPill['icon'] }> = ({ icon }) => {
  switch (icon) {
    case 'ai':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z" />
        </svg>
      );
    case 'anchor':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2.5" />
          <line x1="12" y1="7.5" x2="12" y2="21" />
          <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
        </svg>
      );
    case 'radar':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="12" x2="18.5" y2="5.5" />
        </svg>
      );
    case 'chip':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="9" y1="2" x2="9" y2="6" />
          <line x1="15" y1="2" x2="15" y2="6" />
          <line x1="9" y1="18" x2="9" y2="22" />
          <line x1="15" y1="18" x2="15" y2="22" />
          <line x1="2" y1="9" x2="6" y2="9" />
          <line x1="2" y1="15" x2="6" y2="15" />
          <line x1="18" y1="9" x2="22" y2="9" />
          <line x1="18" y1="15" x2="22" y2="15" />
        </svg>
      );
  }
};

const Hero: React.FC = () => {
  return (
    <section id="hero" className="space-y-4 sm:space-y-5 scroll-mt-20 lg:scroll-mt-6">
      {/* Main Hero Bento Card */}
      <div className="bento-card naval-grid rounded-2xl p-5 sm:p-8 md:p-10 relative overflow-hidden">
        {/* Ambient Naval Spotlights */}
        <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full bg-navy-cyan/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-72 h-72 rounded-full bg-navy-gold/10 blur-3xl pointer-events-none" />

        {/* Top Bar inside Hero Card */}
        <div className="relative flex flex-wrap items-center justify-between gap-2 mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-elevated border border-navy-comment/20 font-mono text-[10px] sm:text-[11px] text-navy-cyan font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-green animate-pulse" />
            <span>DOSSIER // {PROFILE.brand}</span>
          </div>
          <span className="font-mono text-[10px] sm:text-[11px] text-navy-comment">
            {PROFILE.coordinates} · {PROFILE.locationShort.toUpperCase()}
          </span>
        </div>

        {/* Hero Split Grid */}
        <div className="relative grid md:grid-cols-12 gap-7 md:gap-6 items-center">
          {/* Left: Portrait with Orbital Arc & Rotating Naval Emblem */}
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-60 md:h-60 flex items-center justify-center">
              {/* Outer Tactical Arc */}
              <div className="absolute inset-0 rounded-full border border-dashed border-navy-cyan/35" />
              <div className="absolute inset-2.5 sm:inset-3 rounded-full border border-navy-gold/30" />

              {/* Portrait Frame */}
              <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-b from-navy-cyan/60 via-navy-surface to-navy-gold/55 shadow-[0_12px_32px_rgba(11,22,44,0.22)]">
                <img
                  src="/profile.jpg"
                  alt={PROFILE.fullName}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              {/* Rotating Naval Stamp Badge */}
              <div className="absolute -top-1 -right-1 sm:top-0 sm:right-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-navy-surface border border-navy-gold/45 shadow-md flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full p-1 animate-spin-slow text-navy-gold"
                >
                  <defs>
                    <path
                      id="cadetStampPath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current font-mono text-[9.5px] tracking-[2.4px] uppercase font-semibold">
                    <textPath href="#cadetStampPath">
                      • PH NAVY 2027 • PMA CADET •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-navy-gold/15 border border-navy-gold/40 flex items-center justify-center text-navy-gold">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Display Name & Pill CTA */}
          <div className="md:col-span-7 text-center md:text-left">
            <p className="text-xs sm:text-sm text-navy-muted mb-1.5 font-medium">
              Hi there, I&apos;m
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-navy-fg tracking-tight leading-[1.06]">
              {PROFILE.firstName}
              <span className="block font-serif italic font-normal text-4xl sm:text-6xl lg:text-[3.9rem] text-navy-cyan leading-[1.04] mt-0.5">
                {PROFILE.lastName}
              </span>
            </h1>

            {/* Compact Square-Dot Metadata */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1.5 mt-4 sm:mt-5 text-xs text-navy-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-navy-gold rounded-[2px]" />
                PMA Cadet (Class of 2027)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-navy-cyan rounded-[2px]" />
                AI Hobbyist
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-navy-green rounded-[2px]" />
                Based in {PROFILE.locationShort}
              </span>
            </div>

            {/* Signature Pill CTA + Circular Arrow Pair */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-6 sm:mt-7">
              <div className="inline-flex items-center gap-2">
                <a
                  href="#experiments"
                  className="inline-flex items-center px-5 sm:px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-navy-cyan text-navy-btnfg hover:brightness-110 transition-all shadow-[0_8px_22px_rgba(3,105,161,0.25)]"
                >
                  Explore AI Lab
                </a>
                <a
                  href="#experiments"
                  aria-label="Go to AI Lab"
                  className="w-11 h-11 rounded-full bg-navy-cyan text-navy-btnfg flex items-center justify-center hover:scale-105 transition-transform shadow-[0_8px_22px_rgba(3,105,161,0.22)] shrink-0"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </a>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center px-5 py-3 rounded-full text-xs sm:text-sm font-medium border border-navy-comment/25 bg-navy-surface text-navy-fg hover:border-navy-gold/50 hover:text-navy-gold transition-colors"
              >
                Connect with Me
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Affiliations Strip */}
      <div className="bento-card rounded-2xl px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <span className="font-mono text-[10px] tracking-widest uppercase text-navy-comment shrink-0">
          Affiliations:
        </span>
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1.5">
          {AFFILIATIONS.map((item) => (
            <span
              key={item}
              className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-wider text-navy-muted hover:text-navy-gold transition-colors cursor-default"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 2x2 Core Focus Bento Cards */}
      <div className="grid sm:grid-cols-2 gap-3.5">
        {FOCUS_PILLS.map((pill) => (
          <div
            key={pill.id}
            className="bento-card rounded-2xl p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3 hover:border-navy-cyan/35 transition-all duration-200 group"
          >
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl shrink-0 flex items-center justify-center border ${
                  pill.accent === 'cyan'
                    ? 'bg-navy-cyan/10 border-navy-cyan/25 text-navy-cyan'
                    : 'bg-navy-gold/10 border-navy-gold/25 text-navy-gold'
                }`}
              >
                <PillIcon icon={pill.icon} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-semibold text-sm sm:text-base text-navy-fg leading-snug group-hover:text-navy-cyan transition-colors">
                  {pill.title}
                </h3>
                <p className="text-xs text-navy-muted leading-snug mt-0.5">
                  {pill.subtitle}
                </p>
              </div>
            </div>
            <span
              className={`shrink-0 font-mono text-[10px] px-2.5 py-1 rounded-full border font-medium ${
                pill.accent === 'cyan'
                  ? 'text-navy-cyan border-navy-cyan/25 bg-navy-cyan/5'
                  : 'text-navy-gold border-navy-gold/25 bg-navy-gold/5'
              }`}
            >
              {pill.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;

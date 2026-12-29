import React, { useEffect, useState } from 'react';
import { PROFILE } from '../constants';

const TypewriterLine: React.FC<{ text: string; delay?: number }> = ({ text, delay = 36 }) => {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, delay);
    return () => clearInterval(interval);
  }, [text, delay]);

  return (
    <>
      {displayed}
      <span className="animate-cursor-blink text-navy-gold">_</span>
    </>
  );
};

const Hero: React.FC = () => {
  const telemetryRows = [
    { label: 'ACADEMY', value: 'Philippine Military Academy' },
    { label: 'GRADUATION', value: PROFILE.graduation },
    { label: 'COMMISSION', value: PROFILE.commission },
    { label: 'HOMETOWN', value: 'San Miguel, Iloilo, PH' },
    { label: 'INTEREST', value: 'AI Tools, Workflows & Tech' },
  ];

  return (
    <section id="hero" className="pt-14 pb-20 md:pt-24 md:pb-28 relative">
      {/* Subtle ambient glow */}
      <div className="absolute -top-12 -left-16 w-72 h-72 bg-navy-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-16 right-0 w-64 h-64 bg-navy-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="grid lg:grid-cols-12 gap-10 items-center relative">
        {/* Left Column: Primary Identity */}
        <div className="lg:col-span-7 animate-fade-in">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full glass border border-navy-gold/25 mb-6">
            <span className="w-2 h-2 rounded-full bg-navy-green animate-pulse" />
            <span className="font-mono text-[11px] tracking-widest text-navy-gold">
              {PROFILE.status}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-navy-fg leading-[1.1] mb-4">
            {PROFILE.fullName}
          </h1>

          <div className="font-mono text-sm sm:text-base md:text-lg text-navy-cyan mb-6 min-h-[1.75rem]">
            <TypewriterLine text="Future Philippine Navy Ensign · AI Hobbyist" />
          </div>

          <p className="text-navy-muted text-base sm:text-lg leading-relaxed max-w-2xl mb-9">
            {PROFILE.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#experiments"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono text-xs sm:text-sm font-medium bg-navy-gold/15 border border-navy-gold/40 text-navy-gold hover:bg-navy-gold/25 hover:border-navy-gold/60 transition-all duration-200"
            >
              <span>EXPLORE_AI_EXPERIMENTS</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono text-xs sm:text-sm glass text-navy-fg hover:text-navy-cyan hover:border-navy-cyan/40 transition-all duration-200"
            >
              <span>CONNECT_WITH_ME</span>
            </a>
          </div>
        </div>

        {/* Right Column: Tactical Dossier Terminal Card */}
        <div className="lg:col-span-5 animate-fade-in">
          <div className="glass rounded-xl overflow-hidden border border-navy-comment/20 shadow-2xl">
            {/* Terminal Chrome */}
            <div className="px-4 py-3 border-b border-navy-comment/15 bg-navy-dark/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-navy-red/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-navy-gold/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-navy-green/80" />
                <span className="ml-2 font-mono text-[11px] text-navy-comment">
                  dossier://palero.navy
                </span>
              </div>
              <span className="font-mono text-[10px] text-navy-cyan/80">
                {PROFILE.coordinates}
              </span>
            </div>

            {/* Telemetry Content */}
            <div className="p-5 font-mono text-xs space-y-4">
              {/* Cadet Avatar Header */}
              <div className="flex items-center gap-4 pb-4 border-b border-navy-comment/15">
                <div className="relative shrink-0">
                  <img
                    src="/profile.jpg"
                    alt={PROFILE.fullName}
                    className="w-20 h-20 rounded-xl object-cover border-2 border-navy-gold/50 shadow-[0_0_20px_rgba(224,179,84,0.2)]"
                  />
                  <span
                    className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-navy-green border-2 border-navy-bg"
                    title="Active Cadet"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] tracking-widest text-navy-gold uppercase">
                    CADET_ID // 2027
                  </div>
                  <div className="font-sans font-bold text-base text-navy-fg truncate mt-0.5">
                    {PROFILE.fullName}
                  </div>
                  <div className="text-[11px] text-navy-cyan mt-0.5">
                    @{PROFILE.githubHandle}
                  </div>
                </div>
              </div>

              <div className="text-navy-comment">
                <span className="text-navy-green mr-2">$</span>
                <span>cat cadet_profile.txt</span>
              </div>

              <div className="space-y-2.5 pt-1">
                {telemetryRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 border-b border-navy-comment/10 pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="text-navy-comment text-[11px] shrink-0">
                      {row.label}
                    </span>
                    <span className="text-navy-fg sm:text-right font-medium">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-navy-comment/15 flex items-center justify-between text-[11px] text-navy-comment">
                <span>ROLE_MODE</span>
                <span className="text-navy-cyan">CADET + AI_HOBBYIST</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { PROFILE, STATS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="pt-8 sm:pt-10 scroll-mt-20 lg:scroll-mt-6 space-y-4 sm:space-y-5">
      {/* Editorial Biography Card */}
      <div className="bento-card rounded-2xl p-5 sm:p-8">
        <div className="grid md:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left Pill Label */}
          <div className="md:col-span-4 space-y-2.5 sm:space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-navy-comment/25 bg-navy-elevated font-mono text-[11px] text-navy-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-navy-cyan" />
              Biography
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-fg leading-tight">
              Discipline Meets{' '}
              <span className="font-serif italic font-normal text-navy-gold">
                Curiosity
              </span>
            </h2>
            <p className="font-mono text-[11px] text-navy-comment">
              {PROFILE.location}
            </p>
          </div>

          {/* Right Editorial Statement & Bio */}
          <div className="md:col-span-8 space-y-4">
            <p className="font-display text-base sm:text-xl font-medium text-navy-fg leading-relaxed">
              {PROFILE.leadStatement}
            </p>
            <div className="space-y-3 text-sm sm:text-[15px] text-navy-muted leading-relaxed">
              {PROFILE.bio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Stat Bento Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-3.5">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="bento-card rounded-2xl p-4 sm:p-5 hover:border-navy-gold/35 transition-colors"
          >
            <div className="font-display font-bold text-2xl sm:text-3xl text-navy-fg tracking-tight">
              {stat.value}
            </div>
            <div className="text-xs font-semibold text-navy-cyan mt-1.5 sm:mt-2">
              {stat.label}
            </div>
            <div className="text-[11px] text-navy-comment mt-0.5 leading-snug">
              {stat.sublabel}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;

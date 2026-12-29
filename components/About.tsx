import React from 'react';
import { PROFILE, FOCUS_GROUPS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 scroll-mt-20 border-t border-navy-comment/15">
      <div className="flex items-center gap-3 mb-10">
        <span className="font-mono text-xs text-navy-gold">01 //</span>
        <h2 className="font-mono text-xl sm:text-2xl font-bold text-navy-fg tracking-tight">
          ABOUT_ME
        </h2>
        <div className="flex-1 border-t border-navy-comment/15" />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Bio Narrative */}
        <div className="lg:col-span-7 glass rounded-xl p-6 sm:p-8 space-y-5">
          <div className="font-mono text-xs text-navy-cyan tracking-wider">
            // MISSION &amp; CURIOSITY
          </div>
          {PROFILE.bio.map((paragraph, idx) => (
            <p key={idx} className="text-navy-muted text-sm sm:text-base leading-relaxed">
              {paragraph}
            </p>
          ))}
          <div className="pt-3 border-t border-navy-comment/15 flex flex-wrap gap-4 font-mono text-xs text-navy-comment">
            <span>
              <span className="text-navy-gold">LOC:</span> {PROFILE.location}
            </span>
            <span>
              <span className="text-navy-cyan">TRACK:</span> {PROFILE.commission}
            </span>
          </div>
        </div>

        {/* Focus & Interests */}
        <div className="lg:col-span-5 space-y-4">
          {FOCUS_GROUPS.map((group) => (
            <div
              key={group.id}
              className="glass rounded-xl p-5 sm:p-6 hover:border-navy-comment/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono font-semibold text-sm text-navy-fg">
                  {group.title}
                </h3>
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                    group.accent === 'gold'
                      ? 'text-navy-gold border-navy-gold/30 bg-navy-gold/10'
                      : 'text-navy-cyan border-navy-cyan/30 bg-navy-cyan/10'
                  }`}
                >
                  {group.code}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`font-mono text-[11px] px-2.5 py-1 rounded-md border ${
                      group.accent === 'gold'
                        ? 'text-navy-fg border-navy-gold/20 bg-navy-gold/5'
                        : 'text-navy-fg border-navy-cyan/20 bg-navy-cyan/5'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

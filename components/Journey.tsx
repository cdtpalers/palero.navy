import React from 'react';
import { JOURNEY_DATA } from '../constants';

const Journey: React.FC = () => {
  return (
    <section id="journey" className="py-16 md:py-24 scroll-mt-20 border-t border-navy-comment/15">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-navy-gold">02 //</span>
        <h2 className="font-mono text-xl sm:text-2xl font-bold text-navy-fg tracking-tight">
          PMA_&amp;_NAVY_JOURNEY
        </h2>
        <div className="flex-1 border-t border-navy-comment/15" />
      </div>
      <p className="text-navy-muted text-sm sm:text-base max-w-2xl mb-10 leading-relaxed">
        Academic foundation, cadet leadership, and naval preparation on the path to commissioning
        in April 2027.
      </p>

      <div className="relative">
        {/* Vertical Timeline Line */}
        <div className="absolute left-[7px] sm:left-[9px] top-3 bottom-3 w-px bg-navy-comment/25" />

        <div className="space-y-7">
          {JOURNEY_DATA.map((item) => {
            const dotColor =
              item.category === 'NAVAL'
                ? 'border-navy-gold bg-navy-gold/20 shadow-[0_0_10px_rgba(224,179,84,0.35)]'
                : item.category === 'LEADERSHIP'
                ? 'border-navy-cyan bg-navy-cyan/20 shadow-[0_0_10px_rgba(56,189,248,0.35)]'
                : 'border-navy-blue bg-navy-blue/20';

            const badgeColor =
              item.category === 'NAVAL'
                ? 'text-navy-gold border-navy-gold/30 bg-navy-gold/10'
                : item.category === 'LEADERSHIP'
                ? 'text-navy-cyan border-navy-cyan/30 bg-navy-cyan/10'
                : 'text-navy-blue border-navy-blue/30 bg-navy-blue/10';

            return (
              <div key={item.id} className="relative pl-8 sm:pl-11 group">
                {/* Timeline Dot */}
                <div
                  className={`absolute left-0 top-6 w-[15px] h-[15px] sm:w-[19px] sm:h-[19px] rounded-full border-2 transition-transform duration-200 group-hover:scale-110 ${dotColor}`}
                />

                <div className="glass rounded-xl p-6 sm:p-7 hover:border-navy-comment/30 transition-all duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-mono font-bold text-base sm:text-lg text-navy-fg group-hover:text-navy-gold transition-colors">
                        {item.organization}
                      </h3>
                      <p className="text-navy-cyan font-mono text-xs sm:text-sm mt-0.5">
                        {item.role}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className={`font-mono text-[10px] px-2.5 py-1 rounded-full border ${badgeColor}`}>
                        {item.category}
                      </span>
                      <span className="font-mono text-xs text-navy-comment bg-navy-dark/50 px-2.5 py-1 rounded border border-navy-comment/15">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {item.location && (
                    <p className="font-mono text-[11px] text-navy-comment mb-3">
                      ▸ {item.location}
                    </p>
                  )}

                  <p className="text-navy-muted text-sm leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="space-y-2 mb-5 pl-1">
                      {item.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-navy-muted leading-relaxed">
                          <span className="font-mono text-navy-gold mt-0.5 text-xs">›</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-navy-comment bg-navy-comment/10 border border-navy-comment/15 px-2.5 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Journey;

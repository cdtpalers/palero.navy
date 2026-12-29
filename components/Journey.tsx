import React from 'react';
import { JOURNEY_DATA } from '../constants';

const Journey: React.FC = () => {
  const [primary, ...secondary] = JOURNEY_DATA;

  return (
    <section id="journey" className="pt-8 sm:pt-10 scroll-mt-20 lg:scroll-mt-6 space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-navy-comment/25 bg-navy-elevated font-mono text-[11px] text-navy-muted mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-gold" />
            Service &amp; Education
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-fg tracking-tight">
            PMA &amp; Naval{' '}
            <span className="font-serif italic font-normal text-navy-gold">
              Journey
            </span>
          </h2>
        </div>
        <span className="font-mono text-[11px] sm:text-xs text-navy-comment">
          COMMISSIONING // APRIL 2027
        </span>
      </div>

      {/* Primary Flagship Card: PMA */}
      {primary && (
        <div className="bento-card rounded-2xl p-5 sm:p-8 border-navy-gold/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-56 h-56 bg-navy-gold/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-navy-gold font-semibold mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-navy-gold" />
                {primary.category} · {primary.location}
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-navy-fg leading-snug">
                {primary.organization}
              </h3>
              <p className="text-sm text-navy-cyan font-medium mt-0.5">
                {primary.role}
              </p>
            </div>
            <span className="self-start shrink-0 font-mono text-[11px] px-3 py-1 rounded-full bg-navy-gold/10 border border-navy-gold/30 text-navy-gold font-medium">
              {primary.period}
            </span>
          </div>

          <p className="relative text-sm text-navy-muted leading-relaxed mb-5 max-w-2xl">
            {primary.summary}
          </p>

          {primary.highlights && (
            <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
              {primary.highlights.map((highlight, idx) => {
                const [heading, ...rest] = highlight.split(':');
                const body = rest.join(':').trim();
                return (
                  <div
                    key={idx}
                    className="rounded-xl p-4 bg-navy-elevated/75 border border-navy-comment/15"
                  >
                    <div className="font-mono text-[11px] text-navy-gold font-semibold mb-1.5">
                      {heading}
                    </div>
                    <p className="text-xs text-navy-muted leading-relaxed">
                      {body}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="relative flex flex-wrap gap-1.5 sm:gap-2">
            {primary.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-navy-elevated border border-navy-comment/20 text-navy-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Secondary Bento Row: AYL 2026 & PSHS-WVC */}
      <div className="grid md:grid-cols-2 gap-3.5 sm:gap-4">
        {secondary.map((item) => (
          <div
            key={item.id}
            className="bento-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between hover:border-navy-cyan/35 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full border font-medium ${
                    item.category === 'LEADERSHIP'
                      ? 'text-navy-cyan border-navy-cyan/30 bg-navy-cyan/10'
                      : 'text-navy-blue border-navy-blue/30 bg-navy-blue/10'
                  }`}
                >
                  {item.category}
                </span>
                <span className="font-mono text-[11px] text-navy-comment">
                  {item.period}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-navy-fg leading-snug">
                {item.organization}
              </h3>
              <p className="text-xs font-mono text-navy-cyan mt-1">
                {item.role}
                {item.location ? ` · ${item.location}` : ''}
              </p>

              <p className="text-sm text-navy-muted leading-relaxed mt-3 mb-5">
                {item.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-navy-comment/10">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-navy-elevated border border-navy-comment/20 text-navy-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Journey;

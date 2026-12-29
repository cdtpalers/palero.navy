import React, { useState } from 'react';
import { EXPERIMENTS_DATA, TOOLKIT_ITEMS } from '../constants';
import { ExperimentItem } from '../types';

type FilterType = 'ALL' | ExperimentItem['category'];

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'AI Workflows', value: 'AI_WORKFLOW' },
  { label: 'Data & ML', value: 'DATA_ML' },
  { label: 'Hardware', value: 'HARDWARE' },
  { label: 'Geospatial', value: 'GEOSPATIAL' },
];

const Experiments: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const [expandedId, setExpandedId] = useState<string>(EXPERIMENTS_DATA[0].id);

  const filtered =
    activeFilter === 'ALL'
      ? EXPERIMENTS_DATA
      : EXPERIMENTS_DATA.filter((item) => item.category === activeFilter);

  return (
    <div className="space-y-8 sm:space-y-10 pt-8 sm:pt-10">
      {/* Section: Interactive Numbered Accordion List */}
      <section id="experiments" className="scroll-mt-20 lg:scroll-mt-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-navy-comment/25 bg-navy-elevated font-mono text-[11px] text-navy-muted mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-navy-gold" />
              AI &amp; Tech Lab
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-fg tracking-tight">
              Featured{' '}
              <span className="font-serif italic font-normal text-navy-cyan">
                Experiments
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => {
                    setActiveFilter(filter.value);
                    const nextList =
                      filter.value === 'ALL'
                        ? EXPERIMENTS_DATA
                        : EXPERIMENTS_DATA.filter((i) => i.category === filter.value);
                    if (nextList.length > 0 && !nextList.some((i) => i.id === expandedId)) {
                      setExpandedId(nextList[0].id);
                    }
                  }}
                  className={`px-3.5 py-2 sm:py-1.5 rounded-full font-mono text-[11px] border transition-all ${
                    isActive
                      ? 'bg-navy-cyan text-navy-btnfg border-navy-cyan font-semibold shadow-sm'
                      : 'bg-navy-surface text-navy-muted border-navy-comment/20 hover:text-navy-fg hover:border-navy-comment/40'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered Accordion Cards ([001] - [005]) */}
        <div className="space-y-3">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;
            const statusColor =
              item.status === 'ACTIVE'
                ? 'text-navy-green border-navy-green/30 bg-navy-green/10'
                : item.status === 'COMPLETED'
                ? 'text-navy-cyan border-navy-cyan/30 bg-navy-cyan/10'
                : 'text-navy-gold border-navy-gold/30 bg-navy-gold/10';

            return (
              <div
                key={item.id}
                onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                className={`bento-card rounded-2xl p-4 sm:p-6 cursor-pointer transition-all duration-200 ${
                  isExpanded
                    ? 'border-navy-cyan/45 shadow-[0_12px_32px_rgba(3,105,161,0.10)]'
                    : 'hover:border-navy-comment/35'
                }`}
              >
                <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-6 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 pt-0.5 sm:pt-0 font-medium ${
                        isExpanded ? 'text-navy-gold' : 'text-navy-comment'
                      }`}
                    >
                      {item.code}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base sm:text-lg text-navy-fg leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-navy-comment leading-snug mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Right Side Status + Signature Circular Arrow */}
                  <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                    <span
                      className={`hidden sm:inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full border font-medium ${statusColor}`}
                    >
                      {item.status}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-200 ${
                        isExpanded
                          ? 'bg-navy-cyan border-navy-cyan text-navy-btnfg rotate-45 shadow-[0_6px_16px_rgba(3,105,161,0.28)]'
                          : 'border-navy-comment/25 text-navy-muted hover:border-navy-cyan/50 hover:text-navy-cyan'
                      }`}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </span>
                  </div>
                </div>

                {/* Expanded Detail Drawer */}
                {isExpanded && (
                  <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-navy-comment/15 sm:pl-14 space-y-4 animate-fade-in">
                    <div className="sm:hidden">
                      <span
                        className={`inline-block font-mono text-[10px] px-2.5 py-0.5 rounded-full border font-medium ${statusColor}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-sm text-navy-muted leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-navy-elevated border border-navy-comment/20 text-navy-fg"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-navy-gold hover:underline"
                        >
                          <span>View Repository</span>
                          <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section: Circular Radar Toolkit */}
      <section id="toolkit" className="scroll-mt-20 lg:scroll-mt-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-6">
          <span className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full border border-navy-comment/25 bg-navy-elevated font-mono text-[11px] text-navy-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-cyan" />
            Dev &amp; AI Tools
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-fg tracking-tight">
            My Tactical{' '}
            <span className="font-serif italic font-normal text-navy-gold">
              Toolkit
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5">
          {TOOLKIT_ITEMS.map((tool) => {
            const ringStyle =
              tool.accent === 'cyan'
                ? 'border-navy-cyan/45 text-navy-cyan'
                : tool.accent === 'gold'
                ? 'border-navy-gold/45 text-navy-gold'
                : tool.accent === 'green'
                ? 'border-navy-green/45 text-navy-green'
                : 'border-navy-blue/45 text-navy-blue';

            return (
              <div
                key={tool.id}
                className="bento-card rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center hover:border-navy-cyan/35 transition-all group"
              >
                {/* Dashed Orbital Radar Circle */}
                <div
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-dashed flex flex-col items-center justify-center px-2.5 sm:px-3 bg-navy-elevated/60 group-hover:scale-105 transition-transform duration-300 ${ringStyle}`}
                >
                  <span className="font-mono text-[8.5px] sm:text-[9px] tracking-widest uppercase font-semibold opacity-90 mb-1">
                    {tool.ringLabel}
                  </span>
                  <span className="font-display font-bold text-xs sm:text-sm text-navy-fg leading-snug">
                    {tool.name}
                  </span>
                </div>
                <span className="text-[11px] text-navy-muted mt-2.5 sm:mt-3 font-medium leading-snug">
                  {tool.role}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Experiments;

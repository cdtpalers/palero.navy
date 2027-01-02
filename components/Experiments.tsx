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

const ToolkitLogo: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 't-antigravity':
      // Sleek Antigravity levitating delta + orbital spark
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 sm:w-12 sm:h-12" aria-hidden="true">
          <defs>
            <linearGradient id="ag-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <path
            d="M24 7L9 38.5C8.3 39.9 9.7 41.3 11.1 40.6L20.5 35.8C22.7 34.7 25.3 34.7 27.5 35.8L36.9 40.6C38.3 41.3 39.7 39.9 39 38.5L24 7Z"
            fill="url(#ag-grad)"
          />
          <path
            d="M24 16.5L17.5 30.2L24 27.3L30.5 30.2L24 16.5Z"
            fill="#FFFFFF"
            fillOpacity="0.9"
          />
          <ellipse
            cx="24"
            cy="28"
            rx="17"
            ry="5.5"
            transform="rotate(-14 24 28)"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeOpacity="0.75"
          />
        </svg>
      );

    case 't-gemini':
      // Google Gemini 4-point gradient sparkle
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 sm:w-12 sm:h-12" aria-hidden="true">
          <defs>
            <linearGradient id="gemini-grad" x1="12%" y1="12%" x2="88%" y2="88%">
              <stop offset="0%" stopColor="#1C7ED6" />
              <stop offset="45%" stopColor="#4F46E5" />
              <stop offset="80%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path
            d="M24 4C24.8 14.5 33.5 23.2 44 24C33.5 24.8 24.8 33.5 24 44C23.2 33.5 14.5 24.8 4 24C14.5 23.2 23.2 14.5 24 4Z"
            fill="url(#gemini-grad)"
          />
        </svg>
      );

    case 't-python':
      // Classic Python dual-snake emblem (Blue + Gold)
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 sm:w-12 sm:h-12" aria-hidden="true">
          <path
            d="M23.8 6C15.7 6 16.3 9.5 16.3 9.5L16.3 13.1H24.1V14.3H13.2C13.2 14.3 8 13.7 8 21.9C8 30.1 12.6 29.8 12.6 29.8H15.3V26C15.3 26 15.1 21.4 19.8 21.4H27.4C27.4 21.4 31.7 21.5 31.7 17.3V10.3C31.7 10.3 32.4 6 23.8 6ZM19.6 8.5C20.4 8.5 21 9.1 21 9.9C21 10.7 20.4 11.3 19.6 11.3C18.8 11.3 18.2 10.7 18.2 9.9C18.2 9.1 18.8 8.5 19.6 8.5Z"
            fill="#3776AB"
          />
          <path
            d="M24.2 42C32.3 42 31.7 38.5 31.7 38.5L31.7 34.9H23.9V33.7H34.8C34.8 33.7 40 34.3 40 26.1C40 17.9 35.4 18.2 35.4 18.2H32.7V22C32.7 22 32.9 26.6 28.2 26.6H20.6C20.6 26.6 16.3 26.5 16.3 30.7V37.7C16.3 37.7 15.6 42 24.2 42ZM28.4 39.5C27.6 39.5 27 38.9 27 38.1C27 37.3 27.6 36.7 28.4 36.7C29.2 36.7 29.8 37.3 29.8 38.1C29.8 38.9 29.2 39.5 28.4 39.5Z"
            fill="#F5B82E"
          />
        </svg>
      );

    case 't-qgis':
      // Recognizable QGIS green Q + directional arrow
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 sm:w-12 sm:h-12" aria-hidden="true">
          <defs>
            <linearGradient id="qgis-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93B023" />
              <stop offset="100%" stopColor="#4E8A2B" />
            </linearGradient>
          </defs>
          <path
            d="M23.5 8C14.9 8 8 14.9 8 23.5C8 32.1 14.9 39 23.5 39C26.7 39 29.7 38 32.1 36.4L27.6 31.9C26.4 32.5 25 32.8 23.5 32.8C18.4 32.8 14.2 28.6 14.2 23.5C14.2 18.4 18.4 14.2 23.5 14.2C28.6 14.2 32.8 18.4 32.8 23.5C32.8 25 32.5 26.4 31.9 27.6L36.4 32.1C38 29.7 39 26.7 39 23.5C39 14.9 32.1 8 23.5 8Z"
            fill="url(#qgis-grad)"
          />
          <path
            d="M24 24L39.5 39.5L40 32.5L35 32.5L27.5 24H24Z"
            fill="#EE7913"
          />
          <path
            d="M24 24L32.5 27.5L32.5 35L39.5 39.5L24 24Z"
            fill="#F5A623"
          />
        </svg>
      );

    case 't-esp32':
      // Iconic Arduino Teal infinity loop with - and +
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 sm:w-12 sm:h-12" aria-hidden="true">
          <path
            d="M15.2 16C10.7 16 7 19.6 7 24C7 28.4 10.7 32 15.2 32C19.5 32 21.8 28.8 24 25.3C26.2 28.8 28.5 32 32.8 32C37.3 32 41 28.4 41 24C41 19.6 37.3 16 32.8 16C28.5 16 26.2 19.2 24 22.7C21.8 19.2 19.5 16 15.2 16Z"
            fill="none"
            stroke="#00979D"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="12.2" y1="24" x2="17.2" y2="24" stroke="#00979D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="30.8" y1="24" x2="35.8" y2="24" stroke="#00979D" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="33.3" y1="21.5" x2="33.3" y2="26.5" stroke="#00979D" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    default:
      // Naval Navigation Brass Compass Rose + Anchor
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11 sm:w-12 sm:h-12" aria-hidden="true">
          <circle cx="24" cy="24" r="16.5" fill="none" stroke="#C89328" strokeWidth="2" strokeDasharray="3 2.5" />
          <circle cx="24" cy="24" r="11.5" fill="none" stroke="#0369A1" strokeWidth="1.6" strokeOpacity="0.65" />
          <polygon points="24,6 27.2,20.8 24,24 20.8,20.8" fill="#C89328" />
          <polygon points="24,42 27.2,27.2 24,24 20.8,27.2" fill="#0369A1" />
          <polygon points="6,24 20.8,20.8 24,24 20.8,27.2" fill="#0369A1" fillOpacity="0.7" />
          <polygon points="42,24 27.2,20.8 24,24 27.2,27.2" fill="#C89328" fillOpacity="0.7" />
          <circle cx="24" cy="24" r="3" fill="#FFFFFF" stroke="#C89328" strokeWidth="2" />
        </svg>
      );
  }
};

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

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {TOOLKIT_ITEMS.map((tool) => {
            const accentStyles =
              tool.accent === 'cyan'
                ? {
                    ring: 'border-navy-cyan/45',
                    glow: 'bg-navy-cyan/10',
                    badge: 'text-navy-cyan border-navy-cyan/25 bg-navy-cyan/5',
                  }
                : tool.accent === 'gold'
                ? {
                    ring: 'border-navy-gold/45',
                    glow: 'bg-navy-gold/10',
                    badge: 'text-navy-gold border-navy-gold/25 bg-navy-gold/5',
                  }
                : tool.accent === 'green'
                ? {
                    ring: 'border-navy-green/45',
                    glow: 'bg-navy-green/10',
                    badge: 'text-navy-green border-navy-green/25 bg-navy-green/5',
                  }
                : {
                    ring: 'border-navy-blue/45',
                    glow: 'bg-navy-blue/10',
                    badge: 'text-navy-blue border-navy-blue/25 bg-navy-blue/5',
                  };

            return (
              <div
                key={tool.id}
                className="bento-card rounded-2xl p-4 sm:p-5 relative overflow-hidden flex flex-col items-center text-center hover:border-navy-cyan/40 hover:-translate-y-0.5 transition-all duration-200 group"
              >
                {/* Soft Radial Glow */}
                <div
                  className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition-opacity ${accentStyles.glow}`}
                />

                {/* Top Category Chip */}
                <span
                  className={`relative font-mono text-[9px] tracking-widest uppercase font-semibold px-2.5 py-0.5 rounded-full border mb-3.5 ${accentStyles.badge}`}
                >
                  {tool.ringLabel}
                </span>

                {/* Dashed Orbital Radar Circle with Vector Logo */}
                <div
                  className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-dashed flex items-center justify-center bg-navy-elevated/70 group-hover:scale-105 transition-transform duration-300 ${accentStyles.ring}`}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-navy-surface border border-navy-comment/15 shadow-sm flex items-center justify-center">
                    <ToolkitLogo id={tool.id} />
                  </div>
                </div>

                {/* Tool Name & Role */}
                <h3 className="relative font-display font-bold text-sm sm:text-base text-navy-fg mt-3.5 leading-snug group-hover:text-navy-cyan transition-colors">
                  {tool.name}
                </h3>
                <span className="relative text-[11px] text-navy-muted mt-0.5 leading-snug">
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

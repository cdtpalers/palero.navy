import React, { useState } from 'react';
import { EXPERIMENTS_DATA } from '../constants';
import { ExperimentItem } from '../types';

type FilterType = 'ALL' | ExperimentItem['category'];

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'ALL', value: 'ALL' },
  { label: 'AI WORKFLOWS', value: 'AI_WORKFLOW' },
  { label: 'DATA & ML', value: 'DATA_ML' },
  { label: 'HARDWARE', value: 'HARDWARE' },
  { label: 'GEOSPATIAL', value: 'GEOSPATIAL' },
];

const Experiments: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');

  const filtered =
    activeFilter === 'ALL'
      ? EXPERIMENTS_DATA
      : EXPERIMENTS_DATA.filter((item) => item.category === activeFilter);

  return (
    <section id="experiments" className="py-16 md:py-24 scroll-mt-20 border-t border-navy-comment/15">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-navy-gold">03 //</span>
        <h2 className="font-mono text-xl sm:text-2xl font-bold text-navy-fg tracking-tight">
          AI_EXPERIMENTS_&amp;_PROJECTS
        </h2>
        <div className="flex-1 border-t border-navy-comment/15" />
      </div>
      <p className="text-navy-muted text-sm sm:text-base max-w-2xl mb-8 leading-relaxed">
        Hands-on experiments exploring AI workflows, data analytics, microcontrollers, and spatial
        mapping—driven by practical curiosity rather than traditional software engineering.
      </p>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`font-mono text-xs px-3.5 py-2 rounded-lg border transition-all duration-200 ${
                isActive
                  ? 'bg-navy-cyan/15 border-navy-cyan/50 text-navy-cyan shadow-sm'
                  : 'glass text-navy-comment hover:text-navy-fg hover:border-navy-comment/30'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map((item) => {
          const statusStyle =
            item.status === 'ACTIVE'
              ? 'text-navy-green border-navy-green/30 bg-navy-green/10'
              : item.status === 'COMPLETED'
              ? 'text-navy-cyan border-navy-cyan/30 bg-navy-cyan/10'
              : 'text-navy-gold border-navy-gold/30 bg-navy-gold/10';

          return (
            <article
              key={item.id}
              className="group glass rounded-xl p-6 flex flex-col justify-between hover:border-navy-cyan/35 transition-all duration-200"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-mono font-bold text-base text-navy-fg group-hover:text-navy-cyan transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <span className={`shrink-0 font-mono text-[10px] px-2.5 py-0.5 rounded-full border ${statusStyle}`}>
                    {item.status}
                  </span>
                </div>

                <p className="text-navy-muted text-sm leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <div className="flex items-end justify-between gap-3 pt-3 border-t border-navy-comment/10">
                <div className="flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[10px] text-navy-cyan bg-navy-cyan/5 border border-navy-cyan/20 px-2 py-0.5 rounded"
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
                    className="shrink-0 font-mono text-xs text-navy-gold hover:underline"
                  >
                    [GITHUB →]
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Experiments;

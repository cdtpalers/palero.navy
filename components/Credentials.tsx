import React, { useState } from 'react';
import { CREDENTIALS_DATA, GITHUB_WRAPPED_2026, PROFILE } from '../constants';

const MONTH_LABELS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

const GoogleMark: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

const Credentials: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showSnapshot, setShowSnapshot] = useState<boolean>(false);

  const handleCopyCredentialId = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(code);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const wrapped = GITHUB_WRAPPED_2026;

  return (
    <section id="credentials" className="pt-8 sm:pt-10 scroll-mt-20 lg:scroll-mt-6 space-y-5">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-navy-comment/25 bg-navy-elevated font-mono text-[11px] text-navy-muted mb-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-navy-green" />
            Verified Clearances &amp; Activity
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-fg tracking-tight">
            Credentials &amp;{' '}
            <span className="font-serif italic font-normal text-navy-cyan">
              Telemetry
            </span>
          </h2>
        </div>
        <span className="font-mono text-[11px] sm:text-xs text-navy-comment">
          GOOGLE × COURSERA · GITHUB {wrapped.year}
        </span>
      </div>

      {/* Verified Google / Coursera Credential Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {CREDENTIALS_DATA.map((cert, index) => (
          <article
            key={cert.id}
            className="bento-card rounded-2xl p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between hover:border-navy-cyan/40 transition-all duration-200 group"
          >
            {/* Decorative Certificate Seal Watermark */}
            <div className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full border border-dashed border-navy-gold/25 flex items-center justify-center opacity-70">
              <div className="w-24 h-24 rounded-full border border-navy-cyan/20 flex items-center justify-center">
                <span className="font-mono text-[9px] tracking-widest text-navy-gold/50 uppercase">
                  VERIFIED
                </span>
              </div>
            </div>

            <div className="relative">
              {/* Top Issuer & Verified Row */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-elevated border border-navy-comment/20 flex items-center justify-center shrink-0">
                    <GoogleMark />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-xs text-navy-fg leading-tight">
                      {cert.issuer}
                    </div>
                    <div className="font-mono text-[10px] text-navy-comment">
                      via {cert.platform}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium px-2.5 py-0.5 rounded-full border border-navy-green/35 bg-navy-green/10 text-navy-green">
                    <span className="w-1.5 h-1.5 rounded-full bg-navy-green" />
                    VERIFIED
                  </span>
                  <div className="font-mono text-[10px] text-navy-comment mt-1">
                    {cert.issuedDate}
                  </div>
                </div>
              </div>

              {/* Credential Ribbon Index & Title */}
              <div className="font-mono text-[10px] tracking-widest uppercase text-navy-gold font-semibold mb-1">
                CERT_0{index + 1} // COURSE CERTIFICATE
              </div>
              <h3 className="font-display font-bold text-lg sm:text-xl text-navy-fg leading-snug group-hover:text-navy-cyan transition-colors">
                {cert.title}
              </h3>
              <p className="text-xs sm:text-sm text-navy-muted leading-relaxed mt-2 mb-5">
                {cert.focus}
              </p>
            </div>

            {/* Bottom Verification Bar */}
            <div className="relative pt-3.5 border-t border-navy-comment/15 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => handleCopyCredentialId(cert.credentialId)}
                title="Copy credential verification ID"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-lg bg-navy-elevated border border-navy-comment/20 text-navy-muted hover:text-navy-fg hover:border-navy-cyan/40 transition-colors"
              >
                <span className="text-navy-comment">ID:</span>
                <span className="text-navy-fg font-medium">{cert.credentialId}</span>
                <span className="text-[10px] text-navy-cyan ml-0.5">
                  {copiedId === cert.credentialId ? '✓' : '⧉'}
                </span>
              </button>

              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold bg-navy-cyan text-navy-btnfg hover:brightness-110 transition-all shadow-sm"
              >
                <span>Verify Credential</span>
                <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* 2026 GitHub Telemetry Console (Native Tech-Navy Reimagining of Git Wrapped) */}
      <div className="bento-card naval-grid rounded-2xl p-5 sm:p-7 relative overflow-hidden">
        <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-navy-cyan/10 blur-3xl pointer-events-none" />

        {/* Telemetry Header */}
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-navy-comment/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-navy-elevated border border-navy-cyan/30 text-navy-cyan flex items-center justify-center shrink-0">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-bold text-base sm:text-lg text-navy-fg">
                  GitHub Year-in-Code · {wrapped.year}
                </h3>
                <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-navy-gold/15 border border-navy-gold/35 text-navy-gold">
                  {wrapped.percentile}
                </span>
                <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-navy-cyan/10 border border-navy-cyan/30 text-navy-cyan">
                  LVL: {wrapped.powerLevel.toUpperCase()}
                </span>
              </div>
              <p className="font-mono text-[11px] text-navy-comment mt-0.5">
                @{wrapped.handle} · git-wrapped.com verified log
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowSnapshot(true)}
              className="px-3.5 py-1.5 rounded-full font-mono text-[11px] font-medium border border-navy-comment/25 bg-navy-surface text-navy-fg hover:border-navy-gold/50 hover:text-navy-gold transition-colors"
            >
              View Wrapped Card
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 rounded-full font-mono text-[11px] font-semibold bg-navy-elevated border border-navy-cyan/30 text-navy-cyan hover:bg-navy-cyan hover:text-navy-btnfg transition-colors"
            >
              Profile ↗
            </a>
          </div>
        </div>

        {/* Telemetry Bento Metrics */}
        <div className="relative grid lg:grid-cols-12 gap-4 mt-5">
          {/* Left: Commits + 12-Month Cadence Bar Chart */}
          <div className="lg:col-span-6 rounded-xl p-4 sm:p-5 bg-navy-elevated/75 border border-navy-comment/15 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] tracking-widest uppercase text-navy-comment">
                  TOTAL COMMITS ({wrapped.year})
                </div>
                <div className="font-display font-bold text-4xl sm:text-5xl text-navy-fg tracking-tight mt-1">
                  {wrapped.commits}
                </div>
              </div>
              <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-navy-gold/10 border border-navy-gold/30 text-navy-gold font-medium">
                PEAK: {wrapped.bestMonth.toUpperCase()}
              </span>
            </div>

            {/* 12-Month Activity Bar Cadence */}
            <div className="mt-5 pt-3 border-t border-navy-comment/10">
              <div className="flex items-end justify-between gap-1.5 h-16">
                {wrapped.monthlyActivity.map((height, idx) => {
                  const isPeak = idx === 6; // July
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                      <div
                        className={`w-full rounded-t-md transition-all ${
                          isPeak
                            ? 'bg-navy-gold shadow-[0_0_12px_rgba(224,179,84,0.4)]'
                            : height >= 24
                            ? 'bg-navy-cyan/80'
                            : 'bg-navy-comment/25'
                        }`}
                        style={{ height: `${height}%`, minHeight: '4px' }}
                        title={`${MONTH_LABELS[idx]}`}
                      />
                      <span
                        className={`font-mono text-[9px] ${
                          isPeak ? 'text-navy-gold font-bold' : 'text-navy-comment'
                        }`}
                      >
                        {MONTH_LABELS[idx]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: 4-Cell Tactical Telemetry Sub-Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl p-4 bg-navy-elevated/75 border border-navy-comment/15">
              <div className="font-mono text-[10px] tracking-wider uppercase text-navy-comment">
                ACTIVE DAYS
              </div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-navy-cyan mt-1">
                {wrapped.activeDays}
                <span className="text-xs font-mono font-normal text-navy-muted ml-1">days</span>
              </div>
              <div className="text-[11px] text-navy-comment mt-1">Across {wrapped.year}</div>
            </div>

            <div className="rounded-xl p-4 bg-navy-elevated/75 border border-navy-comment/15">
              <div className="font-mono text-[10px] tracking-wider uppercase text-navy-comment">
                BEST STREAK
              </div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-navy-gold mt-1">
                {wrapped.streakDays}
                <span className="text-xs font-mono font-normal text-navy-muted ml-1">days</span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${
                      i < wrapped.streakDays ? 'bg-navy-gold' : 'bg-navy-comment/25'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-xl p-4 bg-navy-elevated/75 border border-navy-comment/15">
              <div className="font-mono text-[10px] tracking-wider uppercase text-navy-comment">
                PEAK MONTH
              </div>
              <div className="font-display font-bold text-xl sm:text-2xl text-navy-fg mt-1">
                {wrapped.bestMonth}
              </div>
              <div className="text-[11px] text-navy-comment mt-1">Highest commit sprint</div>
            </div>

            <div className="rounded-xl p-4 bg-navy-elevated/75 border border-navy-comment/15">
              <div className="font-mono text-[10px] tracking-wider uppercase text-navy-comment">
                PEAK DAY
              </div>
              <div className="font-display font-bold text-xl sm:text-2xl text-navy-fg mt-1">
                Tuesday
              </div>
              <div className="text-[11px] text-navy-comment mt-1">Most active weekday</div>
            </div>
          </div>
        </div>

        {/* Language Composition Bar */}
        <div className="relative mt-4 rounded-xl p-4 bg-navy-elevated/75 border border-navy-comment/15">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="font-mono text-[10px] tracking-widest uppercase text-navy-comment">
              LANGUAGE COMPOSITION
            </span>
            <span className="font-mono text-[11px] font-semibold text-navy-fg">
              Top: TypeScript &amp; Python (34% each)
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full overflow-hidden flex gap-0.5 bg-navy-dark/30">
            {wrapped.languages.map((lang) => (
              <div
                key={lang.name}
                className={`h-full ${lang.colorClass}`}
                style={{ width: `${lang.percent}%` }}
                title={`${lang.name}: ${lang.percent}%`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3">
            {wrapped.languages.map((lang) => (
              <span
                key={lang.name}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-navy-muted"
              >
                <span className={`w-2 h-2 rounded-full ${lang.dotClass}`} />
                <span className="text-navy-fg font-medium">{lang.name}</span>
                <span>{lang.percent}%</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Original Wrapped Card Lightbox Modal */}
      {showSnapshot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowSnapshot(false)}
        >
          <div
            className="relative max-w-sm w-full rounded-2xl overflow-hidden border border-navy-comment/30 bg-[#050a14] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="font-mono text-xs text-slate-300">
                git-wrapped.com // @{wrapped.handle} ({wrapped.year})
              </span>
              <button
                type="button"
                onClick={() => setShowSnapshot(false)}
                aria-label="Close wrapped preview"
                className="w-7 h-7 rounded-lg border border-white/15 text-slate-300 hover:text-white flex items-center justify-center"
              >
                ×
              </button>
            </div>
            <div className="p-3 max-h-[80vh] overflow-y-auto">
              <img
                src={wrapped.snapshotImage}
                alt={`GitHub Wrapped ${wrapped.year} for @${wrapped.handle}`}
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Credentials;

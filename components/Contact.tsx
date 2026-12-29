import React, { useState } from 'react';
import { PROFILE } from '../constants';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 scroll-mt-20 border-t border-navy-comment/15">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-navy-gold">04 //</span>
        <h2 className="font-mono text-xl sm:text-2xl font-bold text-navy-fg tracking-tight">
          COMMS_CHANNEL
        </h2>
        <div className="flex-1 border-t border-navy-comment/15" />
      </div>

      <div className="glass rounded-xl p-6 sm:p-8 md:p-10 mt-6">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="font-mono text-xs text-navy-green">
              ● CHANNEL_OPEN // SAN MIGUEL, ILOILO, PH
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-navy-fg tracking-tight">
              Let&apos;s connect.
            </h3>
            <p className="text-navy-muted text-sm sm:text-base leading-relaxed max-w-xl">
              Always glad to connect with fellow cadets, naval professionals, and anyone curious
              about practical AI tools, workflows, and emerging technology.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-mono text-xs sm:text-sm bg-navy-gold/15 border border-navy-gold/40 text-navy-gold hover:bg-navy-gold/25 transition-colors"
              >
                <span>SEND_EMAIL</span>
                <span>→</span>
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-mono text-xs sm:text-sm glass text-navy-fg hover:text-navy-cyan hover:border-navy-cyan/40 transition-colors"
              >
                <span>{copied ? 'COPIED_EMAIL ✓' : 'COPY_EMAIL'}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3 font-mono text-xs">
            <a
              href={`mailto:${PROFILE.email}`}
              className="block p-4 rounded-lg bg-navy-dark/50 border border-navy-comment/15 hover:border-navy-cyan/40 transition-colors"
            >
              <div className="text-navy-comment text-[10px] mb-1">EMAIL</div>
              <div className="text-navy-fg break-all">{PROFILE.email}</div>
            </a>

            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="block p-4 rounded-lg bg-navy-dark/50 border border-navy-comment/15 hover:border-navy-cyan/40 transition-colors"
            >
              <div className="text-navy-comment text-[10px] mb-1">PHONE</div>
              <div className="text-navy-fg">{PROFILE.phoneDisplay}</div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="block p-4 rounded-lg bg-navy-dark/50 border border-navy-comment/15 hover:border-navy-gold/40 transition-colors"
            >
              <div className="text-navy-comment text-[10px] mb-1">GITHUB</div>
              <div className="text-navy-cyan flex items-center justify-between">
                <span>github.com/{PROFILE.githubHandle}</span>
                <span>↗</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

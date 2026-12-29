import React, { useState } from 'react';
import { PROFILE } from '../constants';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Message from ${name.trim() || 'palero.navy visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name || 'Not provided'}\nEmail: ${email || 'Not provided'}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="pt-8 sm:pt-10 pb-6 sm:pb-8 scroll-mt-20 lg:scroll-mt-6">
      <div className="bento-card rounded-2xl p-5 sm:p-8 md:p-10">
        <div className="grid lg:grid-cols-12 gap-7 sm:gap-8 items-start">
          {/* Left Column: Editorial CTA & Info Tiles */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-navy-comment/25 bg-navy-elevated font-mono text-[11px] text-navy-green font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-navy-green animate-pulse" />
              Comms Open
            </span>

            <div>
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-navy-fg tracking-tight leading-tight">
                Get in Touch{' '}
                <span className="font-serif italic font-normal text-navy-cyan">
                  Today
                </span>
              </h2>
              <p className="text-sm text-navy-muted leading-relaxed mt-2.5 sm:mt-3">
                Always glad to connect with fellow cadets, naval professionals, and anyone
                curious about practical AI tools, workflows, and emerging technology.
              </p>
            </div>

            {/* Compact Contact Tiles */}
            <div className="space-y-2.5 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-navy-elevated/75 border border-navy-comment/15 hover:border-navy-cyan/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-cyan/10 border border-navy-cyan/25 text-navy-cyan flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-navy-comment uppercase">
                    Email
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-navy-fg truncate">
                    {PROFILE.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-navy-elevated/75 border border-navy-comment/15 hover:border-navy-gold/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-gold/10 border border-navy-gold/25 text-navy-gold flex items-center justify-center shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="font-mono text-[10px] text-navy-comment uppercase">
                    Call / SMS
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-navy-fg">
                    {PROFILE.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-navy-elevated/75 border border-navy-comment/15 hover:border-navy-cyan/40 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-navy-cyan/10 border border-navy-cyan/25 text-navy-cyan flex items-center justify-center shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-navy-comment uppercase">
                      GitHub
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-navy-fg truncate">
                      github.com/{PROFILE.githubHandle}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-xs text-navy-cyan">↗</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-mono text-xs border border-navy-comment/25 text-navy-muted hover:text-navy-gold hover:border-navy-gold/40 transition-colors"
            >
              <span>{copied ? 'Email Copied ✓' : 'Copy Email Address'}</span>
            </button>
          </div>

          {/* Right Column: Tactical Message Composer */}
          <div className="lg:col-span-7 rounded-2xl p-4 sm:p-6 bg-navy-elevated/60 border border-navy-comment/15">
            <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
              <h3 className="font-display font-bold text-base sm:text-lg text-navy-fg">
                Leave a Message
              </h3>
              <span className="font-mono text-[10px] text-navy-comment">
                {PROFILE.locationShort.toUpperCase()}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-navy-surface border border-navy-comment/20 text-base sm:text-sm text-navy-fg placeholder:text-navy-comment focus:outline-none focus:border-navy-cyan/60 transition-colors"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-navy-surface border border-navy-comment/20 text-base sm:text-sm text-navy-fg placeholder:text-navy-comment focus:outline-none focus:border-navy-cyan/60 transition-colors"
                />
              </div>

              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject (e.g., AI Workflow Collaboration)"
                className="w-full px-4 py-3 rounded-xl bg-navy-surface border border-navy-comment/20 text-base sm:text-sm text-navy-fg placeholder:text-navy-comment focus:outline-none focus:border-navy-cyan/60 transition-colors"
              />

              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                required
                className="w-full px-4 py-3 rounded-xl bg-navy-surface border border-navy-comment/20 text-base sm:text-sm text-navy-fg placeholder:text-navy-comment focus:outline-none focus:border-navy-cyan/60 transition-colors resize-none"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-navy-comment">
                  Opens your default mail client
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none px-6 py-3 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-navy-cyan text-navy-btnfg hover:brightness-110 transition-all shadow-[0_8px_20px_rgba(3,105,161,0.22)]"
                  >
                    Send Message
                  </button>
                  <button
                    type="submit"
                    aria-label="Send Message"
                    className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-navy-cyan/40 text-navy-cyan hover:bg-navy-cyan hover:text-navy-btnfg flex items-center justify-center transition-colors shrink-0"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

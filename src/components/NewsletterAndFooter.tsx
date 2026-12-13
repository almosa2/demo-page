import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Youtube, Instagram, Linkedin } from 'lucide-react';
import { CategoryId } from '../data/modelsData';
import { validateEmailInput } from '../utils/modelsLogic';
import { SignatureTrajectory, TheLineLogo } from './BrandMark';

interface NewsletterAndFooterProps {
  emailInputRef: React.RefObject<HTMLInputElement | null>;
  onNavigateCategory: (cat: CategoryId) => void;
  onOpenChannelPreview: () => void;
}

export function NewsletterSection({
  emailInputRef,
  onOpenChannelPreview,
}: {
  emailInputRef: React.RefObject<HTMLInputElement | null>;
  onOpenChannelPreview: () => void;
}) {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEmailInput(email);
    if (!check.valid) {
      setErrorMsg(check.message ?? 'Please enter a valid email address.');
      return;
    }
    setErrorMsg(null);
    setSubmittedEmail(email.trim());
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="bg-white py-16 lg:py-[88px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0">
        <div className="max-w-[640px] mx-auto text-center">
          <p className="font-technical text-[12px] tracking-[0.02em] text-[#315F49] font-medium">
            Stay Connected
          </p>
          <h2 className="mt-2 text-[30px] md:text-[40px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202722]">
            Curiosity doesn&apos;t{' '}
            <span className="font-editorial italic font-normal text-[#315F49]">stop here.</span>
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#303B36]">
            Discover new concepts, educational videos, and upcoming publications.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                ref={emailInputRef}
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter your email address"
                aria-invalid={Boolean(errorMsg)}
                aria-describedby={errorMsg ? 'newsletter-error' : 'newsletter-note'}
                className="flex-1 h-[50px] px-4 rounded-sm bg-white border border-[#E7EBE8] focus:border-[#315F49] focus:outline-none text-[15px] text-[#202722] placeholder:text-[#747D77]"
              />
              <button
                type="submit"
                className="h-[50px] px-6 rounded-sm bg-[#315F49] hover:bg-[#274D3B] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {errorMsg && (
              <p
                id="newsletter-error"
                role="alert"
                className="mt-2.5 text-left text-[13px] font-medium text-[#c84b22]"
              >
                {errorMsg}
              </p>
            )}

            {submittedEmail && (
              <div
                role="status"
                className="mt-3 p-3.5 bg-[#F7F9F7] border border-[#315F49]/40 rounded-sm text-left flex items-start gap-2.5"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#315F49] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-[13px] text-[#202722]">
                  Preview confirmation for <strong>{submittedEmail}</strong>. Official newsletter
                  dispatch will connect once TheLine launches its mailing service.
                </p>
              </div>
            )}

            <p id="newsletter-note" className="mt-3 text-[12px] text-[#747D77]">
              No spam. Respecting your privacy—unsubscribe at any time with a single click.
            </p>
          </form>

          {/* Social channels */}
          <div className="mt-8 pt-6 border-t border-[#E7EBE8] flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={onOpenChannelPreview}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#202722] hover:text-[#315F49] transition-colors cursor-pointer"
            >
              <Youtube className="w-4 h-4 text-[#EA7949]" aria-hidden="true" />
              <span>YouTube Channel</span>
            </button>
            <a
              href="#newsletter"
              onClick={(e) => {
                e.preventDefault();
                emailInputRef.current?.focus();
              }}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#202722] hover:text-[#315F49] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#527B9A]" aria-hidden="true" />
              <span>Instagram</span>
            </a>
            <a
              href="#newsletter"
              onClick={(e) => {
                e.preventDefault();
                emailInputRef.current?.focus();
              }}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#202722] hover:text-[#315F49] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#527B9A]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({
  onNavigateCategory,
  onOpenChannelPreview,
}: Omit<NewsletterAndFooterProps, 'emailInputRef'>) {
  return (
    <footer className="bg-[#202722] text-white border-t border-[#303B36]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 xl:px-0 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <TheLineLogo tone="light" size="md" />
            <p className="text-[14px] text-white/75 max-w-[280px] leading-[1.6]">
              Complex ideas. Clear lines. Visual explanations of scientific and practical models.
            </p>
            <div className="pt-1">
              <SignatureTrajectory variant="footer" className="w-44 h-8" />
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-6 text-[13px]">
            <div>
              <h3 className="font-technical text-[11px] uppercase tracking-[0.1em] text-white/55 mb-3">
                Explore
              </h3>
              <ul className="space-y-2 text-white/85">
                <li>
                  <a href="#model-library" className="hover:text-[#EA7949] transition-colors">
                    Concepts
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory('marketing')}
                    className="hover:text-[#EA7949] transition-colors text-left cursor-pointer"
                  >
                    Marketing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory('change-management')}
                    className="hover:text-[#EA7949] transition-colors text-left cursor-pointer"
                  >
                    Change Management
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory('business-administration')}
                    className="hover:text-[#EA7949] transition-colors text-left cursor-pointer"
                  >
                    Business Admin
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory('innovation')}
                    className="hover:text-[#EA7949] transition-colors text-left cursor-pointer"
                  >
                    Innovation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateCategory('finance')}
                    className="hover:text-[#EA7949] transition-colors text-left cursor-pointer"
                  >
                    Finance
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-technical text-[11px] uppercase tracking-[0.1em] text-white/55 mb-3">
                Watch
              </h3>
              <ul className="space-y-2 text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={onOpenChannelPreview}
                    className="hover:text-[#EA7949] transition-colors text-left cursor-pointer"
                  >
                    YouTube Videos
                  </button>
                </li>
                <li>
                  <a href="#video-journal" className="hover:text-[#EA7949] transition-colors">
                    Latest Videos
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-technical text-[11px] uppercase tracking-[0.1em] text-white/55 mb-3">
                About
              </h3>
              <ul className="space-y-2 text-white/85">
                <li>
                  <a href="#philosophy" className="hover:text-[#EA7949] transition-colors">
                    TheLine
                  </a>
                </li>
                <li>
                  <a href="#founder" className="hover:text-[#EA7949] transition-colors">
                    Gerald Hollaus
                  </a>
                </li>
                <li>
                  <a href="#publications" className="hover:text-[#EA7949] transition-colors">
                    Publications
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-technical text-[11px] uppercase tracking-[0.1em] text-white/55 mb-3">
                Connect
              </h3>
              <ul className="space-y-2 text-white/85">
                <li>
                  <button
                    type="button"
                    onClick={onOpenChannelPreview}
                    className="hover:text-[#EA7949] transition-colors text-left cursor-pointer"
                  >
                    YouTube
                  </button>
                </li>
                <li>
                  <a href="#newsletter" className="hover:text-[#EA7949] transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#newsletter" className="hover:text-[#EA7949] transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#newsletter" className="hover:text-[#EA7949] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-technical text-[11px] uppercase tracking-[0.1em] text-white/55 mb-3">
                Legal
              </h3>
              <ul className="space-y-2 text-white/85">
                <li>
                  <a href="#top" className="hover:text-[#EA7949] transition-colors">
                    Imprint
                  </a>
                </li>
                <li>
                  <a href="#newsletter" className="hover:text-[#EA7949] transition-colors">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12px] text-white/65">
          <span>© 2026 TheLine · theline.at</span>
          <span className="font-editorial italic text-[14px] text-white/90">
            Follow the line. Keep questioning.
          </span>
        </div>
      </div>
    </footer>
  );
}

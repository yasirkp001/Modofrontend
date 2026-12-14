import api from './api';
import React, { useState } from 'react';

/* ── Footer ── */
const Footer = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  async function subscribe(event) {
    event.preventDefault();
    setStatus('sending');
    try {
      await api.post('/api/newsletter', { email });
      setEmail('');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="px-6 md:px-10 lg:px-16 py-12 md:py-16 max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">

          {/* Brand */}
          <div>
            <img src="/logo.png" alt="MODO Mattress" className="h-12 sm:h-16 w-auto object-contain mb-4" />
            <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-5">
              Exceptional Comfort. Timeless Design. Architectural beds, natural mattresses, and bedroom furniture crafted in small batches since 1988.
            </p>
          </div>


          {/* Atelier & Care */}
          <div>
            <p className="text-sm tracking-[0.1em] uppercase text-[#626262] font-sans font-medium mb-5">Atelier & Care</p>
            <ul className="space-y-3">
              {[
                { label: 'About Us & Workshop',   page: 'about' },
                { label: 'Contact & Showrooms',   page: 'contact' },
                { label: 'Returns', page: 'returns' },
                { label: 'Privacy Policy',         page: 'privacy' },
              ].map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => onNavigate && onNavigate(page)}
                    className="text-sm text-[#555555] font-sans font-light hover:text-[#111111] transition-colors text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-sm tracking-[0.1em] uppercase text-[#626262] font-sans font-medium mb-5">Private Journal</p>
            <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-5">
              Receive seasonal lookbooks, fabric swatch releases, and private showroom invitations.
            </p>
            <form className="flex flex-col gap-2" onSubmit={subscribe}>
              <div className="flex items-center gap-2 bg-white border border-[#D6D6D6] px-3 py-3">
                <svg className="w-4 h-4 text-[#777777] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
                <input
                  required disabled={status === 'sending'} id="newsletter-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setStatus(''); }}
                  className="min-w-0 flex-1 text-sm text-[#111111] placeholder-[#777777] bg-transparent outline-none font-sans font-light"
                  aria-label="Your email address"
                />
              </div>
              <button 
                disabled={status === 'sending'} type="submit"
                className="w-full bg-[#111111] text-white text-sm tracking-[0.1em] uppercase font-sans py-3.5 hover:bg-[#333333] transition-colors font-medium focus:ring-2 focus:ring-offset-2 focus:ring-[#111111]"
                aria-label="Subscribe to newsletter"
              >
                Subscribe
              </button>
              <span role="status">{status === 'success' && 'You’re subscribed.'}{status === 'error' && 'Subscription failed. Please try again.'}</span>
            </form>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#BDBDBD]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 py-5 flex flex-col sm:flex-row items-center justify-center sm:justify-between text-center gap-3">
          <p className="text-sm text-[#555555] font-sans font-light">© 2026 MODO Mattress. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const FooterCTA = ({ onNavigate }) => (
  <Footer onNavigate={onNavigate} />
);

export default FooterCTA;

import React from 'react';

/* ── 404 page: shown for any URL other than "/" ── */
const NotFoundPage = () => (
  <main className="min-h-screen w-full bg-[#FFFFFF] flex flex-col items-center justify-center text-center px-6 py-24">
    <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-5 font-sans font-medium">
      Error 404
    </p>
    <h1 className="font-serif text-[#111111] leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
      This page has drifted off.
    </h1>
    <p className="text-sm text-[#555555] font-sans font-light leading-relaxed max-w-md mb-10">
      The page you were looking for doesn't exist or has moved. Let's get you back to restful sleep.
    </p>
    <a
      href="/"
      className="border-2 border-[#111111] text-[#111111] text-sm tracking-[0.1em] uppercase font-sans px-12 py-4 hover:bg-[#111111] hover:text-white transition-colors font-medium focus:ring-2 focus:ring-[#111111] focus:ring-offset-2"
    >
      Return to Home
    </a>
  </main>
);

export default NotFoundPage;

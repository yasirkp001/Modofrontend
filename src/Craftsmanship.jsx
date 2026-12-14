import React from 'react';

const stats = [
  { value: '38 yrs', label: 'Workshop Heritage' },
  { value: '100%', label: 'FSC Hardwood' },
  { value: '15 yr', label: 'Frame Warranty' },
];

const Craftsmanship = () => (
  <section className="bg-[#FFFFFF] px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 md:py-24" aria-labelledby="craftsmanship-heading">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-start">

        {/* Left */}
        <div className="flex flex-col h-full">
          <div>
            <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 sm:mb-5 font-sans font-medium">
              Our Manufacturing Heritage
            </p>
            <h2 id="craftsmanship-heading" className="font-serif text-[#111111] leading-[1.15] mb-5 sm:mb-6" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.88rem)' }}>
              Crafted with Precision.<br />Designed for Life.
            </h2>
            <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-8 sm:mb-10 max-w-sm">
              Every Modo Mattress bed begins as kiln-dried European timber in our family-run workshop. Our cabinetmakers mill each rail to sub-millimetre tolerances before our upholsterers hand-pleat natural Belgian linen over breathable wool layers.
            </p>
          </div>
          <div className="mt-auto">
            <hr className="border-[#D6D6D6] mb-6 sm:mb-8" />
            <div className="grid grid-cols-3 gap-6 sm:gap-10 mb-8 sm:mb-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xl sm:text-2xl font-serif text-[#111111] leading-none mb-1">{s.value}</p>
                  <p className="text-sm  text-[#555555] font-sans font-light tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
            <button className="border border-[#111111] text-[#111111] text-sm tracking-[0.1em] uppercase font-sans px-6 sm:px-7 py-3 sm:py-3.5 hover:bg-[#111111] hover:text-white transition-colors font-medium w-full sm:w-auto">
              Tour Our Workshop
            </button>
          </div>
        </div>

        {/* Right — staggered images */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
          <div className="flex flex-col gap-3">
            <div className="overflow-hidden bg-[#F3F3F3]" style={{ aspectRatio: '3/4' }}>
              <img
                src="https://images.unsplash.com/photo-1565372195458-9de0b320ef04?q=80&w=900&auto=format&fit=crop"
                alt="Hand-sanded mortise-and-tenon oak joinery"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <p className="text-sm text-[#555555] font-sans font-light leading-snug">
              01 — Hand-sanded mortise-and-tenon oak joinery
            </p>
          </div>
          <div className="flex flex-col gap-3 mt-10 sm:mt-14">
            <div className="overflow-hidden bg-[#F3F3F3]" style={{ aspectRatio: '3/4' }}>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=900&auto=format&fit=crop"
                alt="Belgian linen tailoring and brushed bronze hardware"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <p className="text-sm text-[#555555] font-sans font-light leading-snug">
              02 — Belgian linen tailoring & brushed bronze hardware
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default Craftsmanship;

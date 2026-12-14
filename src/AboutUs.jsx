import React from 'react';

/* ── Hero Banner ── */
const AboutHero = () => (
  <div className="relative w-full overflow-hidden" style={{ height: '42vh', minHeight: '240px' }}>
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: 'url("/atelier-bedroom.jpg")' }}
    />
    <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.48)' }} />
    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
      <p className="text-sm tracking-[0.1em] uppercase text-white/60 mb-4 font-sans font-medium">
        Our Story
      </p>
      <h1 className="font-serif text-white leading-tight" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.6rem)' }}>
        About MODO Mattress
      </h1>
    </div>
  </div>
);

/* ── Brand Story ── */
const BrandStory = () => (
  <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        {/* Left — text */}
        <div>
          <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">
            About Us — MODO Mattress
          </p>
          <h2 className="font-serif text-[#111111] leading-tight mb-8" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
            A Trusted Name in Sleep Since 2018
          </h2>

          <div className="space-y-6 text-sm text-[#444444] font-sans font-light leading-[1.85]">
            <p>
              Founded in 2018, MODO Mattress has established itself as a trusted name in the mattress manufacturing industry, dedicated to delivering superior comfort, exceptional quality, and innovative sleep solutions.
            </p>
            <p>
              Driven by strong leadership, strategic vision, and a commitment to excellence, MODO continues to grow with a focus on customer satisfaction, product innovation, and long-term success.
            </p>
            <p>
              At MODO, we believe that quality sleep is the foundation of a better life. We are committed to manufacturing premium-quality mattresses using carefully selected materials and advanced manufacturing techniques. Our focus on quality, durability, comfort, and sustainable innovation has strengthened our brand identity and positioned MODO for growth in the global mattress market.
            </p>
            <p>
              With a passion for excellence and a customer-first approach, MODO continues to redefine the standards of modern sleep comfort.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="mt-12 space-y-8">
            <div>
              <hr className="border-[#D6D6D6] mb-7" />
              <h3 className="text-sm font-serif text-[#111111] mb-3">Our Vision</h3>
              <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">
                To become a leading and globally recognized mattress brand by delivering world-class sleep solutions through innovation, uncompromising quality, and exceptional comfort.
              </p>
            </div>
            <div>
              <hr className="border-[#D6D6D6] mb-7" />
              <h3 className="text-sm font-serif text-[#111111] mb-3">Our Mission</h3>
              <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">
                To enhance the quality of sleep and everyday living by manufacturing premium mattresses that combine comfort, durability, innovation, and value.
              </p>
            </div>
          </div>
        </div>

        {/* Right — image */}
        <div className="flex flex-col gap-5">
          <div className="overflow-hidden bg-[#F3F3F3]" style={{ aspectRatio: '3/4' }}>
            <img
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop"
              alt="MODO Mattress workshop"
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
          <p className="text-sm text-[#555555] font-sans font-light">
            Our workshop — where every mattress begins its journey.
          </p>
        </div>

      </div>
    </div>
  </section>
);

/* ── Stats bar ── */
const stats = [
  { value: '2018', label: 'Founded' },
  { value: '50K+', label: 'Mattresses Delivered' },
  { value: '15 yr', label: 'Quality Warranty' },
  { value: '100%', label: 'FSC Certified Materials' },
];

const StatsBar = () => (
  <section className="bg-[#111111] px-6 md:px-10 lg:px-16 py-16">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="font-serif text-white leading-none mb-2" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)' }}>
              {s.value}
            </p>
            <p className="text-sm text-white/50 font-sans font-light tracking-[0.1em] uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Manufacturing process ── */
const steps = [
  {
    num: '01',
    title: 'Material Selection',
    body: 'We source only FSC-certified hardwoods, natural latex, and Belgian-woven fabrics. Every raw material passes our tactile and durability benchmarks before entering production.',
  },
  {
    num: '02',
    title: 'Precision Engineering',
    body: 'Our cabinetmakers mill each component to sub-millimetre tolerances. Mortise-and-tenon joinery ensures structural integrity that lasts decades, not years.',
  },
  {
    num: '03',
    title: 'Hand Upholstery',
    body: 'Master upholsterers hand-pleat natural Belgian linen over breathable wool batting layers, creating a surface that is as beautiful as it is comfortable.',
  },
  {
    num: '04',
    title: 'Quality Inspection',
    body: 'Every unit undergoes a 48-point quality check — from corner-joint stress tests to fabric tension measurement — before it earns the MODO mark.',
  },
];

const ManufacturingProcess = () => (
  <section className="bg-[#F3F3F3] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">How We Build</p>
        <h2 className="font-serif text-[#111111] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Our Manufacturing Process
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step) => (
          <div key={step.num} className="flex flex-col">
            <p className="font-serif text-[#626262] text-5xl leading-none mb-5 opacity-60">{step.num}</p>
            <hr className="border-[#BDBDBD] mb-5" />
            <h3 className="text-sm font-serif text-[#111111] mb-3">{step.title}</h3>
            <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Quality Standards ── */
const qualities = [
  { title: 'Premium Raw Materials', body: 'Every fibre, foam layer, and frame component meets our strict sourcing criteria for sustainability and longevity.' },
  { title: 'Advanced Manufacturing', body: 'CNC precision milling combined with hand-finishing ensures tolerances that mass production simply cannot achieve.' },
  { title: 'Ergonomic Design', body: 'Each mattress profile is shaped around human sleep posture — spinal alignment is engineered in, not an afterthought.' },
  { title: 'Sustainable Innovation', body: 'We continually invest in low-emission production methods and recyclable packaging without compromising on quality.' },
  { title: 'Customer-First Culture', body: 'From bespoke consultation to white-glove delivery, every touchpoint is designed around your comfort and confidence.' },
  { title: 'Global Standards', body: 'MODO products are manufactured to international quality frameworks, positioning us for recognition in markets worldwide.' },
];

const QualityStandards = () => (
  <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">Our Standards</p>
        <h2 className="font-serif text-[#111111] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Quality at Every Layer
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-10">
        {qualities.map((q) => (
          <div key={q.title}>
            <div className="w-8 h-px bg-[#626262] mb-5" />
            <h3 className="text-sm font-serif text-[#111111] mb-2">{q.title}</h3>
            <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">{q.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Why trust us ── */
const TrustSection = () => (
  <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">Why Customers Trust Us</p>
          <h2 className="font-serif text-[#111111] leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
            Excellence That Speaks for Itself
          </h2>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-10 max-w-md">
            Since 2018, thousands of homeowners, interior designers, and hospitality professionals have trusted MODO to deliver mattresses that perform night after night. Our growth is built entirely on word of mouth, repeat orders, and a commitment that never wavers.
          </p>
          <div className="grid grid-cols-2 gap-8">
            {[
              { value: '4.9★', label: 'Average customer rating' },
              { value: '98%', label: 'On-time delivery rate' },
              { value: '3 days', label: 'Average delivery window' },
              { value: '0 returns', label: 'Structural warranty claims' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-serif text-[#111111] mb-1">{item.value}</p>
                <p className="text-sm text-[#555555] font-sans font-light tracking-wide">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden bg-[#F3F3F3]" style={{ aspectRatio: '4/3' }}>
          <img
            src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1400&auto=format&fit=crop"
            alt="A MODO bedroom"
            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
);

/* ── Sustainability ── */
const SustainabilitySection = () => (
  <section className="bg-[#F3F3F3] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">Our Commitment</p>
        <h2 className="font-serif text-[#111111] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Sustainable, Responsible Manufacturing
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="w-12 h-12 bg-[#626262] rounded-full flex items-center justify-center mb-5">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c7.732 0 10.5 7.5 10.5 7.5S19.732 18 12 18 1.5 10.5 1.5 10.5 4.268 3 12 3z" />
            </svg>
          </div>
          <h3 className="text-sm font-serif text-[#111111] mb-3">Ethical Sourcing</h3>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">
            All natural latex is sourced from certified sustainable plantations. We maintain direct relationships with our suppliers to ensure fair-trade practices.
          </p>
        </div>

        <div>
          <div className="w-12 h-12 bg-[#626262] rounded-full flex items-center justify-center mb-5">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-sm font-serif text-[#111111] mb-3">Low-Impact Production</h3>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">
            Our manufacturing process minimizes waste and reduces water usage. We use solar power for 40% of our facility's energy needs.
          </p>
        </div>

        <div>
          <div className="w-12 h-12 bg-[#626262] rounded-full flex items-center justify-center mb-5">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <h3 className="text-sm font-serif text-[#111111] mb-3">Circular Economy</h3>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">
            Our packaging is 100% recyclable. We've established a mattress take-back program to ensure end-of-life materials are responsibly managed.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ── Join Us ── */
const JoinSection = () => (
  <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto text-center max-w-2xl mx-auto">
      <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">Interested?</p>
      <h2 className="font-serif text-[#111111] leading-tight mb-6" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
        Join the MODO Community
      </h2>
      <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-8">
        Follow our journey on social media for new collections, design insights, and sleep tips from our team. We're always here to help you sleep better.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {['Instagram', 'Facebook', 'LinkedIn'].map((social) => (
          <button
            key={social}
            className="border border-[#111111] text-[#111111] text-sm tracking-[0.1em] uppercase font-sans px-6 py-3 hover:bg-[#111111] hover:text-white transition-colors"
          >
            {social}
          </button>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page assembly ── */
const AboutUs = () => (
  <div>
    <AboutHero />
    <BrandStory />
    <StatsBar />
    <ManufacturingProcess />
    <QualityStandards />
    <TrustSection />
    <SustainabilitySection />
    <JoinSection />
  </div>
);

export default AboutUs;

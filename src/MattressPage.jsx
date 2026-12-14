import React, { useState, useEffect } from 'react';
import { getProducts, getImageUrl } from './api';

// Static fallback mattress list (used if API fails or while loading)
const firmnessList = ['All', 'Soft', 'Medium', 'Medium-Firm', 'Firm'];

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
const MattressHero = () => (
  <div className="relative w-full overflow-hidden" style={{ height: '42vh', minHeight: '240px' }}>
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: 'url("/linen.jpg")' }}
    />
    <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.50)' }} />
    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
      <p className="text-sm tracking-[0.1em] uppercase text-white/60 mb-4 font-sans font-medium">
        Sleep Better, Every Night
      </p>
      <h1 className="font-serif text-white leading-tight mb-5" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.6rem)' }}>
        Our Mattress Collection
      </h1>
      <p className="text-sm text-white/70 font-sans font-light max-w-md leading-relaxed">
        Handcrafted from natural materials. Engineered for restorative sleep.
      </p>
    </div>
  </div>
);

/* ─────────────────────────────────────────
   STAR ICON
───────────────────────────────────────── */
const Star = () => (
  <svg className="w-3 h-3" viewBox="0 0 20 20" fill="#626262">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

/* ─────────────────────────────────────────
   PRODUCT CARD
───────────────────────────────────────── */
const MattressCard = ({ item, onViewProduct }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex flex-col bg-white border border-[#DADADA]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-[#F3F3F3]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-auto object-contain transition-transform duration-700 ease-out"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
          loading="lazy"
        />
        {/* Tag */}
        {item.tag && (
          <span className="absolute top-3.5 left-3.5 bg-[#111111] text-white text-sm tracking-[0.1em] uppercase font-sans px-2.5 py-1">
            {item.tag}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="px-5 pt-4 pb-3 border-b border-[#DADADA]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-serif text-[#111111] leading-snug">{item.name}</h3>
            <p className="text-sm text-[#555555] font-sans font-light mt-0.5">{item.subtitle}</p>
          </div>
        </div>

        {/* Meta row */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-[#555555] font-sans font-light border border-[#D6D6D6] px-2 py-0.5">
              {item.firmness}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Star />
            <span className="text-sm text-[#111111] font-sans font-medium">{item.rating}</span>
            <span className="text-sm text-[#555555] font-sans font-light">({item.reviews})</span>
          </div>
        </div>

        {/* Features */}
        <ul className="mt-3 space-y-1">
          {item.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-[#555555] font-sans font-light">
              <span className="w-1 h-1 rounded-full bg-[#626262] shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <p className="text-sm text-[#555555] font-sans font-light mt-3">{item.sizes}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-5 py-3.5">
        <button onClick={() => onViewProduct?.(item)} className="text-sm tracking-[0.1em] uppercase text-[#555555] hover:text-[#111111] transition-colors font-sans font-medium">
          Quick View
        </button>
        <button onClick={() => onViewProduct && onViewProduct(item)} className="flex items-center gap-1.5 text-sm tracking-[0.1em] uppercase text-[#111111] hover:text-[#626262] transition-colors font-sans font-medium">
          View Details <span className="text-sm leading-none">→</span>
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────
   GRID + FILTER
───────────────────────────────────────── */
const MattressGrid = ({ onViewProduct }) => {
  const [activeFirmness, setActiveFirmness] = useState('All');
  const [sort, setSort] = useState('popular');
  const [loadStatus, setLoadStatus] = useState('loading');
  const [mattresses, setMattresses] = useState([]);

  useEffect(() => {
    getProducts()
      .then(res => {
        const products = res.data?.products || [];
        const apiMattresses = products
          .filter(p => p.category === 'mattress')
          .map(p => ({
            id: p.id,
            name: p.name,
            subtitle: p.description?.slice(0, 70) || 'Luxury sleep solution',
            tag: p.featured ? 'Featured' : null,
            image: getImageUrl(p.imageUrl) || '/Untitled-Design-10-.png',
            firmness: p.firmness || 'Medium',
            sizes: Array.isArray(p.sizes) ? p.sizes : ['Single', 'Double', 'Queen', 'King'],
            rating: p.rating || 4.8,
            reviews: p.reviewCount || 0,
            features: Array.isArray(p.features) ? p.features : [
              p.materials || 'Premium materials',
              p.dimensions ? `Size: ${p.dimensions}` : 'Multiple sizes',
              'Handcrafted quality',
            ],
            layers: p.layers || [],
            layerLabel: p.layerLabel || `${p.name} Construction`,
            price: p.price,
            description: p.description,
          }));
        setMattresses(apiMattresses);
        setLoadStatus('ready');
      })
      .catch(() => setLoadStatus('error'));
  }, []);

  const filtered = mattresses.filter(
    (m) => activeFirmness === 'All' || m.firmness === activeFirmness
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating;
    return b.reviews - a.reviews; // popular
  });

  return (
    <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-16">
      <div className="max-w-screen-xl mx-auto">

        {/* Filter + Sort bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          {/* Firmness pills */}
          <div className="flex flex-wrap gap-2">
            {firmnessList.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFirmness(f)}
                className="text-sm tracking-[0.1em] uppercase font-sans font-medium px-4 py-2 border transition-colors"
                style={{
                  borderColor: activeFirmness === f ? '#111111' : '#D6D6D6',
                  backgroundColor: activeFirmness === f ? '#111111' : 'transparent',
                  color: activeFirmness === f ? '#fff' : '#555555',
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm text-[#555555] font-sans font-light tracking-wide">Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm font-sans text-[#111111] bg-transparent border border-[#D6D6D6] px-3 py-2 outline-none cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>

        {/* Count */}
        <p className="text-sm text-[#555555] font-sans font-light mb-6">
          {loadStatus === 'loading' ? 'Loading mattresses…' : loadStatus === 'error' ? 'Mattresses are temporarily unavailable.' : sorted.length + (sorted.length === 1 ? ' mattress found' : ' mattresses found')}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sorted.map((m) => <MattressCard key={m.id} item={m} onViewProduct={onViewProduct} />)}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   WHY OUR MATTRESSES
───────────────────────────────────────── */
const whyItems = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#626262" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.5 3-4.5 4.5-7.5 4.5C4.5 12 6 18 12 21c6-3 7.5-9 7.5-13.5C16.5 7.5 13.5 6 12 3z" />
      </svg>
    ),
    title: 'All-Natural Materials',
    body: 'From certified latex tapped in Sri Lanka to hand-combed Herdwick wool — every layer is traceable and toxin-free.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#626262" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '100-Night Trial',
    body: "Sleep on it for 100 nights. If it's ARCH. DIGEST (text logo) perfect, we collect it free of charge and issue a full refund.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#626262" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: '15-Year Warranty',
    body: 'Our structural warranty covers every spring, seam, and support layer against manufacturing defects.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#626262" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    title: 'White-Glove Delivery',
    body: 'In-room placement, old mattress removal, and full setup — all included at no extra charge.',
  },
];

const WhyOurMattresses = () => (
  <section className="bg-[#F3F3F3] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">The MODO Promise</p>
        <h2 className="font-serif text-[#111111] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Why Our Mattresses Are Different
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {whyItems.map((item) => (
          <div key={item.title}>
            <div className="mb-4">{item.icon}</div>
            <h3 className="text-sm font-serif text-[#111111] mb-2">{item.title}</h3>
            <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────
   FIRMNESS GUIDE
───────────────────────────────────────── */
const firmnessGuide = [
  { level: 'Soft', range: '1–3', best: 'Side sleepers & lighter builds', icon: '◎' },
  { level: 'Medium', range: '4–6', best: 'All positions & most body types', icon: '◎' },
  { level: 'Medium-Firm', range: '6–8', best: 'Back sleepers & couples', icon: '◎' },
  { level: 'Firm', range: '8–10', best: 'Front sleepers & orthopaedic needs', icon: '◎' },
];

const FirmnessGuide = () => (
  <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="max-w-2xl">
          <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">Choosing Your Sleep</p>
          <h2 className="font-serif text-[#111111] leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
            Firmness Guide
          </h2>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-10 max-w-md">
            The right firmness is personal. Use this guide as a starting point — our sleep consultants are always available to help you find your perfect match.
          </p>
          <div className="space-y-5">
            {firmnessGuide.map((g) => (
              <div key={g.level} className="flex items-start gap-5 pb-5 border-b border-[#D6D6D6] last:border-0">
                <div className="shrink-0 w-14 text-center">
                  <p className="text-sm font-serif text-[#111111] font-medium">{g.level}</p>
                  <p className="text-sm text-[#626262] font-sans font-light">{g.range} / 10</p>
                </div>
                <p className="text-sm text-[#555555] font-sans font-light leading-relaxed pt-0.5">{g.best}</p>
              </div>
            ))}
          </div>
        </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────
   MATERIALS SOURCING
───────────────────────────────────────── */
const MaterialsSection = () => (
  <section className="bg-[#F3F3F3] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">Sourced Responsibly</p>
        <h2 className="font-serif text-[#111111] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Premium Materials from Around the World
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-base font-serif text-[#111111] mb-4">Natural Latex</h3>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-4">
            Sustainably harvested from Hevea brasiliensis plantations in Sri Lanka and Malaysia. We use only Dunlop and Talalay processed latex — both free from synthetic binders and VOC off-gassing.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Naturally breathable & temperature-regulating
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Dust-mite resistant & hypoallergenic
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              15–20 year lifespan with minimal off-gassing
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-base font-serif text-[#111111] mb-4">Wool & Cotton</h3>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-4">
            Our toppers and covers feature 100% certified organic wool from Scottish and New Zealand flocks, woven with GOTS-certified organic cotton for a breathable, temperature-balancing surface.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Naturally fire-resistant without chemical treatments
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Moisture-wicking & climate-adapting
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Biodegradable & fully recyclable
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-base font-serif text-[#111111] mb-4">Pocket Springs</h3>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-4">
            Our hybrid models feature individually-wrapped pocket coil systems — each coil moves independently to provide targeted support and minimize motion transfer between sleep partners.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Engineered for spinal alignment
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Reduces partner disturbance by up to 70%
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              High-grade steel core for 15+ year durability
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-base font-serif text-[#111111] mb-4">Support Foams</h3>
          <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-4">
            Our support layers use high-density polyurethane and proprietary rebound foams — engineered to maintain shape over decades while providing responsive, bounce-back support.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              CFC-free & eco-conscious manufacturing
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Minimal off-gassing after first week
            </li>
            <li className="flex items-center gap-2 text-sm text-[#555555] font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#626262]" />
              Tested for durability through 100,000 sleep cycles
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────
   CARE & MAINTENANCE
───────────────────────────────────────── */
const CareSection = () => (
  <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="max-w-3xl">
        <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-4 font-sans font-medium">Extend Your Mattress Life</p>
        <h2 className="font-serif text-[#111111] leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Proper Care & Maintenance
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-sm font-serif text-[#111111] mb-4">Regular Care</h3>
            <ul className="space-y-3">
              <li className="text-sm text-[#555555] font-sans font-light">
                <strong className="text-[#111111]">Rotate quarterly:</strong> Turn your mattress 180° every 3 months to ensure even wear.
              </li>
              <li className="text-sm text-[#555555] font-sans font-light">
                <strong className="text-[#111111]">Air it out:</strong> Remove bedding and let your mattress breathe in natural sunlight once monthly.
              </li>
              <li className="text-sm text-[#555555] font-sans font-light">
                <strong className="text-[#111111]">Spot clean:</strong> Use a damp cloth with mild soap to treat stains immediately.
              </li>
              <li className="text-sm text-[#555555] font-sans font-light">
                <strong className="text-[#111111]">Use a protector:</strong> A washable, breathable mattress protector adds years to your mattress life.
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-serif text-[#111111] mb-4">What to Avoid</h3>
            <ul className="space-y-3">
              <li className="text-sm text-[#555555] font-sans font-light">
                ✕ Never use harsh chemicals, bleach, or enzymatic cleaners on your mattress.
              </li>
              <li className="text-sm text-[#555555] font-sans font-light">
                ✕ Avoid jumping or putting excessive weight in one spot.
              </li>
              <li className="text-sm text-[#555555] font-sans font-light">
                ✕ Keep liquids away — moisture can damage internal layers and voids warranty coverage.
              </li>
              <li className="text-sm text-[#555555] font-sans font-light">
                ✕ Do not fold, bend, or compress your mattress when stored.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────
   FAQ SECTION
───────────────────────────────────────── */
const MattressFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const faqs = [
    {
      q: 'How long do your mattresses typically last?',
      a: 'With proper care, our mattresses last 15–20 years. We back this with a comprehensive 15-year structural warranty covering the springs, foam, and stitching.',
    },
    {
      q: 'Can I try before I buy?',
      a: 'Yes — we offer a 100-night trial. If you\'re not completely satisfied, we\'ll collect the mattress at no charge and issue a full refund.',
    },
    {
      q: 'Do you offer custom firmness levels?',
      a: 'Absolutely. For our premium collections, we can adjust firmness within a range to perfectly suit your sleep preference. Contact our sleep consultants for details.',
    },
    {
      q: 'What\'s included in delivery?',
      a: 'White-glove delivery includes in-room placement, old mattress removal (if requested), full assembly, and removal of all packaging materials.',
    },
    {
      q: 'Are your mattresses suitable for adjustable beds?',
      a: 'Most of our latex and memory foam models work beautifully with adjustable bases. Some of our spring-core models are not recommended. Check the product page for compatibility.',
    },
  ];

  return (
    <section className="bg-[#F3F3F3] px-6 md:px-10 lg:px-16 py-24">
      <div className="max-w-screen-xl mx-auto max-w-2xl">
        <h2 className="font-serif text-[#111111] leading-tight mb-12" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Frequently Asked
        </h2>
        <div className="space-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#D6D6D6]">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left gap-6"
              >
                <span className="text-sm font-serif text-[#111111]">{faq.q}</span>
                <span
                  className="text-[#555555] text-lg shrink-0 transition-transform duration-200"
                  style={{ transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0)' }}
                >
                  +
                </span>
              </button>
              {openIndex === i && (
                <p className="text-sm text-[#555555] font-sans font-light leading-relaxed pb-5">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   PAGE ASSEMBLY
───────────────────────────────────────── */
const MattressPage = ({ onViewProduct }) => (
  <div>
    <MattressHero />
    <MattressGrid onViewProduct={onViewProduct} />
    <WhyOurMattresses />
    <FirmnessGuide />
    <MaterialsSection />
    <CareSection />
    <MattressFAQ />
  </div>
);

export default MattressPage;

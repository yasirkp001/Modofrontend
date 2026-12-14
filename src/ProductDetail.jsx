import { getImageUrl, getReviewsByProduct } from './api';
import React, { useState } from 'react';

const Star = ({ filled = true }) => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill={filled ? '#626262' : '#D6D6D6'}>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const ProductDetail = ({ product, onBack, onNavigate }) => {
  const [openFaq,          setOpenFaq]          = useState(null);


  const [reviews, setReviews] = useState(null);
  const [reviewError, setReviewError] = useState(false);
  React.useEffect(() => {
    let active = true;
    setReviews(null);
    setReviewError(false);
    getReviewsByProduct(product.id).then(({ data }) => {
      if (active) setReviews(data.reviews);
    }).catch(() => {
      if (active) setReviewError(true);
    });
    return () => { active = false; };
  }, [product.id]);
  const rating = reviews?.length
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : null;

  // Build gallery
  const gallery = product.gallery?.length ? product.gallery : [product.image || product.imageUrl || '/Untitled-Design-1-.png'];

  const faqs = [
    { q: 'What is included in the price?',    a: 'The bed frame, headboard, and slat base are included. Mattress is sold separately.' },
    { q: 'Can I customise the dimensions?',   a: 'Yes. All pieces are made to order. Contact us for bespoke sizing.' },
    { q: 'How long does delivery take?',      a: 'Standard delivery is 3–5 business days with white-glove in-room assembly.' },
    { q: 'What is the warranty period?',      a: 'All frames carry a 15-year structural warranty against manufacturing defects.' },
  ];

  return (
    <div className="bg-[#FFFFFF] min-h-screen">

      {/* Breadcrumb */}
      <nav className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 pt-8 pb-4" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm font-sans text-[#555555]">
          <li>
            <button 
              onClick={() => onBack()} 
              className="hover:text-[#111111] transition-colors focus:outline-offset-4"
              aria-label={`Return to ${product._from === 'home' ? 'Home' : product._from === 'mattresses' ? 'Mattresses' : 'Collections'}`}
            >
              {product._from === 'home' ? 'Home' : product._from === 'mattresses' ? 'Mattresses' : 'Collections'}
            </button>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-[#111111]" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      {/* Main detail layout */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* ── LEFT: Gallery ── */}
          <div className="flex flex-col gap-4">
            {/* Main image */}
            <div className="overflow-hidden bg-[#F3F3F3] w-full">
              <img
                src={getImageUrl(gallery[0])}
                alt={product.name}
                className="w-full h-auto object-contain transition-opacity duration-300"
                loading="eager"
              />
            </div>

          </div>

          {/* ── RIGHT: Purchase panel ── */}
          <div className="flex flex-col">

            {/* Tag */}
            {product.tag && (
              <span className="self-start bg-[#111111] text-white text-sm tracking-[0.1em] uppercase font-sans px-2.5 py-1 mb-4">
                {product.tag}
              </span>
            )}

            {/* Name */}
            <h1 className="font-serif text-[#111111] leading-tight mb-1" style={{ fontSize: 'clamp(1.62rem, 2.7vw, 2.34rem)' }}>
              {product.name}
            </h1>
            <p className="text-sm text-[#555555] font-sans font-light mb-4">{product.subtitle || product.material}</p>

            {/* Rating */}
            {rating && <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5" role="img" aria-label={`Rating: ${rating} out of 5 stars based on ${reviews.length} reviews`}>
                {[1,2,3,4,5].map(i => <Star key={i} filled={i <= Math.round(rating)} />)}
              </div>
              <span className="text-sm text-[#111111] font-sans font-medium">{rating}</span>
              <span className="text-sm text-[#555555] font-sans font-light">({reviews.length} reviews)</span>
            </div>}

            <button onClick={() => onNavigate('contact')} className="self-start bg-[#111111] px-8 py-3 text-white">
              Get a Rate
            </button>
          </div>
        </div>

        {/* ── BELOW FOLD ── */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Product details */}
          <div className="lg:col-span-2 space-y-14">

            {/* Description */}
            <div>
              <h2 className="font-serif text-[#111111] text-2xl mb-5">About This Piece</h2>
              <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">
                {product.description || product.subtitle || product.name}
              </p>
            </div>

            {/* Features list */}
            {Array.isArray(product.features) && product.features.length > 0 && (
              <div>
                <h2 className="font-serif text-[#111111] text-2xl mb-5">Key Features</h2>
                <ul className="space-y-3">
                  {product.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#555555] font-sans font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#626262] mt-1.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Layer Construction — shown for mattress products */}
            {Array.isArray(product.layers) && product.layers.length > 0 && (
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-[#555555] font-sans font-medium mb-6">Layer Construction</p>
                <div className="flex flex-col sm:flex-row items-start gap-8">

                  {/* SVG diagram */}
                  <div className="shrink-0">
                    <svg width="160" height="140" viewBox="0 0 160 140">
                      {/* Border */}
                      <rect x="4" y="4" width="152" height="132" rx="12" ry="12"
                        fill="none" stroke="#BDBDBD" strokeWidth="2" />
                      {/* Layer bands */}
                      {product.layers.map((layer, i) => {
                        const h = Math.floor(128 / product.layers.length);
                        const y = 8 + i * h;
                        return (
                          <rect key={i} x="8" y={y} width="144" height={h - 2}
                            fill={layer.color} opacity="0.85"
                            rx={i === 0 ? 10 : i === product.layers.length - 1 ? 10 : 0}
                          />
                        );
                      })}
                    </svg>
                  </div>

                  {/* Layer list */}
                  <div className="flex flex-col gap-3 flex-1">
                    {product.layers.map((layer, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: layer.color }} />
                        <span className="text-sm text-[#555555] font-sans font-light">{i + 1}</span>
                        <span className="text-sm text-[#111111] font-sans font-light">{layer.name}</span>
                      </div>
                    ))}
                    {product.layerLabel && (
                      <p className="text-sm tracking-[0.1em] uppercase text-[#626262] font-sans font-medium mt-2 text-right">
                        {product.layerLabel}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Customer reviews */}
            <div>
              <div className="flex items-end justify-between mb-6">
                <h2 className="font-serif text-[#111111] text-2xl">Customer Reviews</h2>

              </div>
              <div className="space-y-5">
                {!reviews && <p role="status">{reviewError ? 'Reviews are temporarily unavailable.' : 'Loading reviews…'}</p>}
                {reviews?.length === 0 && <p>No reviews yet.</p>}
                {reviews?.map(r => (
                  <div key={r.id} className="bg-white border border-[#DADADA] px-6 py-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm font-serif text-[#111111]">{r.customerName}</p>
                        <p className="text-sm text-[#555555] font-sans font-light">{new Date(r.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(j => <Star key={j} filled={j <= r.rating} />)}</div>
                    </div>
                    <p className="text-sm text-[#555555] font-sans font-light leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-serif text-[#111111] text-2xl mb-6">Frequently Asked</h2>
              <div className="space-y-0">
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b border-[#DADADA]">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between py-4 text-left gap-6 focus:outline-offset-4"
                      aria-expanded={openFaq === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="text-sm font-serif text-[#111111]">{faq.q}</span>
                      <span
                        className="text-[#555555] text-lg shrink-0 transition-transform duration-200"
                        style={{ transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)' }}
                        aria-hidden="true"
                      >+</span>
                    </button>
                    {openFaq === i && (
                      <div id={`faq-answer-${i}`} className="pb-4">
                        <p className="text-sm text-[#555555] font-sans font-light leading-relaxed max-w-xl">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky aside — care instructions */}
          <div>
            <div className="sticky top-24 bg-white border border-[#DADADA] px-6 py-7 space-y-6">
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-[#626262] font-sans font-medium mb-3">Care Instructions</p>
                <ul className="space-y-2">
                  {[
                    'Vacuum fabric regularly with a soft brush attachment',
                    'Spot clean only — do not use harsh chemicals',
                    'Keep away from direct sunlight to preserve colour',
                    'Tighten frame bolts every 12 months',
                    'Use felt pads under legs to protect flooring',
                  ].map(c => (
                    <li key={c} className="flex items-start gap-2 text-sm text-[#555555] font-sans font-light leading-snug">
                      <span className="w-1 h-1 rounded-full bg-[#626262] mt-1.5 shrink-0" />{c}
                    </li>
                  ))}
                </ul>
              </div>
              <hr className="border-[#DADADA]" />
              <div>
                <p className="text-sm tracking-[0.2em] uppercase text-[#626262] font-sans font-medium mb-3">Need Help?</p>
                <p className="text-sm text-[#555555] font-sans font-light leading-relaxed mb-4">
                  Our sleep consultants are available Mon–Sat, 9am–7pm to help you choose the perfect configuration.
                </p>
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full border-2 border-[#111111] text-[#111111] text-sm tracking-[0.2em] uppercase font-sans font-medium py-3 hover:bg-[#111111] hover:text-white transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-[#111111]"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

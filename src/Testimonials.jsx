import React, { useState, useEffect } from 'react';
import { getReviews } from './api';

// Fallback static reviews shown while loading or if API fails
const fallbackReviews = [
  {
    id: 1,
    rating: 5,
    comment: 'The Belgian linen upholstery and solid oak frame transformed our master suite. Every seam feels architectural, and there is zero creaking.',
    customerName: 'Claire Vance',
    productName: 'The Valbonne Bed — King',
  },
  {
    id: 2,
    rating: 5,
    comment: 'As an interior architect, I specify Modo Mattress for clients who value joinery over flash. The white-glove assembly team was meticulous.',
    customerName: 'Henrik Lindqvist',
    productName: 'The Lyon Oak Bed — Queen',
  },
  {
    id: 3,
    rating: 5,
    comment: 'The Monaco hydraulic storage lifts effortlessly with one hand and looks indistinguishable from a bespoke designer platform bed.',
    customerName: 'Nadia Al-Mansoor',
    productName: 'The Monaco Bed — King',
  },
];

const Stars = ({ count }) => (
  <div className="flex gap-1 mb-5">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="w-[14px] h-[14px]" viewBox="0 0 20 20" fill="#626262">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Testimonials = () => {
  const [reviews, setReviews] = useState(fallbackReviews);

  useEffect(() => {
    getReviews()
      .then(res => {
        const data = res.data?.reviews || [];
        if (data.length >= 3) setReviews(data.slice(0, 3));
      })
      .catch(() => {
        // silently keep fallback data
      });
  }, []);

  return (
    <section className="bg-[#F3F3F3] px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 md:py-24" aria-labelledby="testimonials-heading">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-3 sm:mb-4 font-sans font-medium">Client Stories</p>
          <h2 id="testimonials-heading" className="font-serif text-[#111111] leading-[1.15]" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.88rem)' }}>
            Trusted by Architects &<br />Homeowners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {reviews.map((r) => (
            <div key={r.id} className="bg-white border border-[#DADADA] px-5 sm:px-7 py-6 sm:py-7 flex flex-col justify-between">
              <div>
                <Stars count={r.rating} />
                <p className="text-sm text-[#111111] font-sans font-light leading-relaxed">
                  "{r.comment || r.quote}"
                </p>
              </div>
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-[#DADADA] flex items-end justify-between">
                <div>
                  <p className="text-sm font-serif text-[#111111] leading-snug">{r.customerName || r.name}</p>
                  <p className="text-sm text-[#555555] font-sans font-light mt-0.5">{r.productName || r.product}</p>
                </div>
                <p className="text-sm text-[#555555] font-sans font-light shrink-0">{r.rating}.0 / 5</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import React, { useState, useEffect } from 'react';
import { getImageUrl, getProducts } from './api';

const StarIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="#626262">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const ProductCard = ({ product, onViewProduct }) => {
  const [hovered, setHovered] = useState(false);
  // Use imageUrl (from API) or image (static fallback)
  const imgSrc = product.imageUrl || product.image || '/Untitled-Design-7-.png';

  return (
    <div
      className="flex flex-col bg-white border border-[#DADADA]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden bg-[#F3F3F3]">
        <img
          src={getImageUrl(imgSrc)}
          alt={product.name}
          className="w-full h-auto object-contain transition-transform duration-700 ease-out"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
          loading="lazy"
        />
        {product.tag && (
          <span className="absolute top-3.5 left-3.5 bg-[#111111] text-white text-sm tracking-[0.1em] uppercase font-sans px-2.5 py-1">
            {product.tag}
          </span>
        )}
      </div>
      <div className="px-5 pt-4 pb-3 border-b border-[#DADADA]">
        <h3 className="text-sm font-serif text-[#111111] leading-snug">{product.name}</h3>
        <p className="text-sm text-[#555555] font-sans font-light mt-0.5 line-clamp-2">
          {product.description || product.subtitle}
        </p>
        <div className="flex items-center justify-between mt-3">
          {product.rating != null && <div className="flex items-center gap-1 ml-auto">
            <StarIcon />
            <span className="text-sm text-[#111111] font-sans font-medium">{product.rating}</span>
          </div>}
        </div>
      </div>
      <div className="flex items-center justify-between px-5 py-3.5">
        <button
          onClick={() => onViewProduct && onViewProduct(product)}
          className="flex items-center gap-1.5 text-sm tracking-[0.1em] uppercase text-[#111111] hover:text-[#626262] transition-colors font-sans font-medium"
        >
          View Details <span className="text-sm">→</span>
        </button>
      </div>
    </div>
  );
};

const BestsellingBeds = ({ onViewProduct, onNavigate }) => {
  // Start with empty array, load from API
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts()
      .then(res => {
        const all = res.data?.products || [];
        // Prefer bed-frame category, then featured, then first 3
        const beds = all.filter(p => p.category === 'bed-frame');
        const featured = all.filter(p => p.featured);
        const picked = beds.length >= 3 ? beds.slice(0, 3)
                     : featured.length >= 3 ? featured.slice(0, 3)
                     : all.slice(0, 3);
        setProducts(picked);
      })
      .catch(() => {
        setProducts([]); // Empty on error
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="bg-[#F3F3F3] px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 md:py-24">
        <div className="max-w-screen-xl mx-auto text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mb-4"></div>
            <div className="h-12 bg-gray-300 rounded w-64 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null; // Don't show section if no products
  }

  return (
    <section className="bg-[#F3F3F3] px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 md:py-24" aria-labelledby="bestselling-beds-heading">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-3 font-sans font-medium">Signature Pieces</p>
            <h2 id="bestselling-beds-heading" className="font-serif text-[#111111] leading-[1.15]" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.88rem)' }}>
              Bestselling Beds
            </h2>
          </div>
          <button
            onClick={() => onNavigate('collections')}
            className="hidden sm:flex items-center gap-1.5 text-sm tracking-[0.1em] uppercase text-[#111111] hover:text-[#626262] transition-colors font-sans font-medium focus:outline-offset-4 py-2"
          >
            View All <span className="text-sm">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {products.map(p => (
            <ProductCard key={p.id} product={p} onViewProduct={onViewProduct} />
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex justify-center sm:hidden">
          <button
            onClick={() => onNavigate('collections')}
            className="flex items-center gap-1.5 text-sm tracking-[0.1em] uppercase text-[#111111] hover:text-[#626262] transition-colors font-sans font-medium py-3 px-6 border border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            View All Beds <span className="text-sm">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestsellingBeds;

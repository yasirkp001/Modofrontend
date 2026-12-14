import React, { useState, useEffect } from 'react';
import { getProducts, getImageUrl } from './api';

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
const CollectionHero = ({ category }) => (
  <div className="relative w-full overflow-hidden" style={{ height: '42vh', minHeight: '240px' }}>
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: 'url("/suite.jpg")' }}
    />
    <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.48)' }} />
    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
      <p className="text-sm tracking-[0.1em] uppercase text-white/60 mb-4 font-sans font-medium">
        Handcrafted in Our Atelier
      </p>
      <h1 className="font-serif text-white leading-tight" style={{ fontSize: 'clamp(1.9rem, 4vw, 3.3rem)' }}>
        {{ mattress: 'Mattresses', 'bed-frame': 'Beds', furniture: 'Bedroom Furniture', bedding: 'Bedding' }[category] || 'All Collections'}
      </h1>
    </div>
  </div>
);

/* ─────────────────────────────────────────
   STAR
───────────────────────────────────────── */
const Star = () => (
  <svg className="w-3 h-3" viewBox="0 0 20 20" fill="#626262">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

/* ─────────────────────────────────────────
   PRODUCT CARD
───────────────────────────────────────── */
const ProductCard = ({ item, onViewProduct }) => {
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
        {item.tag && (
          <span className="absolute top-3.5 left-3.5 bg-[#111111] text-white text-sm tracking-[0.1em] uppercase font-sans px-2.5 py-1">
            {item.tag}
          </span>
        )}
        {item.storage && (
          <span className="absolute bottom-3.5 left-3.5 bg-[#626262]/90 text-white text-sm tracking-[0.1em] uppercase font-sans px-2 py-0.5">
            Storage
          </span>
        )}
      </div>

      {/* Info */}
      <div className="px-5 pt-4 pb-3 border-b border-[#DADADA]">
        <div>
          <h3 className="text-sm font-serif text-[#111111] leading-snug">{item.name}</h3>
          <p className="text-sm text-[#555555] font-sans font-light mt-0.5">{item.subtitle}</p>
        </div>

        <div className="flex items-center justify-between mt-3">
          <p className="text-sm text-[#555555] font-sans font-light">
            {item.sizes.join(', ')}
          </p>
          {item.rating != null && <div className="flex items-center gap-1">
            <Star />
            <span className="text-sm text-[#111111] font-sans font-medium">{item.rating}</span>
            <span className="text-sm text-[#555555] font-sans font-light">({item.reviews})</span>
          </div>}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-5 py-3.5">
        <button onClick={() => onViewProduct && onViewProduct(item)} className="flex items-center gap-1.5 text-sm tracking-[0.1em] uppercase text-[#111111] hover:text-[#626262] transition-colors font-sans font-medium">
          View Details <span className="text-sm leading-none">→</span>
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────
   MAIN COLLECTION PAGE
───────────────────────────────────────── */
const CollectionsPage = ({ category, onViewProduct }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    setFailed(false);
    setLoading(true);
    getProducts()
      .then(res => {
        const products = res.data?.products || [];
        const apiProducts = products.filter(p => !category || p.category === category)
          .map(p => ({
            ...p,
            id: p.id,
            name: p.name,
            subtitle: p.description?.slice(0, 60) || 'Luxury piece',
            tag: p.featured ? 'Featured' : null,
            image: getImageUrl(p.imageUrl) || '/Untitled-Design-7-.png',
            category: { 'bed-frame': 'Beds', 'bedding': 'Bedding', 'mattress': 'Mattresses', 'furniture': 'Furniture' }[p.category] || 'Bedroom',
            material: p.material || (p.materials ? p.materials.split(',')[0].trim() : 'Natural'),
            color: p.color || 'Natural',
            storage: p.hasStorage || false,
            sizes: Array.isArray(p.sizes) ? p.sizes : ['Queen', 'King'],
            rating: p.rating,
            reviews: p.reviewCount || 0,
            fromPrice: p.price || 2890,
            layers: p.layers || [],
            layerLabel: p.layerLabel || `${p.name} Construction`,
            description: p.description,
            createdAt: p.createdAt || '',
          }));
        if (active) setAllProducts(apiProducts);
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [attempt, category]);



  return (
    <div>
      <CollectionHero category={category} />

      <section className="bg-[#FFFFFF] px-6 md:px-10 lg:px-16 py-14">
        <div className="max-w-screen-xl mx-auto">

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#111111]"></div>
            </div>
          ) : (
            <>
              {/* Product Grid */}
              {failed ? (
                <div role="alert" className="py-20 text-center">Couldn’t load the collection. <button className="underline" onClick={() => setAttempt(value => value + 1)}>Try again</button></div>
              ) : allProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <p className="font-serif text-[#111111] text-2xl mb-3">No products available</p>
                  <p className="text-sm text-[#555555] font-sans font-light">Please check back for new arrivals.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {allProducts.map((p) => <ProductCard key={p.id} item={p} onViewProduct={onViewProduct} />)}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default CollectionsPage;

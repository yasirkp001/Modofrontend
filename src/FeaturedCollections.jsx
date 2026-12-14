import React, { useState, useEffect } from 'react';
import { getImageUrl, getProducts, getCollections } from './api';

const CollectionCard = ({ item, count, onNavigate }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type="button"
      onClick={() => onNavigate('collections', item.category)}
      className="collection-tile group flex flex-col cursor-pointer text-left focus:outline-offset-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View ${item.title} collection`}
    >
      <div className="relative overflow-hidden bg-[#F3F3F3]">
        <img
          src={getImageUrl(item.image)}
          alt={item.title}
          className="w-full h-auto object-contain transition-transform duration-700 ease-out"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
          loading="lazy"
        />
        {count > 0 && (
          <span className="absolute bottom-2 right-2 bg-[#111111]/80 text-white text-sm tracking-[0.1em] uppercase font-sans px-2 py-0.5">
            {count} {count === 1 ? 'item' : 'items'}
          </span>
        )}
      </div>
      <div className="pt-3 pb-1">
        <h3 className="text-sm font-serif text-[#111111] leading-snug group-hover:text-[#626262] transition-colors">{item.title}</h3>
        <p className="text-sm text-[#555555] font-sans font-light mt-0.5">{item.subtitle}</p>
      </div>
    </button>
  );
};

const FeaturedCollections = ({ onNavigate }) => {
  const [collections, setCollections] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch collections and product counts
    Promise.all([
      getCollections(),
      getProducts()
    ])
      .then(([collectionsRes, productsRes]) => {
        // Get collections sorted by order
        const fetchedCollections = collectionsRes.data?.collections || [];
        const sorted = fetchedCollections.sort((a, b) => (a.order || 0) - (b.order || 0));
        setCollections(sorted);

        // Calculate category counts
        const all = productsRes.data?.products || [];
        const counts = {};
        all.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
        setCategoryCounts(counts);
      })
      .catch(() => {
        setCollections([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="bg-[#FFFFFF] px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 md:py-24">
        <div className="max-w-screen-xl mx-auto text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-64 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  if (collections.length === 0) {
    return null; // Don't show section if no collections
  }

  return (
    <section className="bg-[#FFFFFF] px-4 sm:px-6 md:px-10 lg:px-16 py-16 sm:py-20 md:py-24" aria-labelledby="featured-collections-heading">
      <div className="max-w-screen-xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <p className="text-sm tracking-[0.1em] uppercase text-[#626262] mb-3 sm:mb-4 font-sans font-medium">Explore by category</p>
          <h2 id="featured-collections-heading" className="font-serif text-[#111111] leading-[1.15]" style={{ fontSize: 'clamp(1.75rem, 5vw, 2.88rem)' }}>
            Featured Collections
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
          {collections.map(item => (
            <CollectionCard
              key={item.id}
              item={item}
              count={categoryCounts[item.category] || 0}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;

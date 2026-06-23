import React from 'react';
import { Search } from 'lucide-react';

const Explore = () => {
  const categories = ['#Photography', '#Architecture', '#Portraits', '#Abstract', '#Minimalism', '#Nature', '#StreetArt'];
  
  return (
    <div className="max-w-[1200px] mx-auto py-8 px-4">
      {/* Search Bar */}
      <div className="max-w-[600px] mx-auto mb-8 sticky top-[80px] z-10">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--flux-text-muted)] group-focus-within:text-[var(--flux-brand-primary)] transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search creators or tags..."
            className="w-full bg-[var(--flux-bg-surface-secondary)] border border-[var(--flux-border-primary)] rounded-full py-3 pl-12 pr-4 text-sm text-[var(--flux-text-primary)] focus:border-[var(--flux-brand-primary)] focus:ring-2 focus:ring-[var(--flux-brand-primary)]/20 outline-none transition-all"
          />
        </div>
      </div>

      {/* Category Scrollbar */}
      <div className="flex space-x-3 overflow-x-auto pb-6 scrollbar-hide mb-4">
        {categories.map((cat, i) => (
          <button 
            key={i} 
            className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border transition-all ${
              i === 0 
                ? 'bg-[var(--flux-brand-primary)] border-[var(--flux-brand-primary)] text-white shadow-[var(--flux-shadow-glow-brand)]' 
                : 'bg-[var(--flux-bg-surface)] border-[var(--flux-border-primary)] text-[var(--flux-text-secondary)] hover:border-[var(--flux-text-secondary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Trending Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i} 
            className={`aspect-square rounded-[var(--flux-radius-lg)] overflow-hidden bg-[var(--flux-bg-surface)] relative group cursor-pointer ${
              i === 2 ? 'row-span-2 col-span-2 md:row-span-1 md:col-span-1 lg:row-span-2 lg:col-span-2' : ''
            }`}
          >
            <img 
              src={`https://images.unsplash.com/photo-${1500000000000 + (i * 1000000)}?w=600&auto=format&fit=crop`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt="" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
               <span className="text-white text-xs font-bold">@creator_{i}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;

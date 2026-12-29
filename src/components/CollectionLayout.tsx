import { useState, useMemo } from 'react';
import specimenImg from '../assets/specimen.jpg';

interface Specimen {
  name: string;
  latinName: string;
  category: string;
  size: 'Small' | 'Medium' | 'Large';
}

const ALL_SPECIMENS: Specimen[] = [
  { name: 'Siamese Fighting Fish', latinName: 'Betta splendens',          category: 'Fish',       size: 'Small'  },
  { name: 'Fire-bellied Newt',     latinName: 'Cynops pyrrhogaster',       category: 'Amphibians', size: 'Small'  },
  { name: 'Leopard Gecko',         latinName: 'Eublepharis macularius',    category: 'Reptiles',   size: 'Medium' },
  { name: 'Freshwater Angelfish',  latinName: 'Pterophyllum scalare',      category: 'Fish',       size: 'Small'  },
  { name: 'Red-eyed Tree Frog',    latinName: 'Agalychnis callidryas',     category: 'Amphibians', size: 'Small'  },
  { name: 'Corn Snake',            latinName: 'Pantherophis guttatus',     category: 'Reptiles',   size: 'Medium' },
  { name: 'Pacific Tree Frog',     latinName: 'Pseudacris regilla',        category: 'Amphibians', size: 'Small'  },
  { name: 'Dwarf Seahorse',        latinName: 'Hippocampus zosterae',      category: 'Fish',       size: 'Small'  },
  { name: 'Veiled Chameleon',      latinName: 'Chamaeleo calyptratus',     category: 'Reptiles',   size: 'Large'  },
  { name: 'Pipistrelle Bat',       latinName: 'Pipistrellus pipistrellus', category: 'Mammals',    size: 'Small'  },
  { name: 'Axolotl',               latinName: 'Ambystoma mexicanum',       category: 'Amphibians', size: 'Medium' },
  { name: 'Neon Tetra',            latinName: 'Paracheirodon innesi',      category: 'Fish',       size: 'Small'  },
  { name: 'Barn Owl',              latinName: 'Tyto alba',                 category: 'Birds',      size: 'Large'  },
  { name: 'Ringtail Possum',       latinName: 'Pseudocheirus peregrinus',  category: 'Mammals',    size: 'Medium' },
  { name: 'Blue-tongued Skink',    latinName: 'Tiliqua scincoides',        category: 'Reptiles',   size: 'Medium' },
  { name: 'Common Toad',           latinName: 'Bufo bufo',                 category: 'Amphibians', size: 'Small'  },
];

const SIZES = ['Small', 'Medium', 'Large'] as const;
const SORT_OPTIONS = ['Featured', 'Name A–Z'];

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Fish: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 12c3.5-4.2 8-6.3 13-4.8 2.3.7 4.3 2.2 6 4.8-1.7 2.6-3.7 4.1-6 4.8-5 1.5-9.5-.6-13-4.8z"/>
      <path d="M15.5 8.2c1 1.2 1 6.4 0 7.6"/>
      <circle cx="6" cy="11" r=".6" fill="currentColor" stroke="none"/>
    </svg>
  ),
  Amphibians: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8.3" cy="8" r="1.5"/>
      <circle cx="15.7" cy="8" r="1.5"/>
      <path d="M4.5 12.5c0-2.3 3.2-3.7 7.5-3.7s7.5 1.4 7.5 3.7-2.7 6.8-7.5 6.8-7.5-4.5-7.5-6.8z"/>
    </svg>
  ),
  Reptiles: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5c1.6 0 2.6 1.6 2.6 3.4 0 1-.4 1.8-.4 1.8.7.4 1.6 1 1.6 2.3 0 3-1.8 8-3.8 8s-3.8-5-3.8-8c0-1.3.9-1.9 1.6-2.3 0 0-.4-.8-.4-1.8C9.4 6.6 10.4 5 12 5z"/>
      <path d="M8 9l-2.3-1M8 12.5l-2.5.3M16 9l2.3-1M16 12.5l2.5.3"/>
    </svg>
  ),
  Mammals: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="16" rx="4.2" ry="3.4"/>
      <circle cx="6.5" cy="9.5" r="1.6"/>
      <circle cx="12" cy="7" r="1.7"/>
      <circle cx="17.5" cy="9.5" r="1.6"/>
    </svg>
  ),
  Birds: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 15c3-5 6.5-7 9.5-7s6.5 2 9.5 7c-3-2-6.5-3-9.5-1-3-2-6.5-1-9.5 1z"/>
    </svg>
  ),
};

const CATEGORIES = Object.keys(CATEGORY_ICONS);

function CollectionCard({ specimen, index }: { specimen: Specimen; index: number }) {
  return (
    <article
      className="reveal-up flex flex-col gap-0"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="specimen-frame aspect-[4/5] bg-surface">
        <span className="specimen-index">{String(index + 1).padStart(2, '0')}</span>
        <img
          src={specimenImg.src}
          alt={specimen.name}
          className="specimen-img w-full h-full object-cover"
        />
        <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'var(--shadow-vignette-sm)' }} />
        <div className="specimen-label glass-panel absolute inset-x-0 bottom-0 px-4 py-3">
          <h3 className="font-display font-normal text-cream text-[1rem] leading-tight">
            {specimen.name}
          </h3>
          <p className="font-display italic text-cream/50 text-[11px] mt-0.5">
            {specimen.latinName}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function CollectionLayout() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('Featured');

  const isSearching = search.trim().length > 0;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let result = ALL_SPECIMENS.filter(s => {
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.latinName.toLowerCase().includes(q);
      // While searching, browse by category is suspended — results can span multiple categories.
      const matchCategory = isSearching || !selectedCategory || s.category === selectedCategory;
      const matchSize = !selectedSize || s.size === selectedSize;
      return matchSearch && matchCategory && matchSize;
    });

    if (sortBy === 'Name A–Z') result = [...result].sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [search, isSearching, selectedCategory, selectedSize, sortBy]);

  const gridKey = isSearching ? 'search' : selectedCategory ?? 'all';

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-10 pb-20">

      {/* Search — the primary way in */}
      <div className="field-line flex items-center gap-4 mb-10 md:mb-14 pb-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-cream/35">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          type="text"
          placeholder="Search the collection by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="bg-transparent outline-none text-[15px] text-cream placeholder:text-cream/25 w-full"
        />
      </div>

      {/* Category browse */}
      <div className="flex flex-wrap items-start justify-center gap-x-8 gap-y-6 md:gap-x-12 mb-10 md:mb-14">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(prev => (prev === cat ? null : cat))}
            className={`category-icon-btn flex flex-col items-center gap-2.5 ${!isSearching && selectedCategory === cat ? 'is-active' : ''}`}
          >
            <span className="category-icon-ring">{CATEGORY_ICONS[cat]}</span>
            <span className="text-[10px] tracking-[0.14em] uppercase">{cat}</span>
          </button>
        ))}
      </div>

      <div className="divider mb-8 md:mb-10" />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 mb-10">
        <p className="text-[12px] text-cream/40">
          {filtered.length} specimen{filtered.length === 1 ? '' : 's'}
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {/* Size */}
          <div className="flex items-center gap-2">
            {SIZES.map(size => (
              <button
                key={size}
                onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                className={`px-3 py-1.5 text-[11px] tracking-wide border transition-all duration-150 ${
                  selectedSize === size
                    ? 'border-accent-2 bg-accent-2/10 text-accent-2'
                    : 'border-cream/15 bg-transparent text-cream/45 hover:text-cream/70'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="field-line flex items-center gap-2 pb-1.5">
            <span className="text-[11px] text-cream/40">Sort by</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-transparent appearance-none outline-none text-[11px] text-cream/70 cursor-pointer"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt} value={opt} className="bg-surface text-cream">{opt}</option>
              ))}
            </select>
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cream/40">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Grid — keyed on the active browse mode so switching categories replays a light entrance transition */}
      {filtered.length > 0 ? (
        <div key={gridKey} className="specimen-grid grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-12 md:gap-y-16">
          {filtered.map((specimen, i) => (
            <CollectionCard key={specimen.name} specimen={specimen} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <p className="text-cream/25 text-[14px]">No specimens match your search.</p>
          <button
            onClick={() => { setSearch(''); setSelectedCategory(null); setSelectedSize(null); }}
            className="text-[11px] tracking-widest uppercase text-accent hover:text-accent-light transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}

    </div>
  );
}

import { useState, useMemo } from 'react';
import specimenImg from '../assets/specimen.jpg';

interface Specimen {
  name: string;
  latinName: string;
  price: number;
  priceDisplay: string;
  category: string;
  size: 'Small' | 'Medium' | 'Large';
}

const ALL_SPECIMENS: Specimen[] = [
  { name: 'Siamese Fighting Fish', latinName: 'Betta splendens',          price: 320,  priceDisplay: '$320',   category: 'Fish',       size: 'Small'  },
  { name: 'Fire-bellied Newt',     latinName: 'Cynops pyrrhogaster',       price: 425,  priceDisplay: '$425',   category: 'Amphibians', size: 'Small'  },
  { name: 'Leopard Gecko',         latinName: 'Eublepharis macularius',    price: 580,  priceDisplay: '$580',   category: 'Reptiles',   size: 'Medium' },
  { name: 'Freshwater Angelfish',  latinName: 'Pterophyllum scalare',      price: 380,  priceDisplay: '$380',   category: 'Fish',       size: 'Small'  },
  { name: 'Red-eyed Tree Frog',    latinName: 'Agalychnis callidryas',     price: 520,  priceDisplay: '$520',   category: 'Amphibians', size: 'Small'  },
  { name: 'Corn Snake',            latinName: 'Pantherophis guttatus',     price: 890,  priceDisplay: '$890',   category: 'Reptiles',   size: 'Medium' },
  { name: 'Pacific Tree Frog',     latinName: 'Pseudacris regilla',        price: 485,  priceDisplay: '$485',   category: 'Amphibians', size: 'Small'  },
  { name: 'Dwarf Seahorse',        latinName: 'Hippocampus zosterae',      price: 650,  priceDisplay: '$650',   category: 'Fish',       size: 'Small'  },
  { name: 'Veiled Chameleon',      latinName: 'Chamaeleo calyptratus',     price: 1250, priceDisplay: '$1,250', category: 'Reptiles',   size: 'Large'  },
  { name: 'Pipistrelle Bat',       latinName: 'Pipistrellus pipistrellus', price: 890,  priceDisplay: '$890',   category: 'Mammals',    size: 'Small'  },
  { name: 'Axolotl',               latinName: 'Ambystoma mexicanum',       price: 780,  priceDisplay: '$780',   category: 'Amphibians', size: 'Medium' },
  { name: 'Neon Tetra',            latinName: 'Paracheirodon innesi',       price: 195,  priceDisplay: '$195',   category: 'Fish',       size: 'Small'  },
  { name: 'Barn Owl',              latinName: 'Tyto alba',                 price: 1450, priceDisplay: '$1,450', category: 'Birds',      size: 'Large'  },
  { name: 'Ringtail Possum',       latinName: 'Pseudocheirus peregrinus',  price: 1100, priceDisplay: '$1,100', category: 'Mammals',    size: 'Medium' },
  { name: 'Blue-tongued Skink',    latinName: 'Tiliqua scincoides',        price: 720,  priceDisplay: '$720',   category: 'Reptiles',   size: 'Medium' },
  { name: 'Common Toad',           latinName: 'Bufo bufo',                 price: 340,  priceDisplay: '$340',   category: 'Amphibians', size: 'Small'  },
];

const CATEGORIES = ['Fish', 'Amphibians', 'Reptiles', 'Mammals', 'Birds'];
const SIZES = ['Small', 'Medium', 'Large'] as const;
const SORT_OPTIONS = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Name A–Z'];
const ITEMS_PER_PAGE = 6;

function CardSpecimenImage() {
  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface">
      <img src={specimenImg.src} alt="Diaphonized specimen" className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 40px rgba(12,10,9,0.45)' }} />
    </div>
  );
}

function CollectionCard({ specimen }: { specimen: Specimen }) {
  return (
    <article className="group flex flex-col gap-0 cursor-pointer">
      <div className="overflow-hidden">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <CardSpecimenImage />
        </div>
      </div>
      <div className="flex flex-col gap-1 pt-4 px-0.5">
        <h3 className="font-display font-normal text-cream text-[1.05rem] leading-tight">
          {specimen.name}
        </h3>
        <p className="font-display italic text-muted text-[11px]">
          {specimen.latinName}
        </p>
        <p className="text-accent font-light text-[13px] mt-0.5">
          {specimen.priceDisplay}
        </p>
      </div>
    </article>
  );
}

function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <button
        role="checkbox"
        aria-checked={checked}
        onClick={onChange}
        className={`w-4 h-4 flex-shrink-0 flex items-center justify-center rounded-[2px] transition-all duration-150 ${
          checked ? 'bg-accent border-0' : 'bg-transparent border border-white/20'
        }`}
      >
        {checked && (
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 5l2.5 2.5 5-5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <span className={`text-[12.5px] transition-colors duration-150 ${checked ? 'text-cream font-medium' : 'text-cream/50 group-hover:text-cream/75'}`}>
        {label}
      </span>
    </label>
  );
}

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-display font-normal text-cream text-[13px]">{title}</h3>
      {children}
    </div>
  );
}

export default function CollectionLayout() {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState('Featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleCategory = (cat: string) => {
    setCurrentPage(1);
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const allSelected = selectedCategories.length === 0;

  const filtered = useMemo(() => {
    let result = ALL_SPECIMENS.filter(s => {
      const q = search.toLowerCase();
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.latinName.toLowerCase().includes(q);
      const matchCategory = allSelected || selectedCategories.includes(s.category);
      const matchPrice = s.price >= minPrice && s.price <= maxPrice;
      const matchSize = !selectedSize || s.size === selectedSize;
      return matchSearch && matchCategory && matchPrice && matchSize;
    });

    if (sortBy === 'Price: Low to High') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'Price: High to Low') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'Name A–Z') result = [...result].sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [search, selectedCategories, minPrice, maxPrice, selectedSize, sortBy, allSelected]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const page = Math.min(currentPage, totalPages);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const goToPage = (p: number) => {
    setCurrentPage(Math.max(1, Math.min(p, totalPages)));
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeFilterCount =
    selectedCategories.length + (selectedSize ? 1 : 0) + (minPrice > 0 || maxPrice < 5000 ? 1 : 0);

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-10 pb-20">

      {/* Mobile filter toggle */}
      <div className="lg:hidden mb-6">
        <button
          onClick={() => setFiltersOpen(f => !f)}
          className={`btn-ghost ${filtersOpen ? 'text-cream' : ''}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
          </svg>
          Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className={`transition-transform duration-200 ${filtersOpen ? 'rotate-180' : ''}`}>
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-14">

        {/* ── Sidebar ─────────────────────────────── */}
        <aside className={`lg:flex flex-col gap-8 flex-shrink-0 w-full lg:w-[220px] ${filtersOpen ? 'flex' : 'hidden'} lg:flex`}>

          {/* Search */}
          <div className="panel flex items-center gap-3 px-4 py-2.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 text-cream/35">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search specimens..."
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
              className="bg-transparent outline-none text-[12px] text-cream placeholder:text-cream/25 w-full"
            />
          </div>

          {/* Category */}
          <SidebarSection title="Category">
            <div className="flex flex-col gap-3">
              <Checkbox checked={allSelected} onChange={() => { setSelectedCategories([]); setCurrentPage(1); }} label="All Specimens" />
              {CATEGORIES.map(cat => (
                <Checkbox key={cat} checked={selectedCategories.includes(cat)} onChange={() => toggleCategory(cat)} label={cat} />
              ))}
            </div>
          </SidebarSection>

          {/* Price Range */}
          <SidebarSection title="Price Range">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={`$${minPrice}`}
                onChange={e => { setMinPrice(parseInt(e.target.value.replace(/\D/g, '')) || 0); setCurrentPage(1); }}
                className="field text-center py-1.5"
              />
              <input
                type="text"
                value={maxPrice >= 5000 ? '$5000+' : `$${maxPrice}`}
                onChange={e => { const v = parseInt(e.target.value.replace(/\D/g, '')) || 0; setMaxPrice(v === 0 ? 5000 : v); setCurrentPage(1); }}
                className="field text-center py-1.5"
              />
            </div>
          </SidebarSection>

          {/* Size */}
          <SidebarSection title="Size">
            <div className="flex items-center gap-2">
              {SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(selectedSize === size ? null : size); setCurrentPage(1); }}
                  className={`px-3 py-1.5 text-[11px] tracking-wide border transition-all duration-150 ${
                    selectedSize === size
                      ? 'border-accent bg-accent/10 text-accent-light'
                      : 'border-white/15 bg-transparent text-cream/45 hover:text-cream/70'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </SidebarSection>

        </aside>

        {/* ── Main Content ─────────────────────────── */}
        <div className="flex-1 min-w-0">

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-[12px] text-cream/40">
              Showing {paginated.length} of {filtered.length} specimens
            </p>
            <div className="panel flex items-center gap-2 px-4 py-2">
              <span className="text-[11px] text-cream/40">Sort by:</span>
              <select
                value={sortBy}
                onChange={e => { setSortBy(e.target.value); setCurrentPage(1); }}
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

          {/* Grid */}
          {paginated.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-10 md:gap-y-12">
              {paginated.map((specimen, i) => (
                <CollectionCard key={`${specimen.name}-${i}`} specimen={specimen} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <p className="text-cream/25 text-[14px]">No specimens match your filters.</p>
              <button
                onClick={() => { setSearch(''); setSelectedCategories([]); setSelectedSize(null); setMinPrice(0); setMaxPrice(5000); setCurrentPage(1); }}
                className="text-[11px] tracking-widest uppercase text-accent hover:text-accent-light transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-16">
              <button
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
                className="w-9 h-9 flex items-center justify-center border border-white/10 text-cream/35 hover:text-cream disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous page"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button
                  key={n}
                  onClick={() => goToPage(n)}
                  className={`w-9 h-9 flex items-center justify-center text-[12px] border transition-all duration-150 ${
                    page === n
                      ? 'border-accent bg-accent text-cream'
                      : 'border-white/10 bg-transparent text-cream/40 hover:text-cream/70'
                  }`}
                >
                  {n}
                </button>
              ))}

              <button
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
                className="w-9 h-9 flex items-center justify-center border border-white/10 text-cream/35 hover:text-cream disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                aria-label="Next page"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

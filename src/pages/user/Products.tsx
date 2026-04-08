import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { ProductCard } from '../../components/ui/ProductCard';
import { products } from '../../lib/data';
import { Filter, Search, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui/Button';

const CATEGORIES = ['All', 'Almirahs', 'Beds', 'Office Storage', 'Modern Shelving'];

/**
 * modern furniture listing page with sidebar filters.
 */
const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const container = useRef<HTMLDivElement>(null);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useGSAP(() => {
    gsap.fromTo('.product-grid-item', {
      opacity: 0,
      y: 30,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }, { dependencies: [selectedCategory, searchQuery], scope: container });

  return (
    <div className="min-h-screen" ref={container}>
      <Container>
        <SectionTitle
          title="Premium"
          highlight="Collection"
          subtitle="Precision-engineered steel furniture designed to elevate your home and office with security and style."
          align="left"
        />

        <div className="mt-16 flex flex-col lg:grid lg:grid-cols-[280px_1fr] gap-12 items-start" ref={container}>
          {/* Sidebar */}
          <aside className="w-full space-y-10 order-2 lg:order-1">
            {/* Search */}
            <div className="clay-surface p-6 rounded-3xl space-y-4">
              <h4 className="text-white font-black uppercase tracking-widest text-xs flex items-center gap-2">
                <Search size={14} className="text-[#a1b2c3]" /> Search
              </h4>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: Royal Almirah"
                  className="w-full clay-pressed text-zinc-100 px-5 py-3.5 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-[#3a4a5a] transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Filter Categories */}
            <div className="clay-surface p-6 rounded-3xl space-y-4">
              <h4 className="text-white font-black uppercase tracking-widest text-xs flex items-center gap-2">
                <Filter size={14} className="text-[#a1b2c3]" /> Categories
              </h4>
              <div className="flex flex-wrap lg:flex-col gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center justify-between px-5 py-3.5 text-xs font-black uppercase tracking-widest rounded-full transition-all text-left ${
                      selectedCategory === cat 
                        ? 'bg-[#3a4a5a] text-white shadow-lg' 
                        : 'clay-btn text-[#a1b2c3] hover:text-white'
                    }`}
                  >
                    {cat}
                    {selectedCategory === cat && <ChevronRight size={14} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Standard Info Card */}
            <div className="clay-surface p-6 rounded-3xl">
                <h5 className="text-white font-black uppercase tracking-tighter text-sm mb-3">Anti-Rust Warranty</h5>
                <p className="text-zinc-400 text-xs leading-relaxed font-medium">
                  Every product comes with our signature 15-year warranty against corrosion and structural failure.
                </p>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow order-1 lg:order-2 w-full">
            <div className="mb-8 flex justify-between items-center clay-surface py-5 px-8 rounded-full">
              <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">
                Showing {filteredProducts.length} <span className="text-white">Results</span>
              </p>
              <div className="flex gap-4">
                <select className="bg-transparent border-none text-[#a1b2c3] text-xs font-black uppercase tracking-widest focus:ring-0 cursor-pointer hover:text-white transition-colors">
                  <option>Sort By: Newest</option>
                  <option>Sort By: Price Low</option>
                  <option>Sort By: Price High</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="product-grid-item">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="min-h-[400px] flex flex-col items-center justify-center clay-pressed rounded-3xl p-12 text-center gap-6">
                <div className="w-16 h-16 clay-surface rounded-full flex items-center justify-center mb-2">
                   <Search className="text-[#a1b2c3] w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white">No Furniture Found</h3>
                <p className="text-zinc-400 max-w-xs font-medium tracking-tight">
                   Try adjusting your filters or search query to find the perfect furniture for your space.
                </p>
                <Button variant="outline" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} className="mt-4 uppercase">
                  Reset Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Products;

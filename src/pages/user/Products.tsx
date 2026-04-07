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
    gsap.from('.product-grid-item', {
      duration: 0.8,
      opacity: 0,
      y: 30,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }, { dependencies: [selectedCategory, searchQuery], scope: container });

  return (
    <div className="py-16 md:py-24 bg-zinc-950 min-h-screen">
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
            <div className="space-y-4">
              <h4 className="text-white font-black uppercase tracking-widest text-xs flex items-center gap-2">
                <Search size={14} className="text-zinc-600" /> Search
              </h4>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Ex: Royal Almirah"
                  className="w-full bg-zinc-900 border border-zinc-800 text-zinc-100 px-4 py-3 rounded-sm text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500 transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Filter Categories */}
            <div className="space-y-4">
              <h4 className="text-white font-black uppercase tracking-widest text-xs flex items-center gap-2">
                <Filter size={14} className="text-zinc-600" /> Categories
              </h4>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`flex items-center justify-between px-4 py-3 text-xs font-black uppercase tracking-widest rounded-sm transition-all text-left ${
                      selectedCategory === cat 
                        ? 'bg-zinc-100 text-zinc-950 border-zinc-100' 
                        : 'bg-zinc-900 text-zinc-500 border border-zinc-800 hover:border-zinc-500'
                    }`}
                  >
                    {cat}
                    {selectedCategory === cat && <ChevronRight size={14} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Standard Info Card */}
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-sm">
                <h5 className="text-white font-black uppercase tracking-tighter text-sm mb-3">Anti-Rust Warranty</h5>
                <p className="text-zinc-500 text-xs leading-relaxed font-medium">
                  Every product comes with our signature 15-year warranty against corrosion and structural failure.
                </p>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow order-1 lg:order-2 w-full">
            <div className="mb-8 flex justify-between items-center bg-zinc-900/50 border border-zinc-900 py-4 px-6 rounded-sm">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">
                Showing {filteredProducts.length} <span className="text-white">Results</span>
              </p>
              <div className="flex gap-4">
                <select className="bg-transparent border-none text-zinc-400 text-xs font-black uppercase tracking-widest focus:ring-0 cursor-pointer hover:text-white transition-colors">
                  <option>Sort By: Newest</option>
                  <option>Sort By: Price Low</option>
                  <option>Sort By: Price High</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="product-grid-item">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-zinc-900 rounded-sm p-12 text-center gap-6">
                <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-sm flex items-center justify-center mb-2">
                   <Search className="text-zinc-700 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white">No Furniture Found</h3>
                <p className="text-zinc-600 max-w-xs font-medium tracking-tight">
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

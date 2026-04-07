import { useEffect, useRef, useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';
import { products } from '../../lib/data';
import { 
  ChevronLeft, 
  ShoppingCart, 
  Package, 
  ShieldCheck, 
  Truck, 
  Plus, 
  Minus, 
  ArrowRight 
} from 'lucide-react';
import { ProductCard } from '../../components/ui/ProductCard';
import { useCartStore } from '../../store/useCartStore';

/**
 * Detailed product view with technical specs and related products.
 */
const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);
  
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const product = useMemo(() => products.find((p) => p.id === id) || null, [id]);

  useEffect(() => {
    if (!product) {
      navigate('/404');
      return;
    }
    window.scrollTo(0, 0);
  }, [product, navigate]);

  useGSAP(() => {
    if (!product) return;

    gsap.fromTo(imageRef.current, {
      opacity: 0,
      scale: 0.9,
    }, {
      opacity: 1,
      scale: 1,
      duration: 1.2,
      ease: 'power2.out',
      clearProps: 'all',
    });

    gsap.fromTo(contentRef.current?.children || [], {
      opacity: 0,
      x: 30,
    }, {
      opacity: 1,
      x: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power2.out',
      delay: 0.2,
      clearProps: 'all',
    });
  }, { dependencies: [product], scope: container });

  const relatedProducts = products
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  if (!product) return null;

  return (
    <div key={id} className="py-24 min-h-screen" ref={container}>
      <Container>
        {/* Breadcrumbs */}
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors uppercase tracking-widest text-xs font-black mb-12"
        >
          <ChevronLeft size={16} /> Back To Catalog
        </Link>

        {/* Product Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Image Section */}
          <div ref={imageRef} className="relative group">
            <div className="aspect-square clay-surface p-4 rounded-3xl relative overflow-hidden">
               <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-all duration-1000 clay-pressed" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f10]/30 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Content Section */}
          <div ref={contentRef} className="flex flex-col">
            <span className="text-zinc-600 font-bold uppercase tracking-[0.3em] text-xs mb-4">
              {product.category} — Certified Grade
            </span>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white leading-tight mb-6">
              {product.name}
            </h1>
            
              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-3xl md:text-4xl font-black text-white">₹{product.price.toLocaleString()}</span>
                <span className="text-sm text-zinc-600 font-bold uppercase tracking-widest">Incl. all taxes</span>
              </div>

            <p className="text-zinc-400 text-lg font-medium leading-relaxed mb-10 pb-10 border-b border-zinc-900">
              {product.description}
            </p>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-y-10 gap-x-8 mb-12">
               {product.specs.map((spec, idx) => (
                 <div key={idx} className="flex flex-col gap-1">
                   <span className="text-[10px] text-zinc-600 font-black uppercase tracking-widest">{spec.label}</span>
                   <span className="text-zinc-100 font-bold uppercase tracking-tight">{spec.value}</span>
                 </div>
               ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-6 pt-10 border-t border-[#18181a]">
              <div className="flex items-center clay-surface rounded-full overflow-hidden p-1">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-[#18181a] rounded-full text-zinc-400 transition-colors"
                >
                  <Minus size={18} />
                </button>
                <div className="w-12 text-center text-white font-black text-lg">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-[#18181a] rounded-full text-zinc-400 transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>

              <Button 
                onClick={() => { addItem(product, quantity); navigate('/cart'); }}
                size="lg" 
                className="flex-grow max-w-sm uppercase tracking-tighter font-black gap-4 py-4"
              >
                Buy Now <ShoppingCart size={20} />
              </Button>
            </div>

            {/* Value Props */}
            <div className="flex flex-col md:flex-row gap-8 mt-16 pt-10 border-t border-[#18181a]">
              <div className="flex items-center gap-4">
                <ShieldCheck className="text-zinc-600 w-8 h-8" />
                <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest leading-none">Termite Proof<br/>Guarantee</span>
              </div>
              <div className="flex items-center gap-4">
                <Truck className="text-zinc-600 w-8 h-8" />
                <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest leading-none">White-Glove<br/>Delivery</span>
              </div>
              <div className="flex items-center gap-4">
                <Package className="text-zinc-600 w-8 h-8" />
                <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest leading-none">Modular<br/>Design Elements</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32 pt-24 border-t border-[#18181a]">
             <div className="flex justify-between items-end mb-16">
                <div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter text-white mb-2">Related Products</h2>
                  <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest">Selected solutions from the same category</p>
                </div>
                <Link to="/products" className="hidden md:flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-xs font-black uppercase tracking-widest">
                  View All <ArrowRight size={14} />
                </Link>
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
             </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default ProductDetails;

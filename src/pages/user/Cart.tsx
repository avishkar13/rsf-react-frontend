import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { useCartStore } from '../../store/useCartStore';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShoppingBag, 
  ShieldCheck, 
  Truck,
  ChevronLeft
} from 'lucide-react';
import { Button } from '../../components/ui/Button';

/**
 * Modern shopping cart UI with real-time updates and GSAP animations.
 */
const Cart = () => {
  const { items, updateQuantity, removeItem, getTotalPrice, getItemCount } = useCartStore();
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.cart-item', {
      duration: 0.8,
      opacity: 0,
      y: 20,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }, { dependencies: [items.length], scope: container });

  const totalPrice = getTotalPrice();
  const itemCount = getItemCount();

  return (
    <div className="py-24 bg-zinc-950 min-h-screen" ref={container}>
      <Container>
        <SectionTitle
          title="Shopping"
          highlight="Cart"
          subtitle="Review your selected metallurgical solutions before proceeding to secure checkout."
          align="left"
        />

        {items.length > 0 ? (
          <div className="mt-16 grid lg:grid-cols-[1fr_400px] gap-12 items-start">
            {/* Cart Items List */}
            <div className="space-y-6">
              {items.map((item) => (
                <div 
                  key={item.id} 
                  className="cart-item group relative bg-zinc-900 border border-zinc-900 rounded-sm p-6 flex flex-col md:flex-row items-center gap-8 transition-all hover:border-zinc-800"
                >
                  <div className="w-24 h-24 bg-zinc-950 border border-zinc-800 rounded-sm overflow-hidden shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                    />
                  </div>

                  <div className="flex-grow text-center md:text-left">
                    <span className="text-zinc-600 font-bold uppercase tracking-widest text-[10px] mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="text-white font-black uppercase tracking-tight text-xl mb-2">
                       {item.name}
                    </h3>
                    <div className="flex items-center justify-center md:justify-start gap-4">
                       <span className="text-zinc-500 text-sm font-medium">₹{item.price.toLocaleString()} / MT</span>
                       <span className="text-zinc-700 text-xs font-bold uppercase tracking-widest">Weight: {item.specs.find(s => s.label === 'Diameter' || s.label === 'Thickness')?.value || 'N/A'}</span>
                    </div>
                  </div>

                  <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-sm overflow-hidden scale-90">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-3 hover:bg-zinc-900 text-zinc-500 transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <div className="w-10 text-center text-white font-black text-sm">{item.quantity}</div>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-3 hover:bg-zinc-900 text-zinc-500 transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="text-xl font-black text-white shrink-0 min-w-[120px] text-center md:text-right">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </div>

                  <button 
                    onClick={() => removeItem(item.id)}
                    className="absolute top-4 right-4 md:static p-2 text-zinc-700 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}

              <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <Link to="/products" className="text-zinc-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest flex items-center gap-2">
                   <ChevronLeft size={16} /> Continue Shopping
                </Link>
                <div className="flex items-center gap-8 text-zinc-600">
                    <div className="flex items-center gap-2"><ShieldCheck size={14} /> <span className="text-[10px] font-bold uppercase tracking-widest">Certified Origin</span></div>
                    <div className="flex items-center gap-2"><Truck size={14} /> <span className="text-[10px] font-bold uppercase tracking-widest">Fast Logistics</span></div>
                </div>
              </div>
            </div>

            {/* Summary Panel */}
            <aside className="sticky top-32 space-y-8">
              <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-sm shadow-2xl">
                <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Order Summary</h4>
                <div className="space-y-6 pb-8 border-b border-zinc-800">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 text-sm font-medium tracking-tight">Subtotal ({itemCount} items)</span>
                    <span className="text-white font-bold tracking-tight">₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 text-sm font-medium tracking-tight">Estimated Shipping</span>
                    <span className="text-zinc-500 font-bold tracking-tight italic">TBD</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 text-sm font-medium tracking-tight">Tax (GST 18%)</span>
                    <span className="text-zinc-500 font-bold tracking-tight">₹{(totalPrice * 0.18).toLocaleString()}</span>
                  </div>
                </div>

                <div className="pt-8 mb-10 flex justify-between items-center">
                  <span className="text-2xl font-black uppercase tracking-widest text-zinc-600">Total</span>
                  <div className="flex flex-col items-end">
                    <span className="text-3xl font-black text-white">₹{(totalPrice * 1.18).toLocaleString()}</span>
                    <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Incl. GST</span>
                  </div>
                </div>

                <Link to="/checkout">
                  <Button size="lg" className="w-full py-5 text-lg uppercase tracking-tight font-black flex gap-4 group">
                    Secure Checkout <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              </div>

              <div className="bg-zinc-950/50 border border-zinc-900 p-6 rounded-sm">
                <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em] mb-3">Bulk Pricing Notice</p>
                <p className="text-zinc-600 text-xs font-medium leading-relaxed italic">
                  For orders exceeding 10 Metric Tons, please contact our wholesale department for custom metallurgical quotes.
                </p>
              </div>
            </aside>
          </div>
        ) : (
          <div className="mt-24 min-h-[500px] flex flex-col items-center justify-center border-2 border-dashed border-zinc-900 rounded-sm p-12 text-center bg-zinc-900/30">
            <div className="w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-sm flex items-center justify-center mb-8 rotate-12">
               <ShoppingBag className="text-zinc-700 w-10 h-10 -rotate-12" />
            </div>
            <h3 className="text-4xl font-black uppercase tracking-tighter text-white mb-6">Your Cart Is Empty</h3>
            <p className="text-zinc-500 max-w-sm font-medium tracking-tight text-lg mb-10 leading-relaxed">
               It looks like you haven't added any products to your metallurgical inventory yet.
            </p>
            <Link to="/products">
              <Button size="lg" className="px-12 uppercase tracking-tighter font-black">
                Browse Products
              </Button>
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Cart;

import { ShoppingBag, ArrowRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/useCartStore';
import { CartItem } from '../../components/cart/CartItem';
import { Button } from '../../components/ui/Button';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

const Cart = () => {
  const { items, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (items.length > 0) {
      gsap.from('.cart-stagger', {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out'
      });
    }
  }, { scope: containerRef, dependencies: [items.length] });

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center space-y-8">
        <div className="w-32 h-32 rounded-full clay-surface flex items-center justify-center text-zinc-300 shadow-2xl relative">
          <ShoppingBag size={48} />
          <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-2xl animate-pulse" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black uppercase tracking-tight text-zinc-300">Your cart is empty</h2>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm">No items found in your current session.</p>
        </div>
        <Link to="/products">
          <Button className="clay-btn px-10 py-5 text-sm font-black uppercase tracking-[0.2em] group">
            Start Shopping <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="max-w-4xl mx-auto px-4 sm:px-8">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Cart Items List */}
        <div className="flex-1 space-y-8">
          <div className="cart-stagger flex items-center gap-4 mb-2">
            <h1 className="text-4xl font-black uppercase tracking-tighter text-zinc-300">Shopping Cart</h1>
            <span className="px-4 py-1.5 rounded-full clay-pressed text-[10px] font-black text-blue-600 border border-white/50">
              {items.length} ITEMS
            </span>
          </div>
          
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="cart-stagger">
                <CartItem item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:w-96 cart-stagger">
          <div className="clay-surface p-8 sticky top-32 space-y-8 border-none bg-gradient-to-br from-[#f8fafc] to-[#e2e8f0] shadow-2xl">
            <h2 className="text-xl font-black uppercase tracking-widest text-zinc-600 border-b border-zinc-200 pb-4">
              Order Summary
            </h2>
            
            <div className="space-y-5">
              <div className="flex justify-between text-sm font-bold text-zinc-500 uppercase tracking-widest">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-zinc-500 uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-green-600">FREE</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-zinc-500 uppercase tracking-widest">
                <span>Industrial Tax (18%)</span>
                <span>₹{(totalPrice * 0.18).toLocaleString()}</span>
              </div>
              
              <hr className="border-zinc-200" />
              
              <div className="flex justify-between items-end">
                <span className="text-xs font-black text-zinc-400 uppercase tracking-[0.2em]">Total Amount</span>
                <span className="text-3xl font-black text-zinc-900 leading-none">
                  ₹{(totalPrice * 1.18).toLocaleString()}
                </span>
              </div>
            </div>

            <Link to="/checkout" className="block">
              <button className="w-full py-5 clay-btn bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-sm hover:translate-y-[-4px] active:translate-y-[2px] transition-all shadow-xl border border-blue-500/20 group">
                Proceed to Secure Checkout <ArrowRight size={18} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            
            <div className="pt-4 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">
              <Home size={12} /> Encrypted Industrial Transaction
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

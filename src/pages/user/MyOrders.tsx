import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { OrderCard } from '../../components/orders/OrderCard';
import { Package, Search, Filter } from 'lucide-react';

const dummyOrders = [
  {
    id: 'RS-92841',
    date: 'OCT 24, 2026',
    total: 85400,
    status: 'Delivered' as const,
    items: [
      { name: 'Royal Steel Almirah (Triple)', quantity: 1, price: 45000 },
      { name: 'Industrial File Cabinet', quantity: 2, price: 20200 },
    ],
  },
  {
    id: 'RS-92842',
    date: 'NOV 02, 2026',
    total: 12400,
    status: 'Processing' as const,
    items: [
      { name: 'Compact Safe Box', quantity: 1, price: 12400 },
    ],
  },
  {
    id: 'RS-92843',
    date: 'NOV 15, 2026',
    total: 45000,
    status: 'Cancelled' as const,
    items: [
      { name: 'King Size Steel Bed Frame', quantity: 1, price: 45000 },
    ],
  },
];

/**
 * Premium procurement management portal.
 */
const MyOrders = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from('.order-stagger', {
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  if (dummyOrders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center space-y-8">
        <div className="w-40 h-40 rounded-full clay-surface flex items-center justify-center text-zinc-300 shadow-2xl relative">
          <Package size={64} className="text-blue-500/30" />
          <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-black uppercase tracking-tight text-zinc-100">No Procurement History</h2>
          <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs max-w-sm mx-auto leading-loose">
            Your industrial asset registry is currently empty. Initialize your first inventory acquisition.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="max-w-5xl mx-auto px-4 sm:px-8">
      {/* Header Section */}
      <div className="order-stagger flex flex-col items-center text-center mb-20 space-y-6">
        <div className="inline-flex items-center gap-4 px-6 py-2 clay-surface rounded-full shadow-lg mb-4">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Live Procurement Portal</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-zinc-100 drop-shadow-sm leading-none">
          My <span className="text-blue-600">Assets.</span>
        </h1>
        <p className="max-w-2xl text-zinc-400 font-bold uppercase tracking-widest text-xs leading-relaxed">
          Comprehensive history of all localized steel transactions and industrial inventory acquisitions managed by Raut Steel Systems.
        </p>
      </div>

      {/* Filter/Search Bar */}
      <div className="order-stagger mb-12 flex flex-wrap items-center justify-between gap-6 p-4 clay-surface rounded-[2rem] border border-white/50 bg-white/20 backdrop-blur-md">
         <div className="flex items-center gap-4 flex-grow max-w-md px-4">
            <Search size={18} className="text-zinc-400" />
            <input 
              type="text" 
              placeholder="SEARCH ASSET ID OR MODEL..." 
              className="bg-transparent border-none text-xs font-black uppercase tracking-widest text-zinc-100 focus:ring-0 w-full placeholder:text-zinc-400"
            />
         </div>
         <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 clay-btn rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-blue-600 transition-colors">
               <Filter size={14} /> Filter 
            </button>
            <div className="hidden sm:block h-10 w-[2px] bg-zinc-200" />
            <div className="flex items-center gap-2 px-4">
               <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Total:</span>
               <span className="text-sm font-black text-blue-600">3 ASSETS</span>
            </div>
         </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {dummyOrders.map((order) => (
          <div key={order.id} className="order-stagger">
            <OrderCard order={order} />
          </div>
        ))}
      </div>

      {/* Security Disclaimer */}
      <div className="order-stagger mt-20 p-10 clay-pressed rounded-[2.5rem] bg-zinc-50/50 border border-white/40 text-center">
         <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 leading-loose">
            All transaction records are immutable and verified by Raut Steel Systems. <br />
            For logistical support or fabrication inquiries, please contact our distribution headquarters.
         </p>
      </div>
    </div>
  );
};

export default MyOrders;

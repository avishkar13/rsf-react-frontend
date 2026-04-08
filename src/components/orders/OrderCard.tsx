import React, { useState, useRef } from 'react';
import { ChevronDown, Package, Calendar, CreditCard, MapPin, Truck } from 'lucide-react';
import { cn } from '../../lib/utils';
import { gsap } from 'gsap';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface OrderCardProps {
  order: {
    id: string;
    date: string;
    total: number;
    status: 'Delivered' | 'Processing' | 'Cancelled';
    items: OrderItem[];
  };
}

export const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  const toggleExpand = () => {
    const content = detailsRef.current;
    if (!content) return;

    if (!isExpanded) {
      gsap.fromTo(content, 
        { height: 0, opacity: 0 }, 
        { height: 'auto', opacity: 1, duration: 0.6, ease: 'expo.out' }
      );
      gsap.to(arrowRef.current, { rotate: 180, duration: 0.4, ease: 'back.out(2)' });
    } else {
      gsap.to(content, { height: 0, opacity: 0, duration: 0.5, ease: 'expo.in' });
      gsap.to(arrowRef.current, { rotate: 0, duration: 0.4, ease: 'back.in(2)' });
    }
    setIsExpanded(!isExpanded);
  };

  const statusColors = {
    Delivered: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
    Processing: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
    Cancelled: 'bg-rose-500/10 text-rose-700 border-rose-500/20',
  };

  return (
    <div 
      ref={containerRef}
      className="group mb-8 overflow-hidden transition-all duration-500 hover:-translate-y-1"
    >
      <div className="clay-surface-light border border-white/80 bg-white/40 backdrop-blur-md rounded-[2.5rem] shadow-xl group-hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-[5rem] -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700" />
        
        {/* Header */}
        <div 
          onClick={toggleExpand}
          className="p-8 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl clay-pressed flex items-center justify-center text-blue-600 shadow-inner group-hover:scale-110 transition-transform duration-500">
              <Package size={28} />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-black uppercase tracking-tight text-zinc-100">
                  Order #{order.id}
                </h3>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.15em] border shadow-sm",
                  statusColors[order.status]
                )}>
                  {order.status}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-zinc-400 uppercase tracking-widest">
                <span className="flex items-center gap-2">
                  <Calendar size={14} className="text-blue-500/70" /> {order.date}
                </span>
                <span className="flex items-center gap-2">
                  <CreditCard size={14} className="text-blue-500/70" /> ₹{order.total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="hidden sm:flex flex-col items-end text-[10px] font-black uppercase tracking-[0.1em] text-zinc-400">
                <span>Value Protected</span>
                <span className="text-emerald-600">Verified System</span>
             </div>
            <div ref={arrowRef} className="w-12 h-12 rounded-full clay-btn flex items-center justify-center group-hover:bg-blue-50 transition-colors">
              <ChevronDown size={22} className="text-zinc-600" />
            </div>
          </div>
        </div>

        {/* Expandable Content */}
        <div ref={detailsRef} className="h-0 opacity-0 bg-white/20 backdrop-blur-sm">
          <div className="p-10 border-t border-white/50 space-y-10">
            {/* Steps / Tracking (Visual Only) */}
            <div className="flex justify-between items-center px-4">
               {[
                 { label: 'Confirmed', done: true },
                 { label: 'Fabricating', done: order.status !== 'Cancelled' },
                 { label: 'Shipping', done: order.status === 'Delivered' },
               ].map((step, idx) => (
                 <div key={idx} className="flex flex-col items-center gap-3 relative flex-1">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-black z-10 transition-all duration-700",
                      step.done ? "clay-surface bg-blue-600 text-white" : "clay-pressed bg-zinc-100 text-zinc-400"
                    )}>
                      {idx + 1}
                    </div>
                    <span className={cn(
                      "text-[9px] font-black uppercase tracking-widest text-zinc-100",
                    )}>{step.label}</span>
                    {idx < 2 && (
                      <div className="absolute top-4 left-1/2 w-full h-[2px] bg-zinc-200 -z-0">
                         <div className={cn("h-full bg-blue-500 transition-all duration-1000", step.done ? "w-full" : "w-0")} />
                      </div>
                    )}
                 </div>
               ))}
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-6 flex items-center gap-2">
                <Truck size={14} className="text-blue-500" /> Procurement Inventory
              </h4>
              <div className="space-y-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-5 clay-pressed bg-white/60 rounded-2xl shadow-inner border border-white/50 group/item hover:bg-white/80 transition-colors">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-400 group-hover/item:text-blue-600 transition-colors">
                          <Package size={20} />
                       </div>
                       <div className="flex flex-col">
                        <span className="text-sm font-black text-zinc-100 uppercase tracking-tight">{item.name}</span>
                        <span className="text-[10px] font-bold text-zinc-400 tracking-widest">UNIT QTY: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-black text-zinc-100">₹{item.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-8 border-t border-white/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 px-4">
              <div className="flex items-center gap-4 text-zinc-500">
                <MapPin size={18} className="text-blue-500" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest">Delivery Node</span>
                  <span className="text-xs font-bold text-zinc-100">Main Distribution Center, Sector 4</span>
                </div>
              </div>
              <div className="text-right w-full sm:w-auto">
                 <span className="text-xs font-bold text-zinc-400 block mb-1">TOTAL TRANSACTION VALUE</span>
                 <span className="text-3xl font-black text-blue-600">₹{order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

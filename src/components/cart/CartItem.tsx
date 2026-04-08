import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { gsap } from 'gsap';
import { useRef } from 'react';

interface CartItemProps {
  item: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  };
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();
  const cardRef = useRef<HTMLDivElement>(null);

  const handleRemove = () => {
    gsap.to(cardRef.current, {
      x: 100,
      opacity: 0,
      height: 0,
      marginBottom: 0,
      paddingTop: 0,
      paddingBottom: 0,
      duration: 0.5,
      ease: 'power3.in',
      onComplete: () => removeItem(item.id)
    });
  };

  const handleQuantityChange = (newQty: number) => {
    gsap.fromTo(cardRef.current, 
      { scale: 1 }, 
      { scale: 1.02, duration: 0.1, yoyo: true, repeat: 1, ease: 'power2.out' }
    );
    updateQuantity(item.id, newQty);
  };

  return (
    <div 
      ref={cardRef}
      className="clay-surface p-4 md:p-6 mb-4 flex gap-4 md:gap-8 items-center group relative overflow-hidden"
    >
      {/* Product Image */}
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden clay-pressed p-2 shrink-0">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-500" 
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-lg font-black uppercase tracking-tight text-zinc-300">
            {item.name}
          </h3>
          <p className="text-blue-600 font-black text-xl">
            ₹{item.price.toLocaleString()}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center clay-pressed p-1 rounded-2xl">
            <button 
              onClick={() => handleQuantityChange(item.quantity - 1)}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/5 active:scale-90 transition-all text-zinc-500"
            >
              <Minus size={18} />
            </button>
            <span className="w-12 text-center font-black text-zinc-300">
              {item.quantity}
            </span>
            <button 
              onClick={() => handleQuantityChange(item.quantity + 1)}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/5 active:scale-90 transition-all text-zinc-500"
            >
              <Plus size={18} />
            </button>
          </div>

          <button 
            onClick={handleRemove}
            className="w-12 h-12 flex items-center justify-center rounded-2xl clay-btn text-red-500 hover:text-red-600 active:scale-95 transition-all shadow-md"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import type { Product } from '../../lib/data';
import { Card, CardHeader, CardContent, CardFooter } from './Card';
import { Button } from './Button';
import { cn } from '../../lib/utils';
import { useCartStore } from '../../store/useCartStore';

interface ProductCardProps {
  product: Product;
  className?: string;
}

/**
 * Standard product card for listings and featured sections.
 */
export const ProductCard = ({ product, className }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <Card className={cn('flex flex-col h-full p-1.5 md:p-2', className)}>
      <Link to={`/products/${product.id}`} className="block relative aspect-square overflow-hidden group rounded-[1rem] md:rounded-2xl clay-pressed">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
        />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden md:flex items-center justify-center rounded-2xl gap-4 bg-[#0f0f10]/10 backdrop-blur-sm">
          <Button variant="outline" size="icon" className="bg-[#0f0f10] border-none clay-surface hover:text-white">
            <Eye className="w-5 h-5" />
          </Button>
        </div>
        <div className="absolute top-2 left-2 md:top-4 md:left-4">
          <span className="bg-[#0f0f10] clay-surface text-[8px] md:text-[10px] font-black uppercase tracking-wider md:tracking-widest text-zinc-300 px-2.5 py-1.5 md:px-4 md:py-2 rounded-full shadow-lg">
            {product.category}
          </span>
        </div>
      </Link>

      <CardHeader className="p-3 md:p-5 pb-1 md:pb-2">
        <Link to={`/products/${product.id}`} className="hover:text-zinc-400 transition-colors">
          <h3 className="text-sm md:text-xl font-black uppercase tracking-tighter text-zinc-100 leading-tight line-clamp-2">
            {product.name}
          </h3>
        </Link>
      </CardHeader>

      <CardContent className="p-3 md:p-5 pt-0 flex-grow flex flex-col justify-end">
        <p className="text-zinc-500 text-[10px] md:text-sm font-medium tracking-tight mb-2 md:mb-4 line-clamp-2 md:line-clamp-3">
          {product.description}
        </p>
        <div className="flex flex-col md:flex-row md:items-baseline gap-0 md:gap-2 mt-auto">
          <span className="text-lg md:text-2xl font-black text-white">₹{product.price.toLocaleString()}</span>
          <span className="text-[8px] md:text-[10px] text-zinc-600 font-bold uppercase tracking-widest hidden sm:inline-block">Incl. Taxes</span>
        </div>
      </CardContent>

      <CardFooter className="p-3 md:p-5 pt-0">
        <Button 
          onClick={handleAddToCart}
          className="w-full text-[9px] md:text-xs uppercase tracking-tight md:tracking-tighter font-black flex gap-1.5 md:gap-3 group px-2 py-2"
        >
          Add To Cart <ShoppingCart className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  );
};

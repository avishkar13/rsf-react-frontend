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
    <Card className={cn('flex flex-col h-full bg-zinc-900 border-zinc-800 p-0', className)}>
      <Link to={`/products/${product.id}`} className="block relative aspect-square overflow-hidden group">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-zinc-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
          <Button variant="outline" size="icon" className="bg-zinc-900 border-zinc-700 hover:text-white">
            <Eye className="w-5 h-5" />
          </Button>
        </div>
        <div className="absolute top-4 left-4">
          <span className="bg-zinc-950 border border-zinc-700 text-[10px] font-black uppercase tracking-widest text-zinc-400 px-3 py-1">
            {product.category}
          </span>
        </div>
      </Link>

      <CardHeader className="p-5 pb-2">
        <Link to={`/products/${product.id}`} className="hover:text-zinc-400 transition-colors">
          <h3 className="text-xl font-black uppercase tracking-tighter text-zinc-100 leading-tight">
            {product.name}
          </h3>
        </Link>
      </CardHeader>

      <CardContent className="p-5 pt-0 flex-grow">
        <p className="text-zinc-500 text-sm font-medium tracking-tight mb-4">
          {product.description.substring(0, 80)}...
        </p>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-black text-white">₹{product.price.toLocaleString()}</span>
          <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Incl. Taxes</span>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 mt-auto">
        <Button 
          onClick={handleAddToCart}
          className="w-full uppercase tracking-tighter font-black flex gap-3 group"
        >
          Add To Cart <ShoppingCart className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  );
};

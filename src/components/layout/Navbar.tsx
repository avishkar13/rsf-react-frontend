import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useUIStore } from '../../store/useUIStore';
import { Button } from '../ui/Button';
import { Container } from './Container';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

/**
 * Sticky top navigation bar with mobile responsiveness.
 */
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isMobileMenuOpen, toggleMobileMenu, setMobileMenuOpen } = useUIStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location, setMobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b',
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md py-3 border-zinc-800 shadow-xl'
          : 'bg-transparent py-6 border-transparent'
      )}
    >
      <Container className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src="/logo/logo.png" 
            alt="Raut Steel Logo" 
            className="h-10 w-auto brightness-200 group-hover:scale-105 transition-transform duration-500" 
          />
          <span className="text-xl font-black uppercase tracking-tight text-white">
            Raut<span className="text-zinc-500">Steel</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-bold uppercase tracking-widest transition-colors duration-300',
                location.pathname === link.path
                  ? 'text-white underline underline-offset-8 decoration-zinc-500'
                  : 'text-zinc-400 hover:text-white'
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative group">
            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 bg-zinc-100 text-zinc-900 text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full">0</span>
          </Button>
          <Button variant="ghost" size="icon">
            <User className="w-5 h-5" />
          </Button>
          <Button variant="primary" className="ml-2 uppercase tracking-tight font-black">
            Inquiry
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-zinc-100 p-2 focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle Navigation"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </Container>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 top-[72px] bg-zinc-950 z-40 transition-transform duration-500 ease-in-out md:hidden flex flex-col items-center justify-center gap-8',
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={cn(
              'text-2xl font-black uppercase tracking-tighter transition-all',
              location.pathname === link.path ? 'text-white' : 'text-zinc-600'
            )}
          >
            {link.name}
          </Link>
        ))}
        <Button variant="primary" size="lg" className="w-64 mt-4 uppercase">
          Contact Sales
        </Button>
      </div>
    </header>
  );
};

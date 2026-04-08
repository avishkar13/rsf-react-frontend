import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, Search } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useUIStore } from '../../store/useUIStore';
import { Button } from '../ui/Button';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'My Orders', path: '/my-orders' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Profile', path: '/profile'}
];

/**
 * Full-Width Premium Navbar with central search and right-aligned liquid navigation.
 */
export const Navbar = () => {
  const { isMobileMenuOpen, toggleMobileMenu, setMobileMenuOpen } = useUIStore();
  const { isAuthenticated, user } = useAuthStore();
  const { getItemCount } = useCartStore();
  const location = useLocation();
  const navbarRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const cartItemCount = getItemCount();

  // Helper to find active index correctly
  const getActiveIndex = () => {
    return navLinks.findIndex(link => 
      location.pathname === link.path || 
      (link.path !== '/' && location.pathname.startsWith(link.path))
    );
  };

  const activeIndex = getActiveIndex();

  // Liquid Blob logic adapted for right alignment
  useGSAP(() => {
    const targetIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
    const targetLink = linksRef.current[targetIndex];
    
    if (targetLink && pillRef.current) {
      const currentX = gsap.getProperty(pillRef.current, 'x') as number;
      const targetX = targetLink.offsetLeft;
      const isMovingRight = targetX > currentX;

      gsap.to(pillRef.current, { opacity: 1, duration: 0.2 });

      const tl = gsap.timeline();
      tl.to(pillRef.current, {
        x: targetX,
        width: targetLink.offsetWidth,
        duration: 0.4,
        ease: 'power3.inOut',
        onStart: () => {
          gsap.to(pillRef.current, {
            scaleX: 1.2,
            skewX: isMovingRight ? -5 : 5,
            duration: 0.2,
          });
        },
        onComplete: () => {
          gsap.to(pillRef.current, {
            scaleX: 1,
            skewX: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.7)',
          });
        }
      });

      linksRef.current.forEach((link, idx) => {
        if (!link) return;
        gsap.to(link, { 
          color: idx === targetIndex ? '#060a12' : '#71849e', 
          duration: 0.3 
        });
      });
    } else if (pillRef.current && hoveredIndex === null && activeIndex === -1) {
      gsap.to(pillRef.current, { opacity: 0, duration: 0.3 });
    }
  }, [location.pathname, hoveredIndex, activeIndex]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location, setMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#ece8e8] border-b border-white/50 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all duration-300">
      <nav 
        ref={navbarRef}
        className="w-full h-24 px-4 sm:px-8 md:px-12 flex items-center justify-between gap-4"
      >
        {/* LEFT: Logo + Brand Name */}
        <Link to="/" className="flex items-center gap-3 md:gap-5 shrink-0 group">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full clay-surface flex items-center justify-center p-2.5 group-hover:rotate-6 group-hover:scale-105 transition-all duration-500 shadow-md border border-white/60">
            <img src="/logo/logo.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col -gap-1">
            <span className="text-xl md:text-3xl font-black uppercase tracking-tighter text-zinc-300 leading-tight drop-shadow-sm">
              Raut Steel
            </span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] font-extrabold text-blue-600/80 leading-tight">
              Furniture
            </span>
          </div>
        </Link>

        {/* MIDDLE: Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-sm relative group mx-4">
          <div className="w-full flex items-center bg-[#cfd2d5]/20 rounded-full p-2 border border-white/60 clay-pressed group-focus-within:border-blue-500/50 group-focus-within:bg-[#ece8e8]/50 transition-all duration-300 shadow-inner">
            <div className="pl-4 pr-3">
              <Search className="w-5 h-5 text-zinc-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="Search products..." 
              className="flex-1 bg-transparent border-none outline-none text-sm font-semibold text-zinc-300 placeholder:text-zinc-500/80 placeholder:uppercase placeholder:tracking-wider"
            />
          </div>
        </div>

        {/* RIGHT: Navigation + Actions */}
        <div className="flex items-center gap-2 md:gap-6">
          {/* Desktop Links */}
          <div className="hidden md:flex relative items-center bg-transparent py-1">
            {/* Liquid Blob */}
            <div 
              ref={pillRef}
              className="absolute h-[85%] rounded-full z-0 opacity-0 pointer-events-none"
              style={{
                background: 'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 100%)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08), inset 0 2px 4px rgba(255,255,255,0.9)'
              }}
            />
            
            <div 
              className="flex items-center gap-1 relative z-10"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {navLinks.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.path}
                  ref={el => { linksRef.current[idx] = el; }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  className="px-5 py-2.5 text-[11px] lg:text-xs font-black uppercase tracking-widest transition-all duration-300 z-10 active:scale-95"
                  style={{ color: '#51627c' }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Action Icons & CTA */}
          <div className="flex items-center gap-3">
            <Link to="/cart">
              <Button variant="ghost" size="icon" className="relative group hover:bg-black/5 rounded-full transition-colors hidden sm:flex w-10 h-10">
                <ShoppingCart className="w-5 h-5 text-zinc-600 group-hover:text-zinc-950 transition-colors" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[9px] font-black w-4.5 h-4.5 flex items-center justify-center rounded-full border-2 border-[#ece8e8] shadow-md">
                    {cartItemCount}
                  </span>
                )}
              </Button>
            </Link>

            {isAuthenticated ? (
              <Link to="/profile" className="hidden sm:block">
                <div className="w-10 h-10 rounded-full clay-surface p-1 border border-white/60 hover:scale-105 transition-transform active:scale-95 shadow-sm">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`} 
                      alt="User" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                </div>
              </Link>
            ) : (
              <Link to="/login" className="hidden sm:block">
                <Button className="clay-btn px-6 py-2 text-[10px] font-black tracking-widest uppercase bg-white/50 border border-white/80">
                  Login
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="p-3 rounded-full clay-btn md:hidden focus:outline-none transition-all active:scale-90 bg-white/50 border border-white/60 shadow-md"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <X size={22} className="text-zinc-300" /> : <Menu size={22} className="text-zinc-300" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU DROPDOWN */}
      <div
        className={cn(
          'fixed inset-x-4 top-28 clay-surface rounded-[2rem] p-8 flex flex-col items-center gap-6 md:hidden transition-all duration-500 origin-top shadow-2xl border border-white/80 z-50 backdrop-blur-2xl',
          isMobileMenuOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-8 pointer-events-none'
        )}
      >
        {/* Mobile Search */}
        <div className="w-full flex items-center bg-[#cfd2d5]/30 clay-pressed rounded-full p-3.5 border border-white/50 mb-2 shadow-inner">
          <Search className="w-5 h-5 text-zinc-500 mr-3" />
          <input type="text" placeholder="SEARCH..." className="flex-1 bg-transparent border-none outline-none text-sm font-black placeholder:text-zinc-500/80 placeholder:uppercase placeholder:tracking-wider" />
        </div>

        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={cn(
              'text-lg font-black uppercase tracking-widest transition-all',
              location.pathname === link.path ? 'text-blue-600 scale-110' : 'text-zinc-600'
            )}
          >
            {link.name}
          </Link>
        ))}
        <hr className="w-full border-zinc-300/50" />
        {isAuthenticated ? (
          <Link to="/profile" className="w-full" onClick={() => setMobileMenuOpen(false)}>
            <Button className="clay-btn w-full py-5 text-sm font-black uppercase tracking-widest bg-blue-600 text-white rounded-2xl shadow-xl active:scale-95 transition-transform border border-blue-500/30">
               My Profile
            </Button>
          </Link>
        ) : (
          <Link to="/login" className="w-full" onClick={() => setMobileMenuOpen(false)}>
            <Button className="clay-btn w-full py-5 text-sm font-black uppercase tracking-widest bg-blue-600 text-white rounded-2xl shadow-xl active:scale-95 transition-transform border border-blue-500/30">
               Login Session
            </Button>
          </Link>
        )}
      </div>
    </header>
  );
};


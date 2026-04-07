import { Link } from 'react-router-dom';
import { Send, Globe, Share2, ExternalLink, Shield } from 'lucide-react';
import { Container } from './Container';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

/**
 * Modern multi-column footer with subscription and social links.
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#18181a] pt-20 pb-10 overflow-hidden">
      <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/logo/logo.png" 
              alt="Raut Steel Logo" 
              className="h-10 w-auto brightness-200 group-hover:scale-105 transition-transform duration-500" 
            />
            <span className="text-xl font-black uppercase tracking-tight text-white drop-shadow-md">
              Raut<span className="text-zinc-500">Steel</span>
            </span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
            Redefining durability in home and office spaces. Premium steel furniture designed for style, security, and generations of use.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-3 clay-surface rounded-full text-[#a1b2c3] hover:text-white hover:-translate-y-1 transition-all duration-300"><Globe size={18} /></a>
            <a href="#" className="p-3 clay-surface rounded-full text-[#a1b2c3] hover:text-white hover:-translate-y-1 transition-all duration-300"><Share2 size={18} /></a>
            <a href="#" className="p-3 clay-surface rounded-full text-[#a1b2c3] hover:text-white hover:-translate-y-1 transition-all duration-300"><ExternalLink size={18} /></a>
            <a href="#" className="p-3 clay-surface rounded-full text-[#a1b2c3] hover:text-white hover:-translate-y-1 transition-all duration-300"><Shield size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Navigation</h4>
          <ul className="flex flex-col gap-4">
            <li><Link to="/" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Home</Link></li>
            <li><Link to="/products" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Shop Products</Link></li>
            <li><Link to="/about" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Our Story</Link></li>
            <li><Link to="/contact" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Contact Us</Link></li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Support</h4>
          <ul className="flex flex-col gap-4">
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Shipping Policy</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Quality Testing</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Bulk Inquiries</a></li>
            <li><a href="#" className="text-zinc-500 hover:text-white transition-colors duration-300 text-sm font-medium">Terms of Service</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Newsletter</h4>
          <p className="text-zinc-500 text-sm mb-6 leading-relaxed">Subscribe to get latest industry updates and bulk pricing offers.</p>
          <div className="flex gap-2">
            <Input placeholder="Email Address" className="h-10 text-xs" />
            <Button size="icon" className="h-10 w-10 shrink-0"><Send size={16} /></Button>
          </div>
        </div>
      </Container>

      <Container className="mt-20 pt-10 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-zinc-600 text-xs font-semibold uppercase tracking-widest">
          © {currentYear} Raut Steel Corp. All rights reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-zinc-700 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors">Privacy Policy</a>
          <a href="#" className="text-zinc-700 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-colors">Cookies</a>
        </div>
      </Container>
    </footer>
  );
};

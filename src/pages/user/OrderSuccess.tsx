import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../../components/layout/Container';
import { CheckCircle2, Package, ArrowRight, Printer } from 'lucide-react';
import { Button } from '../../components/ui/Button';

/**
 * Order success confirmation page with animations.
 */
const OrderSuccess = () => {
  const container = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo(iconRef.current, {
      scale: 0.5,
      opacity: 0,
      rotate: -45,
    }, {
      scale: 1,
      opacity: 1,
      rotate: 0,
      duration: 1.5,
      ease: 'elastic.out(1, 0.5)',
      clearProps: 'all',
    })
    .fromTo('.success-text', {
      y: 20,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      stagger: 0.15,
      duration: 1,
      ease: 'power2.out',
      clearProps: 'all',
    }, '-=0.8');
  }, { scope: container });

  const orderNumber = 837291054; // Mock stable order number for pure render

  return (
    <div className="py-24 min-h-screen flex items-center justify-center" ref={container}>
      <Container className="max-w-3xl text-center">
        <div ref={iconRef} className="w-24 h-24 clay-surface rounded-full flex items-center justify-center mx-auto mb-10 shadow-xl">
           <CheckCircle2 className="text-[#a1b2c3] w-12 h-12" />
        </div>

        <div className="space-y-6">
          <h1 className="success-text text-5xl md:text-7xl font-black uppercase tracking-tighter text-white">
            Order <span className="text-[#a1b2c3]">Confirmed.</span>
          </h1>
          <p className="success-text text-zinc-400 text-lg font-medium tracking-tight max-w-xl mx-auto leading-relaxed">
            Your premium furniture order has been successfully logged in our distribution system. Our logistics team will contact you regarding delivery scheduling.
          </p>
        </div>

        <div className="success-text mt-16 clay-surface p-8 rounded-3xl grid md:grid-cols-2 gap-8 items-center text-left">
           <div>
              <p className="text-[10px] text-[#a1b2c3] font-black uppercase tracking-[0.2em] mb-1">Order Transaction ID</p>
              <p className="text-white font-black uppercase tracking-widest text-lg">RT-#{orderNumber}</p>
           </div>
           <div className="flex justify-end gap-4">
              <Button variant="outline" size="sm" className="clay-pressed uppercase tracking-widest gap-2">
                <Printer size={12} /> Print Receipt
              </Button>
              <Button variant="outline" size="sm" className="clay-pressed uppercase tracking-widest gap-2">
                <Package size={12} /> Track Supply
              </Button>
           </div>
        </div>

        <div className="success-text mt-16 pt-16 border-t border-[#18181a] flex flex-col md:flex-row items-center justify-center gap-10">
           <Link to="/products">
             <Button variant="primary" size="lg" className="px-12 uppercase tracking-tighter font-black flex gap-4 group">
               Continue Shopping <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
             </Button>
           </Link>
           <Link to="/" className="text-zinc-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest underline underline-offset-8 decoration-[#3a4a5a]">
             Back To Home
           </Link>
        </div>
      </Container>
    </div>
  );
};

export default OrderSuccess;

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Button } from '../ui/Button';
import { Container } from '../layout/Container';
import { MoveRight } from 'lucide-react';

/**
 * Animated industrial Hero section.
 * Features fading-in text and sliding-in images.
 */
export const HeroSection = () => {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    if (!textRef.current) return;
    tl.from(textRef.current.children, {
      y: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: 'power4.out',
    })
    .from(imageRef.current, {
      x: 200,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out',
    }, '-=0.8');
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-[90vh] flex items-center overflow-hidden bg-zinc-950 pt-32 pb-20">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-zinc-900 -skew-x-12 translate-x-1/2 -z-10 opacity-30" />
      
      <Container className="grid lg:grid-cols-2 gap-16 items-center">
        <div ref={textRef} className="flex flex-col gap-8">
          <span className="text-zinc-600 font-bold uppercase tracking-[0.3em] text-[10px]">
             Premium Craftsmanship — Est. 1985
          </span>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-white leading-none">
            Modern Living. <span className="text-zinc-700">Forged</span> In Steel.
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
            Discover a fusion of timeless design and unbreakable durability. Our premium steel furniture is engineered to last generations without compromise.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button size="lg" className="uppercase tracking-tight gap-3 px-10 group">
              View Collection <MoveRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="uppercase tracking-tight px-10">
              Our Showrooms
            </Button>
          </div>
          
          <div className="flex gap-12 mt-10 pt-10 border-t border-zinc-900">
            <div>
              <p className="text-4xl font-black text-white uppercase tracking-tighter">10K+</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest mt-1">Homes Transformed</p>
            </div>
            <div>
              <p className="text-4xl font-black text-white uppercase tracking-tighter">15 Yr</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest mt-1">Anti-Rust Warranty</p>
            </div>
          </div>
        </div>

        <div ref={imageRef} className="relative">
          <div className="aspect-[4/5] bg-zinc-900 border border-zinc-800 p-3 rounded-sm shadow-2xl relative z-10 overflow-hidden">
            <div className="w-full h-full bg-zinc-950 flex items-center justify-center relative overflow-hidden group">
               <img 
                src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1000&auto=format" 
                alt="Premium Steel Almirah" 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent" />
            </div>
          </div>
          
          {/* Decorative design elements */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-zinc-800/20 rounded-full blur-3xl -z-0" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-zinc-800 border-8 border-zinc-950 -z-0 rotate-12" />
        </div>
      </Container>
    </section>
  );
};

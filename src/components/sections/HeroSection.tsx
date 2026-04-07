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
    tl.fromTo(textRef.current.children, {
      y: 40,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      stagger: 0.15,
      duration: 1.2,
      ease: 'power2.out',
      clearProps: 'all',
    })
    .fromTo(imageRef.current, {
      y: 60,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out',
      clearProps: 'transform,opacity',
    }, '-=0.8');

    // Soft floating animation
    if (imageRef.current) {
       gsap.to(imageRef.current, {
          y: -15,
          duration: 3,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
       });
    }
  }, { scope: container });

  return (
    <section ref={container} className="relative min-h-[90vh] flex items-center overflow-hidden pt-32 pb-20 ">
      
      <Container className="grid lg:grid-cols-2 gap-16 items-center justify-center relative z-10 ">
        <div ref={textRef} className="flex flex-col gap-8">
          <span className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px]">
             Premium Craftsmanship — Est. 1985
          </span>
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-white leading-none drop-shadow-xl">
            Modern Living. <br /><span className="text-zinc-600">Forged</span> In Steel.
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl font-medium max-w-xl leading-relaxed">
            Discover a fusion of timeless design and unbreakable durability. Our premium steel furniture is engineered to last generations without compromise.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button size="lg" className="uppercase tracking-tight gap-3 px-10 group">
              View Collection <MoveRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="uppercase tracking-tight px-10 rounded-full">
              Our Showrooms
            </Button>
          </div>
          
          <div className="flex gap-12 mt-10 pt-10 border-t border-zinc-800/50">
            <div>
              <p className="text-4xl font-black text-white uppercase tracking-tighter drop-shadow-md">10K+</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest mt-1">Homes Transformed</p>
            </div>
            <div>
              <p className="text-4xl font-black text-white uppercase tracking-tighter drop-shadow-md">15 Yr</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest mt-1">Anti-Rust Warranty</p>
            </div>
          </div>
        </div>

        <div ref={imageRef} className="relative lg:mx-auto w-full max-w-md -mt-20">
          <div className="aspect-[4/5] clay-surface p-4 rounded-3xl relative z-10">
            <div className="w-full h-full clay-pressed rounded-2xl flex items-center justify-center relative overflow-hidden group">
               <img 
                src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1000&auto=format" 
                alt="Premium Steel Almirah" 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-clay)]/40 to-transparent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

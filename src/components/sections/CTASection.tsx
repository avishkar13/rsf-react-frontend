import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
// import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { MoveRight } from 'lucide-react';

/**
 * High-impact call to action section.
 */
export const CTASection = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo('.cta-content', {
      scale: 0.95,
      opacity: 0,
    }, {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 85%',
      },
      scale: 1,
      opacity: 1,
      duration: 1.5,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-24 px-6 md:px-12 overflow-hidden">
      <div className="cta-content max-w-7xl mx-auto clay-surface rounded-3xl p-12 md:p-20 relative overflow-hidden group shadow-2xl">
        {/* Background texture/overlay */}
        <div className="absolute inset-0 bg-zinc-950 opacity-20 group-hover:opacity-10 transition-opacity duration-700" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-800 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-30" />
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white leading-tight">
            Elevate Your Living Space With <span className="text-zinc-600 underline decoration-zinc-800 underline-offset-8">Raut Steel.</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl font-medium tracking-tight">
            Visit our experience centers or consult our experts for custom interior layouts and bulk furniture solutions.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Button size="lg" className="px-12 uppercase tracking-tight font-black group">
              Find A Store <MoveRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="px-12 uppercase tracking-tight font-black">
              View Catalog
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

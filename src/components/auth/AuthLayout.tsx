import React from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

/**
 * Premium Customer-Centric Auth Layout.
 * Matches the main site background with refined metallic claymorphism.
 */
export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Floating animation for decorative element
    gsap.to(floatRef.current, {
      y: -20,
      rotate: 5,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Fade in card
    gsap.fromTo(cardRef.current, {
      y: 40,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: 'power3.out'
    });
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef}
      className="min-h-screen w-full flex items-center justify-center p-6 md:p-12 relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 20% 20%, #ece8e8, #c1c4c7 60%)'
      }}
    >
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-zinc-400/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Industrial Element (Hidden on mobile) */}
      <div 
        ref={floatRef}
        className="hidden lg:block absolute top-1/4 left-10 w-32 h-32 clay-surface rounded-3xl rotate-12 opacity-40 shadow-2xl border border-white/50 p-6"
      >
         <div className="w-full h-full clay-pressed rounded-xl flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-blue-500/40" />
         </div>
      </div>

      <div 
        ref={cardRef}
        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-0 clay-surface bg-white/40 backdrop-blur-xl rounded-[3rem] overflow-hidden shadow-2xl border border-white/80 relative z-10"
      >
        {/* Left Side: Brand Story & Image */}
        <div className="hidden lg:flex flex-col justify-between p-16 bg-gradient-to-br from-white/40 to-transparent relative overflow-hidden group">
           <div className="absolute inset-0 bg-blue-600/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
           
           <div className="relative z-10 space-y-8">
              <div className="w-16 h-16 rounded-2xl clay-surface flex items-center justify-center p-3 shadow-xl border border-white/60">
                <img src="/logo/logo.png" alt="Raut Steel" className="w-full h-full object-contain" />
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl font-black text-zinc-100 uppercase tracking-tighter leading-none">
                  {title}
                </h1>
                <div className="h-1 w-20 bg-blue-600 rounded-full" />
              </div>
              <p className="text-zinc-400 text-lg font-medium leading-relaxed max-w-xs">
                {subtitle}
              </p>
           </div>

           <div className="relative z-10 pt-12">
              <div className="flex items-center gap-4">
                 <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-white clay-surface bg-zinc-200" />
                    ))}
                 </div>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                    Trusted by 10,000+ Customers
                 </span>
              </div>
           </div>
        </div>

        {/* Right Side: Form Content */}
        <div className="p-10 md:p-16 lg:p-20 flex flex-col justify-center bg-white/20">
          {children}
        </div>
      </div>
    </div>
  );
};

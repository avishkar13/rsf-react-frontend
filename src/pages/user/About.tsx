import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../../components/layout/Container';
import { SectionTitle } from '../../components/ui/SectionTitle';

/**
 * Modern about page with industrial scale highlights.
 */
const About = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from('.about-section', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
      y: 40,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <div className="py-24 bg-zinc-950 min-h-screen" ref={container}>
      <Container>
        <SectionTitle
          title="Master"
          highlight="Craftsmanship"
          subtitle="Precision-engineered steel furniture for modern homes and offices, blending generational durability with timeless aesthetics since 1985."
          align="left"
        />

        {/* Story Section */}
        <div className="about-section mt-16 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="aspect-[16/10] bg-zinc-900 border border-zinc-800 rounded-sm overflow-hidden relative z-10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1594488651083-023b93df6d4d?q=80&w=1200&auto=format" 
                  alt="Furniture Workshop" 
                  className="w-full h-full object-cover opacity-80" 
                />
             </div>
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-zinc-800 -z-0 rotate-12" />
          </div>
          
          <div className="space-y-8">
            <h3 className="text-3xl font-black uppercase tracking-tight text-white leading-tight">
              Furniture That <span className="text-zinc-700">Protects</span> Your Future.
            </h3>
            <p className="text-zinc-400 text-lg font-medium leading-relaxed">
               Founded with a vision to redefine household storage, Raut Steel moved away from the fragility of wood to provide families with unbreakable, termite-proof furniture solutions.
            </p>
            <p className="text-zinc-500 text-lg leading-relaxed">
               From our humble beginnings with domestic almirahs, we have expanded into full-range bedroom and office solutions, serving over 10,000 satisfied households across the country with precision-engineered steel.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="about-section mt-48 py-24 border-y border-zinc-900 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
           <div>
              <p className="text-5xl font-black text-white uppercase tracking-tighter mb-2">35+</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest leading-relaxed">Years of Trust &<br/>Reliability</p>
           </div>
           <div>
              <p className="text-5xl font-black text-white uppercase tracking-tighter mb-2">10K+</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest leading-relaxed">Homes Perfected<br/>Globally</p>
           </div>
           <div>
              <p className="text-5xl font-black text-white uppercase tracking-tighter mb-2">250+</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest leading-relaxed">Custom Design<br/>Configurations</p>
           </div>
           <div>
              <p className="text-5xl font-black text-white uppercase tracking-tighter mb-2">15 Yr</p>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest leading-relaxed">Anti-Rust<br/>Warranty Standard</p>
           </div>
        </div>

        {/* Values Section */}
        <div className="about-section mt-48 grid lg:grid-cols-3 gap-12">
            {[
              { title: 'Durability First', text: 'Our steel furniture is built to last generations, utilizing high-gauge cold-rolled coils for unmatched strength.' },
              { title: 'Precision Design', text: 'Utilizing computer-controlled cutting and bending for perfect alignment of drawers, doors, and locks.' },
              { title: 'Total Security', text: 'Integrating multi-point locking systems and fire-resistant coatings to protect your most valuable assets.' },
            ].map((v, i) => (
              <div key={i} className="flex flex-col gap-6 p-10 bg-zinc-900 border border-zinc-900 rounded-sm hover:border-zinc-800 transition-colors">
                <div className="w-12 h-1 bg-zinc-600" />
                <h4 className="text-2xl font-black uppercase tracking-tight text-white">{v.title}</h4>
                <p className="text-zinc-500 font-medium leading-relaxed">{v.text}</p>
              </div>
            ))}
        </div>
      </Container>
    </div>
  );
};

export default About;

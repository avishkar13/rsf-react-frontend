import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { ShieldCheck, Lock as LockIcon, Cog, Zap } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-zinc-100" />,
    title: 'Termite Proof',
    description: '100% resistance to pests and termites, unlike traditional wooden furniture, ensuring a lifetime of usage.',
  },
  {
    icon: <LockIcon className="w-10 h-10 text-zinc-100" />,
    title: 'Precision Locking',
    description: 'Advanced multi-locking mechanisms and digital locker options for maximum household security.',
  },
  {
    icon: <Cog className="w-10 h-10 text-zinc-100" />,
    title: 'Anti-Rust Tech',
    description: 'Seven-tank powder coating process ensures a rust-free finish that withstands diverse climatic conditions.',
  },
  {
    icon: <Zap className="w-10 h-10 text-zinc-100" />,
    title: 'Modular Layouts',
    description: 'Smart internal configurations with adjustable shelving, integrated drawers, and secret lockers.',
  },
];

/**
 * Modern features section highlighting furniture benefits.
 */
export const FeaturesSection = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo('.feature-item', {
      y: 20,
      opacity: 0,
    }, {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 85%',
      },
      y: 0,
      opacity: 1,
      stagger: 0.15,
      duration: 1,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-24">
      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <SectionTitle 
            title="Premium" 
            highlight="Home Living" 
            subtitle="Raut Steel combines generational durability with modern design to deliver furniture that protects your assets and enhances your home."
            align="left"
            className="mb-0"
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
            {features.map((feature, idx) => (
              <div key={idx} className="feature-item flex flex-col gap-5 group">
                <div className="w-16 h-16 clay-surface rounded-2xl flex items-center justify-center group-hover:-translate-y-2 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight text-zinc-100">{feature.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

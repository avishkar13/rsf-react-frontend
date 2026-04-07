import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Card, CardHeader, CardContent, CardFooter } from '../ui/Card';
import { MoveRight } from 'lucide-react';
import { Button } from '../ui/Button';

const categories = [
  {
    title: 'Premium Almirahs',
    description: 'High-security multi-point locking wardrobes with elegant finishes.',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=600&h=450&fit=crop',
    tag: 'Home Security',
  },
  {
    title: 'Designer Beds',
    description: 'Reinforced steel frames with noise-dampening engineering.',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=600&h=450&fit=crop',
    tag: 'Comfort & Style',
  },
  {
    title: 'Office Storage',
    description: 'Fire-resistant cabinets and heavy-duty filing solutions.',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=600&h=450&fit=crop',
    tag: 'Corporate',
  },
  {
    title: 'Modern Shelving',
    description: 'Modular book stacks and display units for contemporary spaces.',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=600&h=450&fit=crop',
    tag: 'Organization',
  },
];

/**
 * Grid section for furniture categories with scroll animations.
 */
export const CategoriesSection = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo('.category-card', {
      y: 30,
      opacity: 0,
    }, {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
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
        <SectionTitle 
          title="Curated" 
          highlight="Collections" 
          subtitle="Explore our range of premium steel furniture, combining high-grade durability with sophisticated modern aesthetics."
          align="center"
        />
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <Card key={idx} className="category-card p-2 group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl clay-pressed">
                <img 
                   src={cat.image} 
                   alt={cat.title} 
                   className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 clay-surface px-4 py-2 rounded-full shadow-lg">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#a1b2c3]">
                    {cat.tag}
                  </span>
                </div>
              </div>
              <CardHeader className="p-6 pb-2">
                <h3 className="text-xl font-black uppercase tracking-tighter text-zinc-100 leading-tight">{cat.title}</h3>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <p className="text-zinc-400 text-sm leading-relaxed">{cat.description}</p>
              </CardContent>
              <CardFooter className="px-6 pb-6">
                <Button variant="ghost" className="p-0 hover:bg-transparent group/btn">
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-400 group-hover/btn:text-white transition-colors">
                    Explore More
                  </span>
                  <MoveRight className="w-4 h-4 ml-2 text-zinc-500 group-hover/btn:text-white group-hover/btn:translate-x-2 transition-all" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { testimonials } from '../../lib/data';
import { Quote } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

/**
 * Modern customer testimonials section.
 */
export const TestimonialsSection = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from('.testimonial-card', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 85%',
      },
      y: 40,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: container });

  return (
    <section ref={container} className="bg-zinc-950 py-24 pb-48 overflow-hidden">
      <Container>
        <SectionTitle
          title="Industrial"
          highlight="Voices"
          subtitle="What our infrastructure partners and regional distributors say about Raut Steel's quality and reliability."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <Card key={idx} className="testimonial-card relative overflow-visible h-full bg-zinc-900 border-zinc-800">
              <div className="absolute -top-6 left-8 w-12 h-12 bg-zinc-100 flex items-center justify-center rounded-sm rotate-12 shadow-xl">
                <Quote className="text-zinc-950 fill-zinc-950 w-6 h-6" />
              </div>
              <CardContent className="pt-12 p-8">
                <p className="text-zinc-400 italic text-lg leading-relaxed mb-8">
                  "{test.text}"
                </p>
                <div>
                  <h4 className="text-white font-black uppercase tracking-widest text-sm">
                    {test.name}
                  </h4>
                  <p className="text-zinc-600 font-bold uppercase tracking-widest text-[10px] mt-1">
                    {test.company}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};

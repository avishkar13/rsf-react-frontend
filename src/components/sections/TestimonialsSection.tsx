import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Quote } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';

const testimonials = [
  {
    name: 'Aman Verma',
    company: 'Homeowner',
    text: 'The Royal Almirah from Raut Steel is the best investment for my new home. It looks incredibly stylish and the build quality is far superior to wooden wardrobes.',
  },
  {
    name: 'Dr. Priya Mehta',
    company: 'LifeCare Clinic',
    text: 'We equipped our storage room with their office cabinets. The fire-resistant coating gives us peace of mind for our critical patient records.',
  },
  {
    name: 'Suresh Iyer',
    company: 'Hostel Manager',
    text: 'Ordered 50 steel beds for our university hostel. The durability is unmatched. Not a single squeak or rust spot after 3 years of heavy use.',
  },
];

/**
 * Modern customer testimonials section.
 */
export const TestimonialsSection = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo('.testimonial-card', {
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
    <section ref={container} className="py-24 pb-48 overflow-hidden">
      <Container>
        <SectionTitle
          title="Customer"
          highlight="Voices"
          subtitle="Discover why thousands of households and offices trust Raut Steel for their storage and furniture needs."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <Card key={idx} className="testimonial-card relative overflow-visible h-full">
              <div className="absolute -top-6 left-8 w-12 h-12 clay-surface flex items-center justify-center rounded-full shadow-lg">
                <Quote className="text-[#a1b2c3] fill-[#a1b2c3] w-5 h-5" />
              </div>
              <CardContent className="pt-12 p-8 h-full flex flex-col justify-between">
                <p className="text-zinc-400 italic text-lg leading-relaxed mb-8 relative z-10">
                  "{test.text}"
                </p>
                <div>
                  <h4 className="text-zinc-800 font-black uppercase tracking-widest text-sm">
                    {test.name}
                  </h4>
                  <p className="text-[#a1b2c3] font-bold uppercase tracking-widest text-[10px] mt-1">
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

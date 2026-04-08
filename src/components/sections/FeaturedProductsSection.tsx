import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../lib/gsap';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { ProductCard } from '../ui/ProductCard';
import { products } from '../../lib/data';

/**
 * Highlights a few featured products on the homepage.
 */
export const FeaturedProductsSection = () => {
  const container = useRef<HTMLElement>(null);
  const featured = products.slice(0, 4);

  useGSAP(() => {
    gsap.fromTo('.product-card', {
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
    <section ref={container} className="relative overflow-hidden">
      <Container>
        <SectionTitle
          title="Featured"
          highlight="Designs"
          subtitle="Discover our most sought-after furniture models engineered for elegance and uncompromised security."
          align="center"
        />

        <div className="mt-10 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {featured.map((product) => (
            <div key={product.id} className="product-card">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

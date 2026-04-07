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
    gsap.from('.product-card', {
      scrollTrigger: {
        trigger: container.current,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: 'expo.out',
    });
  }, { scope: container });

  return (
    <section ref={container} className="bg-zinc-950 py-24 border-b border-zinc-900 overflow-hidden">
      <Container>
        <SectionTitle
          title="Featured"
          highlight="Products"
          subtitle="Discover our most sought-after metallurgical solutions engineered for high-performance structural integrity."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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

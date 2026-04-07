import { HeroSection } from '../../components/sections/HeroSection';
import { CategoriesSection } from '../../components/sections/CategoriesSection';
import { FeaturesSection } from '../../components/sections/FeaturesSection';
import { FeaturedProductsSection } from '../../components/sections/FeaturedProductsSection';
import { TestimonialsSection } from '../../components/sections/TestimonialsSection';
import { CTASection } from '../../components/sections/CTASection';

/**
 * Main marketing landing page for the site.
 */
const Home = () => {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturesSection />
      <FeaturedProductsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
};

export default Home;

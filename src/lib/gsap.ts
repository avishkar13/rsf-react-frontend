import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Global GSAP defaults
gsap.defaults({
  ease: 'power3.out',
  duration: 1.2,
});

export { gsap, ScrollTrigger };

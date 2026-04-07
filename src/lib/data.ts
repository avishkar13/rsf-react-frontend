export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export const products: Product[] = [
  {
    id: 'premium-royal-almirah',
    name: 'Royal Multi-Door Almirah',
    price: 32500,
    category: 'Almirahs',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format',
    description: 'A masterpiece of security and style. This premium steel almirah features a multi-point locking system, adjustable shelving, and an integrated locker unit with a sleek powder-coated finish.',
    specs: [
      { label: 'Material', value: 'Prime Cold Rolled Steel' },
      { label: 'Locking', value: '9-Point Digital Lock' },
      { label: 'Dimensions', value: '78"H x 36"W x 20"D' },
      { label: 'Warranty', value: '15 Years Anti-Rust' },
    ],
  },
  {
    id: 'majestic-queen-bed',
    name: 'Majestic Steel Queen Bed',
    price: 24900,
    category: 'Beds',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=800&auto=format',
    description: 'Engineered for comfort and durability. This queen-sized bed features a reinforced steel frame, noise-dampening joints, and a premium mahogany-finish powder coating.',
    specs: [
      { label: 'Structure', value: 'High-Gauge Hollow Pipes' },
      { label: 'Size', value: 'Queen (60" x 78")' },
      { label: 'Finish', value: 'Textured Wood-Grain' },
      { label: 'Assembly', value: 'Easy DIY / Professional' },
    ],
  },
  {
    id: 'executive-office-cabinet',
    name: 'Executive Storage Cabinet',
    price: 18500,
    category: 'Office Storage',
    image: 'https://images.unsplash.com/photo-1544070078-a212399997ad?q=80&w=800&auto=format', // Cabinet like photo
    description: 'The ultimate organization tool for modern offices. Fire-resistant steel construction with heavy-duty drawers and anti-tilt mechanism.',
    specs: [
      { label: 'Grade', value: 'Industrial Grade CRC' },
      { label: 'Drawers', value: '3 Filing / 1 Locker' },
      { label: 'Safety', value: 'Fire-Resistant Coating' },
      { label: 'Capacity', value: '80kg per drawer' },
    ],
  },
  {
    id: 'modern-steel-wardrobe',
    name: 'Modern 3-Door Wardrobe',
    price: 38000,
    category: 'Almirahs',
    image: 'https://images.unsplash.com/photo-1594488651083-023b93df6d4d?q=80&w=800&auto=format',
    description: 'Spacious and elegant 3-door wardrobe with a built-in dressing mirror. Perfect for large bedrooms seeking a contemporary steel-blue aesthetic.',
    specs: [
      { label: 'Mirror', value: 'Integrated Saint-Gobain' },
      { label: 'Hangars', value: 'Stainless Steel Rod' },
      { label: 'Shelves', value: '8 Adjustable Slots' },
      { label: 'Color', value: 'Graphite Grey / Slate' },
    ],
  },
  {
    id: 'scandinavian-bunk-bed',
    name: 'Scandinavian Dual-Sleep',
    price: 21000,
    category: 'Beds',
    image: 'https://images.unsplash.com/photo-1519961655809-34fa156820ff?q=80&w=800&auto=format',
    description: 'Space-saving bunk bed solution with integrated ladder and safety rails. Minimalist design for modern children\'s rooms.',
    specs: [
      { label: 'Load Limit', value: '120kg per tier' },
      { label: 'Safety', value: 'Rounded Corner Edges' },
      { label: 'Height', value: '68 Inches' },
      { label: 'Support', value: 'Mesh Slats for Breathability' },
    ],
  },
];

export const testimonials = [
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


import React from 'react';
import { 
  Truck, ShieldCheck, RefreshCcw, CreditCard, 
  Sparkles, Smile, Droplets, Layout, Home, Shirt, Layers, Wind, Beaker
} from 'lucide-react';
import { Product, Category, Vendor, Benefit, UserProfile, Order } from './types';

export const NAV_LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'Shop', id: 'shop' },
  { name: 'Categories', id: 'categories' },
  { name: 'Contact Us', id: 'contact' },
];

export const MOCK_USER: UserProfile = {
  id: 'u1',
  name: 'Alexander Rossi',
  email: 'a.rossi@example.design',
  phone: '+91 98765 43210',
  avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  memberSince: 'March 2024',
  tier: 'Gold'
};

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-8293',
    date: 'Oct 12, 2024',
    status: 'Delivered',
    total: 3798,
    items: [
      { id: 'p1', name: 'Premium Cotton Bed Sheet', price: 1299, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800' },
      { id: 'p4', name: 'Draaevion Track Suit Set', price: 2499, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: 'ORD-7102',
    date: 'Sep 24, 2024',
    status: 'Shipped',
    total: 1300,
    items: [
      { id: 'p2', name: 'Parachute Coconut Oil', price: 450, quantity: 2, imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800' },
      { id: 'p7', name: 'Lakme Absolute Skin Gloss', price: 650, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800' }
    ]
  }
];

export const MOCK_CATEGORIES: Category[] = [
  { 
    id: 'c1', 
    name: 'Cosmetic', 
    icon: <Sparkles className="w-6 h-6 stroke-[1.5]" />,
    imageUrl: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800',
    count: 24,
    description: 'High-quality skincare and beauty essentials for your daily glow.',
    gridSpan: 'md:col-span-2 md:row-span-2'
  },
  { 
    id: 'c2', 
    name: 'Lipstick', 
    icon: <Smile className="w-6 h-6 stroke-[1.5]" />,
    imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800',
    count: 18,
    description: 'Vibrant shades and long-lasting formulas for every occasion.'
  },
  { 
    id: 'c3', 
    name: 'Oil', 
    icon: <Droplets className="w-6 h-6 stroke-[1.5]" />,
    imageUrl: 'https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28?auto=format&fit=crop&q=80&w=800',
    count: 15,
    description: 'Nourishing oils for healthy, shiny, and strong hair.'
  },
  { 
    id: 'c4', 
    name: 'Bed Sheet', 
    icon: <Home className="w-6 h-6 stroke-[1.5]" />,
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    count: 32,
    description: 'Premium cotton sheets for a restful and luxurious sleep.',
    gridSpan: 'md:col-span-2'
  },
  { 
    id: 'c5', 
    name: 'Shirts', 
    icon: <Shirt className="w-6 h-6 stroke-[1.5]" />,
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    count: 10,
    description: 'Classic and modern shirts for any setting.'
  },
  { 
    id: 'c6', 
    name: 'Jackets', 
    icon: <Wind className="w-6 h-6 stroke-[1.5]" />,
    imageUrl: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800',
    count: 8,
    description: 'Protective and stylish outerwear for all seasons.'
  },
  { 
    id: 'c7', 
    name: 'Track Suit', 
    icon: <Layers className="w-6 h-6 stroke-[1.5]" />,
    imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=800',
    count: 12,
    description: 'High-performance athletic wear for your active life.'
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Cotton Bed Sheet',
    price: 1299,
    originalPrice: 1599,
    discount: 20,
    category: 'Bed Sheet',
    brand: 'StepBrand',
    rating: 4.8,
    isNew: true,
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Experience unparalleled luxury with our 400-thread count long-staple cotton bed sheets. Breathable, durable, and getting softer with every wash.',
    specs: {
      'Material': '100% Long-Staple Cotton',
      'Thread Count': '400 TC',
      'Size': 'King (274 x 274 cm)',
      'Care': 'Machine wash cold, tumble dry low'
    }
  },
  {
    id: 'p2',
    name: 'Parachute Coconut Oil',
    price: 450,
    originalPrice: 460,
    discount: 2,
    category: 'Oil',
    brand: 'Parachute',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1624552184280-9e9631bbeee9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1546460716-43e717808381?auto=format&fit=crop&q=80&w=800'
    ],
    description: '100% Pure Coconut Oil, made from the finest hand-picked coconuts. Naturally processed to retain goodness and fresh aroma.',
    specs: {
      'Type': 'Pure Virgin Coconut Oil',
      'Processing': 'Cold Pressed',
      'Volume': '500ml',
      'Expiry': '24 Months from MFG'
    }
  },
  {
    id: 'p3',
    name: 'Draaevion Round Neck Tshirt',
    price: 899,
    category: 'Shirts',
    brand: 'ARH Trends',
    rating: 4.5,
    isNew: true,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'A modern essential. Our signature round-neck tee is crafted from heavyweight organic cotton with a structured silhouette.',
    specs: {
      'Material': '100% Organic Cotton',
      'Weight': '220 GSM',
      'Fit': 'Regular Structured',
      'Origin': 'Made in India'
    }
  },
  {
    id: 'p4',
    name: 'Draaevion Track Suit Set',
    price: 2499,
    originalPrice: 3125,
    discount: 20,
    category: 'Track Suit',
    brand: 'ARH Trends',
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=2000'
    ],
    description: 'Engineered for performance and style. This two-piece set features moisture-wicking fabric and an ergonomic design for maximum mobility.',
    specs: {
      'Material': 'Tech-Poly Blend',
      'Stretch': '4-Way Performance',
      'Pieces': 'Jacket & Trousers',
      'Features': 'Hidden zip pockets'
    }
  },
  {
    id: 'p5',
    name: 'Classic Urban Hoodie',
    price: 1899,
    category: 'Hoodies',
    brand: 'ARH Trends',
    rating: 5.0,
    isNew: true,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1532453288672-3a27e9be4efd?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Your new favorite layer. Thick, French-Terry fleece provides unmatched warmth and a premium hand-feel.',
    specs: {
      'Material': 'French Terry Cotton',
      'Inner': 'Brushed Fleece',
      'Weight': '380 GSM',
      'Hood': 'Double-layered'
    }
  },
  {
    id: 'p6',
    name: 'Weather-Proof Winter Jacket',
    price: 3500,
    originalPrice: 4375,
    discount: 20,
    category: 'Jackets',
    brand: 'StepBrand',
    rating: 4.2,
    imageUrl: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544923246-77307dd654ca?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Designed for the elements. Features a water-resistant outer shell and high-loft synthetic insulation to keep you dry and warm.',
    specs: {
      'Shell': 'Reinforced Nylon',
      'Filling': 'Synthetic Down',
      'Rating': '-10°C Certified',
      'Pockets': '6 Multi-functional'
    }
  },
  {
    id: 'p7',
    name: 'Lakme Absolute Skin Gloss',
    price: 650,
    category: 'Cosmetic',
    brand: 'Lakme',
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Unlock your inner radiance. This lightweight serum delivers an instant dewiness and 24-hour hydration lock.',
    specs: {
      'Skin Type': 'All Skin Types',
      'Finish': 'Dewy Gloss',
      'Volume': '30ml',
      'Paraben Free': 'Yes'
    }
  },
  {
    id: 'p8',
    name: 'Casual Oxford Shirt',
    price: 1499,
    category: 'Shirts',
    brand: 'StepBrand',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1621072156002-e2fcced0b170?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1588359410707-1605e5d956f2?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'The quintessential smart-casual piece. Button-down collar and signature heavy Oxford weave for a timeless look.',
    specs: {
      'Material': '100% Pima Cotton',
      'Weave': 'Traditional Oxford',
      'Collar': 'Button-Down',
      'Cuffs': 'Adjustable Mitred'
    }
  }
];

export const MOCK_BRANDS = [
  { id: 'b1', name: 'ARH Trends', logo: 'ARH' },
  { id: 'b2', name: 'Lakme', logo: 'LAKME' },
  { id: 'b3', name: 'Parachute', logo: 'PARA' },
  { id: 'b4', name: 'StepBrand', logo: 'STEP' }
];

export const MOCK_VENDORS: Vendor[] = [
  { id: 'v1', name: 'I VIBE TECH', productCount: 0 },
  { id: 'v2', name: 'akcoda', productCount: 3 },
  { id: 'v3', name: 'Ak Store', productCount: 0 },
  { id: 'v4', name: 'akstore', productCount: 0 },
  { id: 'v5', name: 'clothing house', productCount: 1 },
];

export const MOCK_BENEFITS: Benefit[] = [
  {
    id: 'b1',
    title: 'Free Shipping',
    description: 'On all orders across India.',
    icon: <Truck className="w-6 h-6 stroke-[1.5]" />
  },
  {
    id: 'b2',
    title: 'Secure Checkout',
    description: 'Safe and encrypted transactions.',
    icon: <ShieldCheck className="w-6 h-6 stroke-[1.5]" />
  },
  {
    id: 'b3',
    title: 'Easy Returns',
    description: 'Flexible refund and returns policy.',
    icon: <RefreshCcw className="w-6 h-6 stroke-[1.5]" />
  },
  {
    id: 'b4',
    title: 'Safe Payments',
    description: 'Multiple verified payment methods.',
    icon: <CreditCard className="w-6 h-6 stroke-[1.5]" />
  }
];

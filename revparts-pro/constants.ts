
import { Product } from './types';

export const CATEGORIES = [
  'All',
  'Engine Blocks',
  'Pistons & Rings',
  'Turbochargers',
  'Gaskets & Seals',
  'Performance Kits'
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Precision Forged Piston Set',
    category: 'Pistons & Rings',
    price: 549.99,
    description: 'High-compression forged aluminum pistons for race applications.',
    image: 'https://images.unsplash.com/photo-1590216719875-9c5950a7c45d?auto=format&fit=crop&q=80&w=400',
    stock: 12,
    specs: { material: 'Aluminum 2618', compression: '10.5:1' }
  },
  {
    id: '2',
    name: 'Garrett G-Series Turbocharger',
    category: 'Turbochargers',
    price: 1899.00,
    description: 'Next generation aero turbocharger with ceramic ball bearings.',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400',
    stock: 5,
    specs: { turbine: 'G25-550', cooling: 'Water & Oil' }
  },
  {
    id: '3',
    name: 'Billet Steel Connecting Rods',
    category: 'Engine Blocks',
    price: 720.00,
    description: 'H-Beam design billet steel rods for extreme horsepower stability.',
    image: 'https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&q=80&w=400',
    stock: 8,
    specs: { bolts: 'ARP 2000', length: '144mm' }
  },
  {
    id: '4',
    name: 'Graphite Head Gasket',
    category: 'Gaskets & Seals',
    price: 85.50,
    description: 'Multi-layer steel (MLS) head gasket with specialized coating.',
    image: 'https://images.unsplash.com/photo-1597404294360-fedeca046ce2?auto=format&fit=crop&q=80&w=400',
    stock: 45,
    specs: { thickness: '0.040"', layers: '3' }
  },
  {
    id: '5',
    name: 'Full Overhaul Gasket Kit',
    category: 'Gaskets & Seals',
    price: 210.00,
    description: 'Complete set of seals and gaskets for a full engine rebuild.',
    image: 'https://images.unsplash.com/photo-1517524206127-48bbd36224d9?auto=format&fit=crop&q=80&w=400',
    stock: 15,
    specs: { compatibility: 'Universal V8', contents: '32 pieces' }
  }
];

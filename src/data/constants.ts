import { ProjectType, AIProvider, SourcePlatform } from '../types';

export const PROJECT_TYPES: ProjectType[] = [
  '3D Website',
  '2D Website',
  'Static Website',
  'E-Commerce',
  'Mobile App',
  'Software / SaaS',
];

export const BUSINESS_SECTORS: string[] = [
  'Real Estate & Architecture',
  'Jewelry & Luxury Watches',
  'Clothing & Fashion Apparel',
  'Dental & Healthcare Clinics',
  'Restaurants, Cafes & Hospitality',
  'Electronics & Gadgets',
  'Construction & Civil Engineering',
  'Solar Energy & Renewables',
  'Interior Design & Home Decor',
  'Fitness, Gym & Wellness',
  'Education & Online Courses',
  'Digital Marketing & Agencies',
  'Beauty, Salon & Cosmetics',
  'Automotive & Car Showrooms',
  'Travel, Tourism & Resorts',
  'Photography & Film Production',
  'Legal & Law Firms',
  'Finance, Fintech & Accounting',
  'Logistics, Transport & Cargo',
  'Manufacturing & Industrial',
  'Agriculture & Agritech',
  'Event Management & Weddings',
  'E-Commerce & Dropshipping',
  'SaaS & Tech Startups',
  'Food Delivery & Bakery',
  'Furniture & Woodworking',
  'Pet Care & Veterinary',
  'Sports & Outdoor Gear',
  'Art, Design & Portfolios',
  'NGOs & Social Causes',
];

export const TYPE_BADGE_STYLES: Record<ProjectType, string> = {
  '3D Website': 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
  '2D Website': 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  'Static Website': 'bg-zinc-500/15 text-zinc-300 border-zinc-400/25',
  'E-Commerce': 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  'Mobile App': 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/30',
  'Software / SaaS': 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
};

export const AI_PROVIDER_META: Record<
  AIProvider,
  { name: string; model: string; badge: string; dot: string }
> = {
  gemini: {
    name: 'Gemini AI',
    model: 'Gemini 2.5 Flash',
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
    dot: 'bg-cyan-400',
  },
  meta: {
    name: 'Meta AI',
    model: 'Llama 3.2 Vision',
    badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/25',
    dot: 'bg-indigo-400',
  },
  openai: {
    name: 'OpenAI GPT',
    model: 'GPT-4o Vision',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
    dot: 'bg-emerald-400',
  },
};

export const SOURCE_PLATFORM_META: Record<
  SourcePlatform,
  { label: string; shortLabel: string; color: string }
> = {
  youtube: { label: 'YouTube', shortLabel: 'YT', color: 'text-red-400' },
  instagram: { label: 'Instagram', shortLabel: 'IG', color: 'text-pink-400' },
  facebook: { label: 'Facebook', shortLabel: 'FB', color: 'text-blue-400' },
  upload: { label: 'Video File', shortLabel: 'FILE', color: 'text-cyan-400' },
};

export const EMPTY_FIREBASE_CONFIG = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

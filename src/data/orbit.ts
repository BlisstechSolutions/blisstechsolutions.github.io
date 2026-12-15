import type { ImageMetadata } from 'astro';

import orbitGoImg from '../assets/images/orbit/orbit-go.svg';
import orbitMoveImg from '../assets/images/orbit/orbit-move.svg';
import orbitTradeImg from '../assets/images/orbit/orbit-trade.svg';
import orbitCareImg from '../assets/images/orbit/orbit-care.svg';

export type OrbitAccent = 'teal' | 'blue' | 'amber' | 'green' | 'purple';

export interface OrbitAccentStyles {
  bar: string;
  badge: string;
  softBg: string;
  border: string;
  text: string;
  dot: string;
  ring: string;
}

export const ORBIT_ACCENT_STYLES: Record<OrbitAccent, OrbitAccentStyles> = {
  teal: {
    bar: 'bg-brand-teal',
    badge: 'bg-teal-50 text-teal-800 ring-1 ring-teal-200',
    softBg: 'bg-teal-50/70',
    border: 'border-teal-200/80',
    text: 'text-teal-700',
    dot: 'bg-brand-teal',
    ring: 'ring-teal-500/30',
  },
  blue: {
    bar: 'bg-blue-600',
    badge: 'bg-blue-50 text-blue-800 ring-1 ring-blue-200',
    softBg: 'bg-blue-50/70',
    border: 'border-blue-200/80',
    text: 'text-blue-700',
    dot: 'bg-blue-600',
    ring: 'ring-blue-500/30',
  },
  amber: {
    bar: 'bg-amber-500',
    badge: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200',
    softBg: 'bg-amber-50/70',
    border: 'border-amber-200/80',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
    ring: 'ring-amber-500/30',
  },
  green: {
    bar: 'bg-emerald-600',
    badge: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200',
    softBg: 'bg-emerald-50/70',
    border: 'border-emerald-200/80',
    text: 'text-emerald-700',
    dot: 'bg-emerald-600',
    ring: 'ring-emerald-500/30',
  },
  purple: {
    bar: 'bg-violet-600',
    badge: 'bg-violet-50 text-violet-800 ring-1 ring-violet-200',
    softBg: 'bg-violet-50/70',
    border: 'border-violet-200/80',
    text: 'text-violet-700',
    dot: 'bg-violet-600',
    ring: 'ring-violet-500/30',
  },
};

export interface OrbitSolution {
  id: 'orbit-go' | 'orbit-move' | 'orbit-trade' | 'orbit-care';
  queryKey: 'go' | 'move' | 'trade' | 'care';
  name: string;
  shortTagline: string;
  group: 'operations' | 'commerce';
  capabilities: string[];
  roleConnection: string;
  accent: OrbitAccent;
  image: ImageMetadata;
  imageAlt: string;
}

export interface OrbitSolutionGroup {
  id: string;
  heading: string;
  subheading: string;
  groupKey: 'operations' | 'commerce';
  surface: 'slate' | 'white';
}

export interface OrbitApp {
  id: 'myorbit' | 'orbit-go-app' | 'orbit-biz' | 'orbit-admin';
  name: string;
  audience: string;
  workflows: string[];
  accent: OrbitAccent;
}

export interface OrbitJourneyStage {
  id: string;
  step: string;
  label: string;
  summary: string;
  solutions: string[];
  apps: string[];
}

export interface OrbitIntegration {
  id: string;
  name: string;
  position: 'left' | 'right';
  accent: OrbitAccent;
}

export interface OrbitBenefit {
  label: string;
  accent: OrbitAccent;
}

export const ORBIT_OVERVIEW = {
  name: 'ORBIT',
  fullTitle: 'ORBIT — Connected Business Ecosystem',
  tagline: 'Simplify operations. Connect people. Grow.',
  subtitle: 'Digital solutions for services, logistics, distribution and after-sales.',
  platformHeading: 'Four solutions. One connected platform.',
  platformSubheading: "Choose the tools that fit your business—and expand when you're ready.",
  modularCallout: 'Start with one business need. Add other ORBIT solutions as your operations grow.',
} as const;

export const ORBIT_SOLUTIONS: OrbitSolution[] = [
  {
    id: 'orbit-go',
    queryKey: 'go',
    name: 'ORBIT Go',
    shortTagline: 'Service bookings & field operations',
    group: 'operations',
    capabilities: ['Bookings', 'Scheduling', 'Job allocation', 'Service teams'],
    roleConnection: 'Connected with MyOrbit for customer bookings and ORBIT Go for service providers.',
    accent: 'teal',
    image: orbitGoImg,
    imageAlt: 'ORBIT Go interface illustrating service bookings, scheduling, and job allocation',
  },
  {
    id: 'orbit-move',
    queryKey: 'move',
    name: 'ORBIT Move',
    shortTagline: 'Shipments, hubs & delivery',
    group: 'operations',
    capabilities: ['Shipments', 'Hubs', 'Line-haul', 'Pickup & delivery'],
    roleConnection: 'Coordinates pickup, hub routing, line-haul transit, and final delivery tracking.',
    accent: 'blue',
    image: orbitMoveImg,
    imageAlt: 'ORBIT Move interface illustrating shipments, hubs, line-haul, and pickup and delivery',
  },
  {
    id: 'orbit-trade',
    queryKey: 'trade',
    name: 'ORBIT Trade',
    shortTagline: 'Distributors, dealers & orders',
    group: 'commerce',
    capabilities: ['Dealer network', 'Product catalogue', 'Orders', 'Returns'],
    roleConnection: 'Connects distributors and dealers with ORBIT Biz for shopkeeper stock and orders.',
    accent: 'amber',
    image: orbitTradeImg,
    imageAlt: 'ORBIT Trade interface illustrating dealer network, product catalogue, orders, and returns',
  },
  {
    id: 'orbit-care',
    queryKey: 'care',
    name: 'ORBIT Care',
    shortTagline: 'Warranty & after-sales',
    group: 'commerce',
    capabilities: ['Warranty registration', 'Claims', 'Service history'],
    roleConnection: 'Supports customers after the sale with connected warranty registration and service history.',
    accent: 'green',
    image: orbitCareImg,
    imageAlt: 'ORBIT Care interface illustrating warranty registration, claims, and service history',
  },
];

export const ORBIT_SOLUTION_GROUPS: OrbitSolutionGroup[] = [
  {
    id: 'operations-solutions',
    heading: 'Run services. Move shipments.',
    subheading: 'Two focused solutions for everyday operations.',
    groupKey: 'operations',
    surface: 'slate',
  },
  {
    id: 'commerce-solutions',
    heading: 'Connect your channel. Support every product.',
    subheading: 'For businesses that sell products and support customers after the sale.',
    groupKey: 'commerce',
    surface: 'white',
  },
];

export const ORBIT_APPS: OrbitApp[] = [
  {
    id: 'myorbit',
    name: 'MyOrbit',
    audience: 'For customers',
    workflows: ['Discover', 'Book', 'Order', 'Track'],
    accent: 'blue',
  },
  {
    id: 'orbit-go-app',
    name: 'ORBIT Go',
    audience: 'For service providers',
    workflows: ['Accept jobs', 'Schedule', 'Complete'],
    accent: 'teal',
  },
  {
    id: 'orbit-biz',
    name: 'ORBIT Biz',
    audience: 'For shopkeepers',
    workflows: ['Products', 'Stock', 'Sales', 'Orders'],
    accent: 'amber',
  },
  {
    id: 'orbit-admin',
    name: 'ORBIT Admin',
    audience: 'For managers',
    workflows: ['Users', 'Operations', 'Reports'],
    accent: 'purple',
  },
];

export const ORBIT_JOURNEY_STAGES: OrbitJourneyStage[] = [
  {
    id: 'customer',
    step: '01',
    label: 'CUSTOMER',
    summary: 'Customers discover offerings, book services, place orders, and track progress.',
    solutions: ['ORBIT Go', 'ORBIT Trade', 'ORBIT Care'],
    apps: ['MyOrbit'],
  },
  {
    id: 'business',
    step: '02',
    label: 'BUSINESS',
    summary: 'Shopkeepers, dealers, and distributors manage products, stock, sales, and orders.',
    solutions: ['ORBIT Trade'],
    apps: ['ORBIT Biz', 'ORBIT Admin'],
  },
  {
    id: 'operations',
    step: '03',
    label: 'OPERATIONS',
    summary: 'Managers and service teams coordinate bookings, scheduling, and job allocation.',
    solutions: ['ORBIT Go'],
    apps: ['ORBIT Go (Provider App)', 'ORBIT Admin'],
  },
  {
    id: 'delivery',
    step: '04',
    label: 'DELIVERY',
    summary: 'Shipments move cleanly across pickup, hubs, line-haul, and final delivery.',
    solutions: ['ORBIT Move'],
    apps: ['ORBIT Admin', 'MyOrbit'],
  },
  {
    id: 'after-sales',
    step: '05',
    label: 'AFTER-SALES',
    summary: 'Post-sale support covers warranty registration, claims, and service history.',
    solutions: ['ORBIT Care'],
    apps: ['MyOrbit', 'ORBIT Admin'],
  },
];

export const ORBIT_INTEGRATIONS: OrbitIntegration[] = [
  { id: 'accounting', name: 'Accounting', position: 'left', accent: 'blue' },
  { id: 'erp-operations', name: 'ERP / Operations', position: 'left', accent: 'amber' },
  { id: 'website-pos', name: 'Website / POS', position: 'right', accent: 'teal' },
  { id: 'payments-alerts', name: 'Payments & Alerts', position: 'right', accent: 'green' },
];

export const ORBIT_BENEFITS: OrbitBenefit[] = [
  { label: 'Less double entry', accent: 'blue' },
  { label: 'Clearer status', accent: 'teal' },
  { label: 'Faster follow-up', accent: 'amber' },
  { label: 'Better visibility', accent: 'green' },
];

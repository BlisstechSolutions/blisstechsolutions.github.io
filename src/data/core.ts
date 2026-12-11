import type { ImageMetadata } from 'astro';

import serviceAppDevImg from '../assets/images/service-app-dev.webp';
import serviceWebDevImg from '../assets/images/service-web-dev.webp';
import serviceUxWireframingImg from '../assets/images/service-ux-wireframing.webp';
import serviceItConsultingImg from '../assets/images/service-it-consulting.webp';
import serviceDesignPrototypingImg from '../assets/images/service-design-prototyping.webp';
import serviceGraphicDesignImg from '../assets/images/service-graphic-design.webp';

import foundationServerIcon from '../assets/images/foundation-icon-server.png';
import foundationSslIcon from '../assets/images/foundation-icon-ssl.png';
import foundationUptimeIcon from '../assets/images/foundation-icon-uptime.png';
import foundationSecurityIcon from '../assets/images/foundation-icon-security.png';

import growthAiIcon from '../assets/images/growth-icon-ai.png';
import growthEcommerceIcon from '../assets/images/growth-icon-ecommerce.png';

import servoji1Img from '../assets/images/servoji-1.webp';
import servoji2Img from '../assets/images/servoji-2.webp';
import blissmeeting1Img from '../assets/images/blissmeeting-1.webp';
import blissmeeting2Img from '../assets/images/blissmeeting-2.webp';

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  image: ImageMetadata;
  imageAlt: string;
}

export interface InfrastructurePillar {
  title: string;
  description: string;
  icon: ImageMetadata;
  iconAlt: string;
}

export interface GrowthItem {
  title: string;
  icon: ImageMetadata;
  iconAlt: string;
  points: string[];
}

export interface FlagshipProduct {
  id: string;
  name: string;
  badge: string;
  url: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  accentColor: 'teal' | 'orange';
  images: [
    { src: ImageMetadata; alt: string },
    { src: ImageMetadata; alt: string },
  ];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface CoreValue {
  tag: string;
  description: string;
  accent: 'orange' | 'teal';
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'app-development',
    title: 'App Development',
    summary:
      'Cross-platform and native mobile applications engineered for reliability, clean UX, and seamless backend integration.',
    highlights: [
      'Android & iOS mobile experiences',
      'Offline-ready & low-bandwidth architecture',
      'Secure API & cloud backend integration',
    ],
    image: serviceAppDevImg,
    imageAlt: 'Mobile application development illustration showing a smartphone interface',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    summary:
      'Fast, SEO-first websites and scalable web applications built with modern frameworks and maintainable code.',
    highlights: [
      'Responsive static & full-stack web apps',
      'Core Web Vitals & SEO optimization',
      'Clean, accessible semantic markup',
    ],
    image: serviceWebDevImg,
    imageAlt: 'Web development workspace displaying modern browser interfaces',
  },
  {
    id: 'ux-wireframing',
    title: 'UX Wireframing',
    summary:
      'Structured user flows and low-fidelity wireframes that validate product logic early and prevent costly rework.',
    highlights: [
      'Information architecture & user journeys',
      'Rapid iteration before visual polish',
      'Usability-first layout planning',
    ],
    image: serviceUxWireframingImg,
    imageAlt: 'UX wireframing sketches and user journey flow diagrams',
  },
  {
    id: 'it-consulting',
    title: 'IT Consulting',
    summary:
      'Pragmatic technology guidance for founders and growing teams—from stack selection to infrastructure scaling.',
    highlights: [
      'Architecture reviews & tech roadmaps',
      'Build-vs-buy & cost optimization',
      'Security & reliability audits',
    ],
    image: serviceItConsultingImg,
    imageAlt: 'Technology consulting session aligning business and engineering goals',
  },
  {
    id: 'design-prototyping',
    title: 'Design and Prototyping',
    summary:
      'Interactive high-fidelity prototypes and cohesive design systems ready for engineering handoff and user testing.',
    highlights: [
      'Clickable stakeholder prototypes',
      'Reusable component libraries & tokens',
      'Mobile-first responsive design specs',
    ],
    image: serviceDesignPrototypingImg,
    imageAlt: 'Interactive UI design and digital product prototyping studio',
  },
  {
    id: 'graphic-designing',
    title: 'Graphic Designing',
    summary:
      'Distinctive brand visuals, marketing collateral, and product graphics that communicate clearly across every channel.',
    highlights: [
      'Brand identity & visual guidelines',
      'Product & social media creatives',
      'Clean typography & illustration systems',
    ],
    image: serviceGraphicDesignImg,
    imageAlt: 'Graphic design studio showcase with brand visuals and typography',
  },
];

export const INFRASTRUCTURE_PILLARS: InfrastructurePillar[] = [
  {
    title: 'Managed Server Infrastructure',
    description:
      'Experience reliable and optimized performance with our fully managed server infrastructure. We handle all aspects of server setup, configuration, and maintenance—ensuring your systems run smoothly, securely, and efficiently at all times.',
    icon: foundationServerIcon,
    iconAlt: 'Managed server infrastructure icon',
  },
  {
    title: 'SSL & Custom Domain Setup',
    description:
      'Build trust and enhance your brand identity with our SSL and custom domain setup services. We secure your website with industry-standard encryption and configure your custom domain for a professional, branded online presence.',
    icon: foundationSslIcon,
    iconAlt: 'SSL encryption and custom domain icon',
  },
  {
    title: '24/7 Uptime Monitoring & Maintenance',
    description:
      'Stay online around the clock with continuous uptime monitoring and proactive maintenance. Our team ensures minimal downtime and immediate response to any issues, keeping your services running without interruption.',
    icon: foundationUptimeIcon,
    iconAlt: '24/7 uptime monitoring icon',
  },
  {
    title: 'Security Patches & Updates',
    description:
      'Protect your systems from vulnerabilities with regular security patches and updates. We stay ahead of emerging threats by applying the latest protections and maintaining a secure, compliant environment.',
    icon: foundationSecurityIcon,
    iconAlt: 'Security patches and protection icon',
  },
];

export const GROWTH_SERVICES: GrowthItem[] = [
  {
    title: 'UI/UX with AI',
    icon: growthAiIcon,
    iconAlt: 'AI-assisted UI/UX optimization icon',
    points: [
      'AI-Assisted Wireframe Analysis',
      'Conversion-Optimized Copywriting',
      'Responsive Design Adaptation',
      'User Flow & Usability Audits',
    ],
  },
  {
    title: 'Ecommerce Tech Help',
    icon: growthEcommerceIcon,
    iconAlt: 'Ecommerce technology optimization icon',
    points: [
      'Shopify & WooCommerce Customization',
      'Seamless Checkout Flow Optimization',
      'Payment Gateway Integrations',
      'Performance & Speed Boosts',
    ],
  },
];

export const MAINTENANCE_POINTS = [
  'Front-end (JS, HTML, CSS) Debugging',
  'Application Patching & Upgrades',
  'CI/CD Pipeline Setup (FTP, Firebase, Netlify, GitHub Actions)',
  'Cross-Browser Compatibility Checks',
];

export const FLAGSHIP_PRODUCTS: FlagshipProduct[] = [
  {
    id: 'servoji',
    name: 'Servoji',
    badge: 'Smart Protocol Platform',
    url: 'https://servoji.com/',
    shortDescription:
      'Servoji is a smart protocol system starting with car cleaning, enabling service partners to follow structured, time-bound processes and ensure consistent quality.',
    longDescription:
      'Designed with everyday convenience in mind, Servoji operates right within residential communities to deliver trusted, on-demand car care at your doorstep—pairing structured field checklists with transparent service tracking.',
    highlights: [
      'Structured, time-bound partner service protocols',
      'Built for residential communities & doorstep car care',
      'Consistent quality verification for every job',
    ],
    accentColor: 'teal',
    images: [
      { src: servoji1Img, alt: 'Servoji mobile app screen showing doorstep car care booking' },
      { src: servoji2Img, alt: 'Servoji service partner checklist and protocol tracking screen' },
    ],
  },
  {
    id: 'blissmeeting',
    name: 'BlissMeeting',
    badge: 'Fallback-First Video & Comms',
    url: 'https://blissmeeting.com/',
    shortDescription:
      'A fallback-first video platform that seamlessly switches between devices during connection drops. Ideal for hybrid teams, freelancers, and low-bandwidth zones.',
    longDescription:
      'BlissMeeting is our fallback-first communication platform built to keep conversations flowing effortlessly. Whether you are on mobile or web, you can switch devices mid-call without missing a beat.',
    highlights: [
      'Instant device handoff across mobile and web',
      'Resilient performance in low-bandwidth environments',
      'Built for hybrid teams, educators, and freelancers',
    ],
    accentColor: 'orange',
    images: [
      { src: blissmeeting1Img, alt: 'BlissMeeting video meeting interface on mobile' },
      { src: blissmeeting2Img, alt: 'BlissMeeting seamless device switch and fallback screen' },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Dr. Anand Kumar',
    role: 'Founder, HealthTech Innovations',
    quote:
      'Blisstech Solutions transformed our outdated platform into a lean, efficient powerhouse. Their dedication to practical, high-value tech is unmatched!',
    rating: 5,
  },
  {
    name: 'Ms. Priya Sharma',
    role: 'Creative Director, Digital Art Collective',
    quote:
      'Their UI/UX insights powered by AI were a game-changer for our app’s user engagement. Truly ahead of the curve.',
    rating: 5,
  },
  {
    name: 'Mr. Piyush Yadav',
    role: 'Sr. Engineer',
    quote:
      'Working with Blisstech Solutions was a game-changer. They modernized our entire system with precision and purpose.',
    rating: 5,
  },
  {
    name: 'Ms. Anjali Sharma',
    role: 'Product Designer',
    quote:
      'Their attention to detail and user-first mindset completely transformed the product experience.',
    rating: 5,
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    tag: 'TEAMWORK',
    description:
      'At Blisstech Solutions, we believe great products are built together. We foster a culture where every voice matters.',
    accent: 'orange',
  },
  {
    tag: 'INNOVATION',
    description:
      'We never stop exploring. Blisstech thrives on pushing boundaries and adopting modern technologies.',
    accent: 'orange',
  },
  {
    tag: 'GOALS',
    description:
      'We believe in purpose-driven work—turning bold ideas into measurable, real-world results.',
    accent: 'orange',
  },
  {
    tag: 'HONESTY',
    description:
      'Integrity is at the heart of everything we do. We build lasting trust through transparency.',
    accent: 'teal',
  },
  {
    tag: 'QUALITY',
    description:
      'From design to deployment, we uphold the highest benchmarks of reliability and performance.',
    accent: 'teal',
  },
  {
    tag: 'CUSTOMERS',
    description:
      'Our customers are our biggest priority. We build long-lasting relationships anchored in value.',
    accent: 'teal',
  },
];

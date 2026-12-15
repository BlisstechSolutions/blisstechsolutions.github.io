import type { ImageMetadata } from 'astro';

import feedBlissmeetingImg from '../assets/images/feed-blissmeeting.webp';
import feedHeroImg from '../assets/images/feed-hero-illustration.webp';
import authorShaliniImg from '../assets/images/author-shalini.webp';
import authorSuyogyaImg from '../assets/images/author-suyogya.webp';

export type FeedCategory = 'Product Updates' | 'Company News' | 'Partnerships';

export interface FeedSection {
  heading: string;
  body: string;
}

export interface FeedArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: FeedCategory;
  badge: string;
  author: {
    name: string;
    role: string;
    avatar: ImageMetadata;
  };
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  coverImage: ImageMetadata;
  coverAlt: string;
  tags: string[];
  highlights: string[];
  sections: FeedSection[];
  externalUrl?: {
    label: string;
    href: string;
  };
}

export const FEED_CATEGORIES: Array<'All News' | FeedCategory> = [
  'All News',
  'Product Updates',
  'Company News',
  'Partnerships',
];

export const FEED_ARTICLES: FeedArticle[] = [
  {
    slug: 'blissmeeting-smart-meetings-better-decisions',
    title: 'BlissMeeting — Smart Meetings, Better Decisions',
    excerpt:
      'BlissMeeting helps teams schedule faster, collaborate in real time, and turn discussions into clear action steps — all in one organized workspace. Stay aligned, stay productive, and make every meeting count.',
    category: 'Product Updates',
    badge: 'PRODUCT',
    author: {
      name: 'Shalini Saxena',
      role: 'Founder',
      avatar: authorShaliniImg,
    },
    publishedAt: 'Nov 01, 2025',
    publishedIso: '2025-11-01',
    readTime: '3 min read',
    coverImage: feedBlissmeetingImg,
    coverAlt: 'BlissMeeting smart meetings and real-time collaboration platform banner',
    tags: ['AI', 'Product Launch', 'Innovation'],
    highlights: [
      'Fallback-first architecture that switches seamlessly between mobile and web during network drops.',
      'Structured scheduling and real-time collaboration built for distributed and hybrid teams.',
      'Clear post-meeting action steps so discussions convert directly into measurable execution.',
    ],
    sections: [
      {
        heading: 'Built for Resilient, Uninterrupted Collaboration',
        body: 'Distributed teams, freelancers, and field operators often work across unpredictable networks. BlissMeeting was engineered with a fallback-first approach so participants can transition smoothly between devices and connection qualities without losing context or momentum.',
      },
      {
        heading: 'Turning Conversations into Action',
        body: 'Great meetings do not end when the call closes. BlissMeeting pairs fast scheduling with an organized workspace designed to capture decisions, align stakeholders, and keep every team member focused on what comes next.',
      },
      {
        heading: 'Part of the Blisstech Product Ecosystem',
        body: 'Developed in-house by Blisstech Solutions Pvt. Ltd., BlissMeeting reflects our commitment to building lean, practical software products that remove everyday friction for modern businesses.',
      },
    ],
    externalUrl: {
      label: 'Explore BlissMeeting',
      href: 'https://blissmeeting.com/',
    },
  },
  {
    slug: 'introducing-blisstech-lab-r-and-d-sandbox',
    title: 'Introducing Blisstech Lab — Where Products Are Tested Before They Scale',
    excerpt:
      'Blisstech Lab is our dedicated R&D and prototyping hub where ideas like BlissMeeting are incubated, stress-tested under real-world constraints, and refined into scalable software.',
    category: 'Company News',
    badge: 'LAB',
    author: {
      name: 'Suyogya Bansal',
      role: 'CSO',
      avatar: authorSuyogyaImg,
    },
    publishedAt: 'Dec 15, 2026',
    publishedIso: '2026-12-15',
    readTime: '4 min read',
    coverImage: feedHeroImg,
    coverAlt: 'Blisstech Lab research, prototyping, and product incubation illustration',
    tags: ['Blisstech Lab', 'R&D', 'BlissMeeting'],
    highlights: [
      'Dedicated sandbox for AI-assisted UX tooling, resilient communication layers, and lean MVP blueprints.',
      'Home to the early-stage engineering that produced BlissMeeting, our fallback-first video platform.',
      'Open to early adopters and founders looking to co-build and validate prototypes fast.',
    ],
    sections: [
      {
        heading: 'Bridging Client Engineering and Homegrown SaaS',
        body: 'Across web, mobile, and infrastructure engagements, our team repeatedly encounters the same bottlenecks—unreliable networks, slow prototype validation, and repetitive launch boilerplate. Blisstech Lab turns those recurring engineering lessons into focused experiments.',
      },
      {
        heading: 'From Lab Prototype to BlissMeeting',
        body: 'BlissMeeting began inside our R&D track as a fallback-first communication experiment designed to keep meetings alive across device switches and unstable connections. Today it operates as our flagship collaboration platform—and serves as the blueprint for how future Lab initiatives graduate.',
      },
      {
        heading: 'Explore Active Experiments & Interactive Tools',
        body: 'Visitors can now explore active R&D tracks, inspect our tech readiness estimator, and request early access to upcoming prototypes directly inside Blisstech Lab.',
      },
    ],
    externalUrl: {
      label: 'Explore Blisstech Lab',
      href: '/lab',
    },
  },
];

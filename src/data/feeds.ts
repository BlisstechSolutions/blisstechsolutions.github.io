import type { ImageMetadata } from 'astro';

import feedBlissmeetingImg from '../assets/images/feed-blissmeeting.webp';
import feedServojiImg from '../assets/images/feed-servoji.webp';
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
    slug: 'servoji-smart-car-care-at-your-doorstep',
    title: 'Servoji — Smart Car Care at Your Doorstep',
    excerpt:
      'Servoji makes car cleaning effortless. Book a wash, track your cleaner in real time, and enjoy spotless shine every day — right at your society gate. Fast, reliable, and hassle-free car care designed for modern living.',
    category: 'Product Updates',
    badge: 'PRODUCT',
    author: {
      name: 'Suyogya Bansal',
      role: 'CSO',
      avatar: authorSuyogyaImg,
    },
    publishedAt: 'Nov 03, 2025',
    publishedIso: '2025-11-03',
    readTime: '5 min read',
    coverImage: feedServojiImg,
    coverAlt: 'Servoji smart doorstep car care platform banner',
    tags: ['AI', 'Product Launch', 'Innovation'],
    highlights: [
      'Structured, time-bound cleaning protocols designed for residential communities.',
      'Real-time service tracking and predictable doorstep convenience at your society gate.',
      'Consistent quality standards verified across every scheduled car wash.',
    ],
    sections: [
      {
        heading: 'Bringing Protocol Discipline to Doorstep Services',
        body: 'Traditional neighborhood car cleaning relies on informal routines with inconsistent results. Servoji replaces guesswork with a smart protocol system so trained service partners follow structured, time-bound checklists for every vehicle.',
      },
      {
        heading: 'Effortless Experience for Residential Communities',
        body: 'Residents can schedule services, track progress in real time, and rely on punctual daily care without leaving their residential society. Every step is designed to save time while delivering dependable quality.',
      },
      {
        heading: 'Scaling Across Modern Living Spaces',
        body: 'Starting with car cleaning, Servoji establishes a repeatable technology foundation for hyperlocal doorstep services—combining mobile convenience for residents with operational clarity for service partners.',
      },
    ],
    externalUrl: {
      label: 'Visit Servoji',
      href: 'https://servoji.com/',
    },
  },
];

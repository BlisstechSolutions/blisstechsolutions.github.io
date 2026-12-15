import type { ImageMetadata } from 'astro';

import blissmeeting1Img from '../assets/images/blissmeeting-1.webp';
import blissmeeting2Img from '../assets/images/blissmeeting-2.webp';
import serviceDesignPrototypingImg from '../assets/images/service-design-prototyping.webp';
import serviceUxWireframingImg from '../assets/images/service-ux-wireframing.webp';
import foundationIllustrationImg from '../assets/images/foundation-illustration.webp';

export type LabStatus = 'Prototype' | 'Active R&D' | 'Beta' | 'Live Platform';

export interface LabExperiment {
  id: string;
  title: string;
  status: LabStatus;
  category: string;
  accent: 'teal' | 'orange';
  summary: string;
  problemSolved: string;
  focusAreas: string[];
  image: ImageMetadata;
  imageAlt: string;
}

export interface LabSpotlight {
  id: string;
  name: string;
  status: LabStatus;
  tagline: string;
  url: string;
  originStory: string;
  capabilities: string[];
  images: [
    { src: ImageMetadata; alt: string },
    { src: ImageMetadata; alt: string },
  ];
}

export interface LabPillar {
  step: string;
  title: string;
  description: string;
}

export const LAB_PILLARS: LabPillar[] = [
  {
    step: '01 · Explore',
    title: 'Real-World Friction First',
    description:
      'Every Lab track begins with a recurring pain point observed in client builds, founder workflows, or unreliable network environments.',
  },
  {
    step: '02 · Prototype',
    title: 'Lean Working Prototypes',
    description:
      'We ship small, testable prototypes and internal micro-tools in days—validating usability and architecture before scaling.',
  },
  {
    step: '03 · Graduate',
    title: 'From Sandbox to Production',
    description:
      'Validated Lab breakthroughs graduate into standalone SaaS platforms like BlissMeeting or become reusable accelerators for client projects.',
  },
];

export const LAB_BLISSMEETING_SPOTLIGHT: LabSpotlight = {
  id: 'blissmeeting-lab',
  name: 'BlissMeeting',
  status: 'Live Platform',
  tagline: 'Born in Blisstech Lab · Fallback-First Video & Collaboration',
  url: 'https://blissmeeting.com/',
  originStory:
    'BlissMeeting started inside Blisstech Lab as a technical experiment to answer one question: why do video calls collapse the moment a user switches networks or devices? By engineering a fallback-first handoff layer between mobile and web, the prototype graduated into our flagship real-time meeting platform.',
  capabilities: [
    'Instant mid-call device handoff across mobile and desktop web without dropping context',
    'Resilient low-bandwidth fallback engineered for distributed teams and field operations',
    'Fast scheduling paired with action-oriented workspaces to turn calls into decisions',
  ],
  images: [
    { src: blissmeeting1Img, alt: 'BlissMeeting mobile meeting and collaboration interface' },
    { src: blissmeeting2Img, alt: 'BlissMeeting seamless device handoff and fallback screen' },
  ],
};

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'ai-ux-copilot',
    title: 'AI-Assisted UX & Wireframe Copilot',
    status: 'Prototype',
    category: 'Design & AI Engineering',
    accent: 'teal',
    summary:
      'An internal workflow accelerator that audits wireframes, spots friction in onboarding flows, and refines conversion copy before frontend build starts.',
    problemSolved:
      'Cuts discovery-to-prototype turnaround for early-stage founders and improves usability clarity from day one.',
    focusAreas: [
      'Automated information-architecture & CTA hierarchy checks',
      'Mobile-first responsiveness & accessibility pre-flight',
      'Rapid interactive wireframe iteration',
    ],
    image: serviceUxWireframingImg,
    imageAlt: 'AI-assisted UX wireframing and user journey exploration',
  },
  {
    id: 'fallback-comms-sdk',
    title: 'Resilient Session & Fallback Layer',
    status: 'Active R&D',
    category: 'Real-Time Systems',
    accent: 'orange',
    summary:
      'Spin-off R&D from BlissMeeting focusing on graceful session recovery, state sync, and lightweight media switching under fluctuating 3G/4G networks.',
    problemSolved:
      'Keeps mission-critical workflows and customer support sessions connected across spotty connections.',
    focusAreas: [
      'Cross-device session continuity tokens',
      'Low-bandwidth adaptive state synchronization',
      'Zero-relogin handoff patterns for web & mobile',
    ],
    image: serviceDesignPrototypingImg,
    imageAlt: 'Real-time systems prototyping and cross-device workflow testing',
  },
  {
    id: 'lean-launch-kit',
    title: 'Lean MVP & Infra Launch Blueprint',
    status: 'Beta',
    category: 'Infrastructure & DevOps',
    accent: 'teal',
    summary:
      'A pre-hardened starter stack combining static-first web speed, SSL/DNS automation, CI/CD pipelines, and 24/7 uptime health probes.',
    problemSolved:
      'Eliminates weeks of repetitive boilerplate setup so startups move from validated prototype to secure production faster.',
    focusAreas: [
      'GitHub Actions & zero-downtime deployment templates',
      'Automated SSL, security headers & Core Web Vitals checks',
      'Built-in uptime alerting & lean observability',
    ],
    image: foundationIllustrationImg,
    imageAlt: 'Lean MVP infrastructure and deployment automation blueprint',
  },
];

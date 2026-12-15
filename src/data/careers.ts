import type { ImageMetadata } from 'astro';

import innovationIcon from '../assets/images/career-icon-innovation.png';
import cultureIcon from '../assets/images/career-icon-culture.png';
import growthIcon from '../assets/images/career-icon-growth.png';
import impactIcon from '../assets/images/career-icon-impact.png';
import balanceIcon from '../assets/images/career-icon-balance.png';
import benefitsIcon from '../assets/images/career-icon-benefits.png';

export type JobLocation = 'Remote' | 'On-site' | 'Hybrid';
export type JobType = 'Full-time' | 'Freelance' | 'Part-time';

export interface CareerStat {
  value: string;
  label: string;
}

export interface WhyWorkItem {
  title: string;
  description: string;
  icon: ImageMetadata;
  iconAlt: string;
}

export interface JobListing {
  id: string;
  title: string;
  department: string;
  experience: string;
  location: JobLocation;
  employmentTypes: JobType[];
  postedDate: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const CAREER_STATS: CareerStat[] = [
  { value: '6', label: 'Team Members' },
  { value: '1', label: 'Country' },
  { value: '4.8/5', label: 'Employee Rating' },
];

export const WHY_WORK_ITEMS: WhyWorkItem[] = [
  {
    title: 'Innovation First',
    description:
      'Work on cutting-edge projects that push the boundaries of technology and make a real impact on millions of users.',
    icon: innovationIcon,
    iconAlt: 'Innovation First icon',
  },
  {
    title: 'Collaborative Culture',
    description:
      'Join a diverse team of talented individuals who support each other and work together to achieve common goals.',
    icon: cultureIcon,
    iconAlt: 'Collaborative Culture icon',
  },
  {
    title: 'Growth Opportunities',
    description:
      'Continuous learning and development opportunities to help you advance your career and reach your full potential.',
    icon: growthIcon,
    iconAlt: 'Growth Opportunities icon',
  },
  {
    title: 'Global Impact',
    description:
      'Be part of a company that is making a positive difference in the world through technology and innovation.',
    icon: impactIcon,
    iconAlt: 'Global Impact icon',
  },
  {
    title: 'Work-Life Balance',
    description:
      'Flexible working arrangements and comprehensive benefits to help you maintain a healthy work-life balance.',
    icon: balanceIcon,
    iconAlt: 'Work-Life Balance icon',
  },
  {
    title: 'Competitive Benefits',
    description:
      'Comprehensive compensation packages including health benefits and professional development support.',
    icon: benefitsIcon,
    iconAlt: 'Competitive Benefits icon',
  },
];

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'business-developer',
    title: 'Business Developer',
    department: 'Growth & Partnerships',
    experience: '1–2 Years Exp',
    location: 'Remote',
    employmentTypes: ['Full-time', 'Freelance'],
    postedDate: '20/11/2025',
    summary:
      'We are looking for a Business Developer to join our growth team. You will be responsible for identifying new business opportunities, building strong client relationships, and driving revenue growth across our organization.',
    responsibilities: [
      'Identify and qualify new B2B leads for web, mobile, UI/UX, and managed infrastructure services.',
      'Build and nurture long-term relationships with startup founders, SMB leaders, and strategic partners.',
      'Coordinate discovery calls with our engineering and design leads to scope client proposals.',
      'Support go-to-market outreach for homegrown SaaS platforms including BlissMeeting and Blisstech Lab initiatives.',
    ],
    requirements: [
      '1–2 years of experience in B2B sales, business development, or client partnerships in IT/SaaS.',
      'Strong written and verbal communication skills with a consultative, problem-solving mindset.',
      'Comfort working autonomously in a remote environment with clear weekly pipeline targets.',
      'Familiarity with modern web/mobile development workflows and digital transformation projects.',
    ],
    benefits: [
      'Flexible remote schedule with full-time or freelance engagement options.',
      'Direct collaboration with founding leadership and engineering teams.',
      'Performance-linked growth incentives alongside competitive base compensation.',
    ],
  },
];

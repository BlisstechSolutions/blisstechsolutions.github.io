export const SITE = {
  name: 'Blisstech Solutions',
  legalName: 'Blisstech Solutions Pvt. Ltd.',
  legalNameFull: 'Blisstech Solutions Private Limited',
  tagline: 'Build Smart. Support Lean. Scale Fast.',
  description:
    'Digital tech services, Blisstech Lab R&D, and homegrown SaaS products by Blisstech Solutions Pvt. Ltd. — web & app development, UI/UX design, infrastructure management, and BlissMeeting.',
  url: 'https://blisstechsolutions.in',
  email: 'support@blisstechsolutions.in',
  investorEmail: 'investor-relations@blisstechsolutions.in',
  hrEmail: 'hradmin@blisstechsolutions.in',
  phone: '+91 0114168741',
  phoneHref: 'tel:+910114168741',
  address: '55, 3rd Floor, Lane-2, Westend Marg, Saidulajab, Gadaipur, New Delhi – 110030',
  cin: 'U62013DL2024PTC437479',
  ogImage: '/og-image.png',
  socials: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/indbliss',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/blisstechsolutions/',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/blisstech-solutions/posts/?feedView=all',
    },
  ],
  externalProducts: [
    { name: 'BlissMeeting', href: 'https://blissmeeting.com/' },
    { name: 'Aozoom', href: 'https://aozoom.in' },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'ORBIT', href: '/orbit' },
  { label: 'Services', href: '/services' },
  { label: 'Lab', href: '/lab' },
  { label: 'About', href: '/about' },
  { label: 'Investors', href: '/investors' },
  { label: 'Careers', href: '/careers' },
  { label: 'Feeds', href: '/feeds' },
] as const;

export const FOOTER_ORBIT_LINKS = [
  { label: 'ORBIT Overview', href: '/orbit' },
  { label: 'ORBIT Go', href: '/orbit#orbit-go' },
  { label: 'ORBIT Move', href: '/orbit#orbit-move' },
  { label: 'ORBIT Trade', href: '/orbit#orbit-trade' },
  { label: 'ORBIT Care', href: '/orbit#orbit-care' },
  { label: 'Role Applications', href: '/orbit#applications' },
] as const;

export const FOOTER_SERVICES = [
  { label: 'Web Development', href: '/services#core-services' },
  { label: 'App Development', href: '/services#core-services' },
  { label: 'UI/UX & Prototyping', href: '/services#growth' },
  { label: 'IT Consulting', href: '/services#core-services' },
  { label: 'Infrastructure & SSL', href: '/services#infrastructure' },
  { label: 'Maintenance & Support', href: '/services#maintenance' },
] as const;

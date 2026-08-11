import { Capability } from '../types';

export const CAPABILITIES: Capability[] = [
  {
    id: 'smm',
    icon: 'Megaphone',
    title: 'SMM',
    subtitle: 'Social Media Marketing',
    category: 'Marketing',
    description: 'Aggressive social media growth through trend-aligned content and community architecture.',
    fullDeliverables: [
      'Multi-platform Content Strategy (Instagram, LinkedIn, YouTube, X)',
      'Community Growth & Engagement Automation',
      'High-converting Short-form Reels & Shorts Scripting',
      'Influencer Synergy & Viral Campaign Execution',
      'Weekly Analytics & ROI Dashboard'
    ],
    techStack: ['Meta Business Suite', 'Sprout Social', 'Midjourney', 'Canva Pro'],
    expectedImpact: '3x - 10x Organic Reach Expansion in 90 Days',
    avgTimeline: '1 - 2 Weeks Onboarding'
  },
  {
    id: 'performance-marketing',
    icon: 'TrendingUp',
    title: 'Performance Marketing',
    subtitle: 'Paid Ads & Lead Gen',
    category: 'Marketing',
    description: 'High-ROI ad campaigns built on raw data and psychological triggers.',
    fullDeliverables: [
      'Full Meta, Google Search & YouTube Ads Setup',
      'A/B Creative & Headline Matrix Testing',
      'Custom Pixel Tracking & Server-side CAPI Integration',
      'Audience Micro-segmentation & Retargeting Loops',
      'Daily ROAS & Conversion Rate Optimization'
    ],
    techStack: ['Meta Ads Manager', 'Google Ads', 'Triple Whale', 'Google Tag Manager'],
    expectedImpact: '3.5x+ ROAS average across campaigns',
    avgTimeline: 'Rapid 5-Day Campaign Launch'
  },
  {
    id: 'web-dev',
    icon: 'Code',
    title: 'Web Dev',
    subtitle: 'Modern High-Speed Apps',
    category: 'Development',
    description: 'Modern, blazing-fast web applications designed for conversion and SEO dominance.',
    fullDeliverables: [
      'Custom React 19 / Vite / Next.js Full-stack Web Apps',
      'Sub-second Page Loading & Mobile-first UI Architecture',
      'Interactive Web Experiences & Custom Animation Engines',
      'Conversion Rate Optimized (CRO) Checkout & Lead Funnels',
      'Headless CMS & API Backend Integrations'
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Express / Node.js'],
    expectedImpact: '+45% Increase in Mobile Conversion Rates',
    avgTimeline: '2 - 4 Weeks Build Time'
  },
  {
    id: 'video-editing',
    icon: 'Video',
    title: 'Video Editing',
    subtitle: 'Cinematic Visual Storytelling',
    category: 'Marketing',
    description: 'Cinematic short and long-form content engineered to hold attention.',
    fullDeliverables: [
      'High-retention Reels, TikToks & YouTube Shorts',
      'Cinematic Commercials & Product Explainer Videos',
      'Custom Sound Design & Dynamic Motion Graphics',
      'Hook Optimization for Maximum First 3-Second Retention',
      'Color Grading & Brand Visual Styling'
    ],
    techStack: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut Pro'],
    expectedImpact: '70%+ Average View Duration Increase',
    avgTimeline: '48-hour turnarounds on shortform reels'
  },
  {
    id: 'software-dev',
    icon: 'Cpu',
    title: 'Software Dev',
    subtitle: 'Custom Tools & SaaS',
    category: 'Development',
    description: 'Custom internal tools and SaaS products to streamline your core operations.',
    fullDeliverables: [
      'Bespoke Internal Dashboards & Admin Portals',
      'SaaS Platform Development (MVP to Production)',
      'Database Modeling & Secure API Integrations',
      'Automated Reporting & Client Portal Interfaces',
      'Cloud Deployment & Automated Scaling Setup'
    ],
    techStack: ['TypeScript', 'Express', 'PostgreSQL / Firestore', 'Docker', 'Google Cloud Run'],
    expectedImpact: 'Save 20+ Hours per Employee Weekly',
    avgTimeline: '4 - 8 Weeks Sprint Cycles'
  },
  {
    id: 'seo',
    icon: 'Search',
    title: 'SEO',
    subtitle: 'Search Engine Dominance',
    category: 'Marketing',
    description: 'Search engine optimization that lands your brand on page one consistently.',
    fullDeliverables: [
      'Technical SEO Audit & Site Speed Optimization',
      'High-intent Keyword Architecture & Content Silos',
      'Local Business SEO & Google Map Pack Dominance',
      'Programmatic SEO Page Generation for Scale',
      'Authority Backlink & Digital PR Outreach'
    ],
    techStack: ['Ahrefs', 'SEMrush', 'Screaming Frog', 'Google Search Console'],
    expectedImpact: 'Top 3 Ranking for Core Commercial Keywords',
    avgTimeline: 'Ongoing Growth (Noticeable boost in 60 days)'
  },
  {
    id: 'ai-automations',
    icon: 'Bot',
    title: 'AI Automations',
    subtitle: 'Intelligent Workflow Bots',
    category: 'AI & Automation',
    description: 'Replace manual labor with intelligent bots and automated workflows.',
    fullDeliverables: [
      'Custom Voice & Chat AI Agents for Customer Support',
      'Automated Lead Scraping & Enrichment Pipelines',
      'AI Document Processing & Invoice Extraction',
      'Cross-app Automation (Zapier, Make, Custom Webhooks)',
      'Smart Follow-up Email & SMS AI Agents'
    ],
    techStack: ['Gemini 3.6 API', 'Make.com', 'n8n', 'Python', 'Twilio API'],
    expectedImpact: '80% Reduction in Operational Handling Time',
    avgTimeline: '1 Week Deployment'
  },
  {
    id: 'ai-funnels',
    icon: 'Filter',
    title: 'AI Funnels',
    subtitle: 'Smart Sales Pipelines',
    category: 'AI & Automation',
    description: 'Sales pipelines that use AI to qualify leads and personalize experiences.',
    fullDeliverables: [
      'Dynamic Personalized Landing Pages for Every Ad Angle',
      'Real-time Conversational AI Lead Qualification',
      'Automated Calendar Booking & Meeting Reminders',
      'AI Sales Scripting & Instant Quote Generators',
      'End-to-end Conversion Analytics & Heatmap Insights'
    ],
    techStack: ['React', 'Gemini AI API', 'GoHighLevel', 'Stripe / Payment Gateways'],
    expectedImpact: '2.8x Increase in Sales Meeting Bookings',
    avgTimeline: '1 - 2 Weeks Full Funnel Launch'
  }
];

import { CaseStudy } from '../types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ecom-brand',
    clientName: 'LuxeAura Apparel',
    industry: 'E-Commerce & Fashion',
    metricLabel: 'Revenue Increase',
    metricValue: '+340%',
    badge: '4.2x ROAS',
    summary: 'Scaled monthly revenue from $25k to $110k using dynamic AI Funnels and Meta Performance Ads.',
    challenge: 'High cost per acquisition and low ad hook retention leading to stagnant monthly revenue.',
    solution: 'Designed 12 cinematic short-form video hooks paired with an AI-driven personalized product quiz funnel that recommended exact fashion fits.',
    results: [
      'Scaled ROAS from 1.8x to 4.2x in 45 days',
      'Lowered Cost Per Acquisition by 42%',
      'Generated 14,000+ new email subscriber leads'
    ],
    tags: ['Performance Marketing', 'AI Funnels', 'Video Editing']
  },
  {
    id: 'saas-scale',
    clientName: 'FlowSync SaaS',
    industry: 'B2B Software',
    metricLabel: 'Qualified Demo Leads',
    metricValue: '12,400+',
    badge: '$1.2M Pipeline',
    summary: 'Built an end-to-end automated AI lead qualification system and high-performance Web app.',
    challenge: 'Sales team was drowning in unqualified leads, wasting 35+ hours weekly on manual outreach calls.',
    solution: 'Deployed a custom React web platform with an embedded Gemini AI Lead Screener bot that qualified high-budget prospects before booking sales meetings.',
    results: [
      'Eliminated 90% of unqualified discovery calls',
      'Increased sales team closing rate by 28%',
      'Shortened sales cycle from 21 days to 6 days'
    ],
    tags: ['Web Dev', 'AI Automations', 'Software Dev']
  },
  {
    id: 'real-estate-group',
    clientName: 'Apex Prime Realty',
    industry: 'Real Estate & Property',
    metricLabel: 'Cost Per Lead Reduction',
    metricValue: '-65%',
    badge: '210+ Closings',
    summary: 'Dominating local search rankings and generating ultra-qualified home buyer leads.',
    challenge: 'High competition in local real estate with rising Google Ads CPCs.',
    solution: 'Executed a local SEO Map Pack takeover strategy combined with hyper-local video walk-through ads and automated SMS instant callback bots.',
    results: [
      'Ranked #1 on Google Maps in 3 target metro areas',
      'Cut lead acquisition cost from $85 to $29 per lead',
      'Instant AI response rate under 15 seconds 24/7'
    ],
    tags: ['SEO', 'Performance Marketing', 'SMM']
  }
];

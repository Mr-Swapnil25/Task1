export interface Capability {
  id: string;
  icon: string; // Lucide icon identifier
  title: string;
  subtitle: string;
  category: 'Marketing' | 'Development' | 'AI & Automation';
  description: string;
  fullDeliverables: string[];
  techStack: string[];
  expectedImpact: string;
  avgTimeline: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  metricLabel: string;
  metricValue: string;
  badge: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  tags: string[];
}

export interface GrowthAuditInput {
  brandName: string;
  industry: string;
  currentRevenue: string;
  targetGoal: string;
  primaryBottleneck: string;
}

export interface GrowthAuditResult {
  brandName: string;
  industry: string;
  executiveSummary: string;
  overallScore: number;
  projectedRoasMultiplier: string;
  growthRoadmap: Array<{ stage: string; description: string }>;
  recommendedAutomations: string[];
  immediateActionPlan: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  company: string;
  budget: string;
  message: string;
  preferredDate: string;
  preferredTime: string;
}

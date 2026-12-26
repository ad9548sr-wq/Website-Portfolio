export interface SkillItem {
  number: string;
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlightAnchor: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
}

export interface HighlightCard {
  id: string;
  number: string;
  organization: string;
  period: string;
  theme: 'dark' | 'light';
  metrics: HighlightMetric[];
}

export type ProjectDomain = 'AI & Data' | 'Finance' | 'BFSI';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  domain: ProjectDomain;
  duration: string;
  role: string;
  offeredVia: string;
  status: string;
  summary: string;
  deliverables: string[];
}

export interface LensItem {
  title: string;
  detail: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus?: string;
}

export const PORTFOLIO = {
  name: 'Aditya Srivastava',
  shortName: 'Aditya',
  heroGreeting: "Hi, I'm Aditya",
  subtitle: 'Product Manager | 0-to-1 SaaS and education products',
  email: 'ad9548sr@gmail.com',
  phone: '9548245259',
  linkedinUrl: 'https://www.linkedin.com/in/aditya-srivastava-a385ba209/',
  notionUrl: 'https://app.notion.com/p/Aditya-Srivastava-Product-Manager-3f99a555095c81e7813bc9dab6094a99',
  about: {
    lead: 'Product Manager at IFACET IIT Kanpur, working on product strategy, GTM launches, onboarding funnels and analytics.',
    credentials: 'MBA in Marketing and Operations; BA in Economics.',
    facts: [
      { label: 'Current Role', value: 'Product Manager, IFACET IIT Kanpur' },
      { label: 'Focus Areas', value: 'Product strategy, GTM launches, onboarding funnels, analytics' },
      { label: 'Academic Background', value: 'MBA in Marketing and Operations · BA in Economics' },
    ],
  },
  skills: [
    {
      number: '01',
      title: 'Product Strategy',
      items: ['0-to-1 development', 'roadmaps', 'discovery', 'PRDs'],
    },
    {
      number: '02',
      title: 'Go-To-Market',
      items: ['GTM strategy', 'competitive intelligence', 'pricing'],
    },
    {
      number: '03',
      title: 'Growth',
      items: ['funnels', 'retention', 'CRO', 'A/B testing', 'user research'],
    },
    {
      number: '04',
      title: 'Analytics',
      items: ['SQL', 'Google Analytics', 'Power BI', 'KPI definition'],
    },
    {
      number: '05',
      title: 'Tools',
      items: ['JIRA', 'Confluence', 'Figma', 'Postman', 'ZOHO', 'Agile/Scrum'],
    },
  ] satisfies SkillItem[],
  experience: [
    {
      role: 'Product Manager',
      organization: 'IFACET IIT Kanpur',
      period: 'Jul 2026 – Present',
      highlightAnchor: 'highlight-iit-kanpur',
    },
    {
      role: 'Associate',
      organization: 'Zarthi',
      period: 'Jan 2024 – Jun 2026',
      highlightAnchor: 'highlight-zarthi',
    },
    {
      role: 'Executive Trainee, Digital Product & Solutions',
      organization: 'HDFC Life',
      period: 'Sep 2023 – Jan 2024',
      highlightAnchor: 'highlight-hdfc-life',
    },
  ] satisfies ExperienceItem[],
  highlights: [
    {
      id: 'highlight-iit-kanpur',
      number: '01',
      organization: 'IIT Kanpur',
      period: 'IFACET IIT Kanpur · Jul 2026 – Present',
      theme: 'dark',
      metrics: [
        { value: '35%', label: 'growth in cohort enrolments' },
        { value: '22%', label: 'higher ARPU' },
        { value: '25%', label: 'shorter acquisition cycle' },
        { value: '28%', label: 'higher day-30 activation' },
        { value: '84%', label: 'course completion' },
      ],
    },
    {
      id: 'highlight-zarthi',
      number: '02',
      organization: 'Zarthi',
      period: 'Jan 2024 – Jun 2026',
      theme: 'light',
      metrics: [
        { value: '3', label: 'market opportunities adopted into milestones' },
        { value: '20%', label: 'faster sprint velocity' },
        { value: '30%', label: 'lower projection variance' },
      ],
    },
    {
      id: 'highlight-hdfc-life',
      number: '03',
      organization: 'HDFC Life',
      period: 'Sep 2023 – Jan 2024',
      theme: 'dark',
      metrics: [
        { value: '18%', label: 'better quote-to-conversion' },
        { value: '99%+', label: 'compliance and SLA' },
      ],
    },
  ] satisfies HighlightCard[],
  projects: [
    {
      id: 'gen-ai-ml',
      number: '01',
      title: 'Professional Certificate in Generative AI & Machine Learning',
      domain: 'AI & Data',
      duration: '6 Months',
      role: 'Product Manager',
      offeredVia: 'E&ICT Academy – IIT Kanpur',
      status: 'Launched',
      summary:
        'Research-led positioning around applied GenAI (RAG, LLMOps, agentic AI, fine-tuning). Pricing was revisited after a deeper scan of lower-priced IIT-affiliated competitors.',
      deliverables: [
        'Market research',
        'Competitor benchmarking',
        'User flows / wireframes',
        'PRD',
        'GTM / launch plan',
        'Growth and data',
        'Design and testing',
      ],
    },
    {
      id: 'ai-financial-services',
      number: '02',
      title: 'AI in Financial Services',
      domain: 'BFSI',
      duration: '4 Months',
      role: 'Product Manager',
      offeredVia: 'E&ICT Academy – IIT Kanpur',
      status: 'Launched',
      summary:
        'Program for BFSI leaders, risk and compliance professionals, and tech talent moving into AI roles in financial services. 11 modules across foundations, industry applications, tools and emerging topics, plus an applied capstone. Benchmarked against IIM and IIT programs.',
      deliverables: [
        'Market research report',
        'Curriculum',
        'Sales document',
        'Pricing & positioning',
        'Competitor analysis',
        'User flows / wireframes',
        'GTM / launch plan',
        'Growth and data',
        'Design and testing',
      ],
    },
    {
      id: 'financial-modelling-ai',
      number: '03',
      title: 'Financial Modelling with AI',
      domain: 'Finance',
      duration: '4 Months',
      role: 'Product Manager',
      offeredVia: 'E&ICT Academy – IIT Kanpur',
      status: 'Launched',
      summary:
        '10 modules plus 2 masterclasses covering 3-statement modelling, AI-assisted DCF, LBO and M&A models, FP&A, equity research and credit risk, AI model auditing and governance, ending in a capstone. Aimed at senior finance professionals, career switchers and working analysts.',
      deliverables: [
        'Market research report',
        'Curriculum',
        'Sales document',
        'Pricing & positioning',
        'Competitor analysis',
        'PRD',
        'GTM / launch plan',
        'User flows / wireframes',
        'Growth and data',
        'Design and testing',
      ],
    },
    {
      id: 'ai-data-analytics',
      number: '04',
      title: 'Professional Certificate in AI-Powered Data Analytics',
      domain: 'AI & Data',
      duration: '6 Months',
      role: 'Product Manager',
      offeredVia: 'E&ICT Academy – IIT Kanpur',
      status: 'Launched',
      summary:
        'Relaunch of an existing program. Research covered per-role salary benchmarks for India and the US, a gap analysis showing competitors teach agent-building but not agent governance and evaluation, and a value-based pricing recommendation.',
      deliverables: [
        'Market research report',
        'Pricing & positioning',
        'Competitor analysis',
        'PRD',
        'User flows / wireframes',
        'Growth and data',
        'Design and testing',
      ],
    },
    {
      id: 'mergers-acquisitions',
      number: '05',
      title: 'Certificate Course on Mergers & Acquisitions',
      domain: 'Finance',
      duration: '6-8 weeks',
      role: 'Product Manager',
      offeredVia: 'E&ICT Academy – IIT Kanpur',
      status: 'Launched',
      summary:
        '8-module program for mid-career finance, accounting, legal and strategy professionals: valuation and LBO modelling, due diligence, deal structuring, regulatory and tax, cross-border deals, AI-assisted deal screening, post-merger integration, and a capstone transaction model.',
      deliverables: [
        'Market research report',
        'Curriculum',
        'Sales document',
        'Pricing & positioning',
        'Competitor analysis',
        'PRD',
        'User flows / wireframes',
        'Growth and data',
        'Design and testing',
      ],
    },
    {
      id: 'gen-ai-agentic-ai',
      number: '06',
      title: 'Professional Certificate in Generative AI and Agentic AI',
      domain: 'AI & Data',
      duration: '6 Months',
      role: 'Product Manager',
      offeredVia: 'E&ICT Academy – IIT Kanpur',
      status: 'Launched',
      summary:
        'Market research covering the job market and salary signals, benchmarking against leading IIT and IIM programs, learner personas, and a gap analysis to shape positioning and pricing.',
      deliverables: [
        'Market research report',
        'Pricing & positioning',
        'Competitor analysis',
        'PRD',
        'GTM / launch plan',
        'User flows / wireframes',
        'Growth and data',
        'Design and testing',
      ],
    },
  ] satisfies ProjectItem[],
  industryResearch: {
    heading: 'From Industry Research to Product Decisions',
    description:
      'As a Market Research Analyst in Product and Strategy, I researched 12 industries for a technology company to explore customer needs, market gaps and where technology could add value. I used the same nine lenses for each, so opportunities could be compared side by side.',
    lenses: [
      { title: 'Overview', detail: 'How the industry works and where it is heading' },
      { title: 'Opportunity Areas', detail: 'Where technology fits and creates value' },
      { title: 'Customer Profile', detail: 'Who buys, who decides and what they care about' },
      { title: 'Go-To-Market', detail: 'How to reach and win these customers' },
      { title: 'Competitive Landscape', detail: 'The provider landscape and where gaps exist' },
      { title: 'KPI', detail: 'The metrics the industry uses to measure success' },
      { title: 'KRA', detail: 'Key result areas for the roles involved' },
      { title: 'Domain Language', detail: "The vocabulary needed to speak the industry's language" },
      { title: 'Problems', detail: 'The pain points worth solving' },
    ] satisfies LensItem[],
    takeaways: [
      'Structured research: one repeatable framework applied consistently across 12 very different sectors',
      'Customer and market thinking: from who the buyer is to how to reach them',
      'Turning research into action: briefs written to support product and go-to-market decisions',
    ],
  },
  certifications: [
    'Data Driven Product Management',
    'Figma Essential Training',
    'Aha! Product Management Professional Certificate',
    'Jira Product Discovery',
    'Certified Associate of Data Analysis',
  ],
  education: [
    {
      degree: 'MBA',
      institution: 'Ajay Kumar Garg Institute of Management',
      period: '2021–2023',
      focus: 'Marketing and Operations',
    },
    {
      degree: 'BA Economics',
      institution: 'Hindu College Moradabad',
      period: '2017–2020',
    },
  ] satisfies EducationItem[],
};

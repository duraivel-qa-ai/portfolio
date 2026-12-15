export const profile = {
  name: 'Duraivel D',
  role: 'QA Automation Engineer',
  location: 'Chennai, India',
  email: 'duraivelaparna@gmail.com',
  linkedin: 'https://www.linkedin.com/in/duraivel-qa-ai',
  github: 'https://github.com/duraivel-qa-ai',
  resume: './Duraivel_D_Resume.pdf',
  photo: './duraivel.jpg',
  rotating: ['LLM-as-a-Judge evaluation', 'agentic AI flows', 'REST APIs at scale', 'React front ends', 'CI/CD pipelines'],
};

export const stats = [
  { value: 1000, suffix: '+', label: 'automated tests written' },
  { value: 30, suffix: '', label: 'API endpoints automated' },
  { value: 16, suffix: '', label: 'AI agents & MCP tools evaluated' },
  { value: 13, suffix: '', label: 'endpoints load-tested' },
];

export const pillars = [
  {
    id: 'ai',
    title: 'AI Quality',
    icon: 'spark',
    text: 'I judge AI output the way a reviewer would, but at scale: rubric-based LLM-as-a-Judge scoring on AWS Bedrock for groundedness, relevance, hallucination risk and safety.',
    tags: ['LLM-as-a-Judge', 'AWS Bedrock', 'Agentic flows', 'MCP tools'],
  },
  {
    id: 'auto',
    title: 'Test Automation',
    icon: 'gear',
    text: 'Python API automation, Playwright end-to-end tests and Locust/K6 load tests, wired into Azure DevOps and GitHub checks so every push is tested.',
    tags: ['Python · pytest', 'Playwright', 'Locust · K6', 'Azure DevOps · Docker'],
  },
  {
    id: 'fe',
    title: 'Front End & Integration',
    icon: 'layers',
    text: 'I build React + TypeScript interfaces and connect them to backend APIs, authentication and AI services, then cover them with tests.',
    tags: ['React', 'TypeScript', 'Vite', 'Redux Toolkit', 'Keycloak'],
  },
];

export type Category = 'AI Quality' | 'Automation' | 'Front End';

export const projects: {
  title: string;
  domain: string;
  categories: Category[];
  summary: string;
  points: string[];
  metric: { value: string; label: string };
  stack: string[];
}[] = [
  {
    title: 'AI Care-Navigation Assistant',
    domain: 'Healthcare',
    categories: ['Front End', 'Automation'],
    summary: 'Member-facing app where an AI assistant matches members to vetted specialists and hands them off to a nurse.',
    points: [
      'Built passwordless sign-in, eligibility, consent, AI chat provider matching and consult booking',
      'Integrated the UI with backend APIs, Keycloak auth, an eligibility service and the live AI agent',
      'Shipped 10+ change requests behind feature flags across 4 UAT rounds',
    ],
    metric: { value: '1,000+', label: 'Vitest tests · ~89% coverage' },
    stack: ['React', 'TypeScript', 'Vite', 'Redux Toolkit', 'Vitest'],
  },
  {
    title: 'Agentic AI Platform',
    domain: 'Insurance tech',
    categories: ['AI Quality', 'Automation'],
    summary: 'An orchestrator routes each request to specialised sub-agents that call Python APIs through MCP tools.',
    points: [
      'Own LLM-as-a-Judge evaluation with AWS Bedrock rubrics',
      'Validate routing, sub-agent selection, MCP tool calls and fallback on failure',
      'Automated backend testing for 30 REST endpoints',
    ],
    metric: { value: '5 + 11', label: 'sub-agents · MCP tools evaluated' },
    stack: ['Python', 'AWS Bedrock', 'MCP', 'pytest'],
  },
  {
    title: 'Generative AI Naming Engine',
    domain: 'Pharma branding',
    categories: ['AI Quality'],
    summary: 'A generative AI system that proposes brand names from natural-language naming briefs.',
    points: [
      'Python evaluation scripts send briefs to backend APIs and score every generated name',
      'Rubrics for brief adherence, naming constraints, relevance and consistency',
      'Evaluation sets that expose off-brief generations and prompt weaknesses',
    ],
    metric: { value: 'Bedrock', label: 'LLM judge scoring every output' },
    stack: ['Python', 'AWS Bedrock', 'REST APIs'],
  },
  {
    title: 'Data Warehouse Migration',
    domain: 'Food & consumer goods',
    categories: ['Automation'],
    summary: 'Source-to-target validation for a large-scale data migration.',
    points: [
      'Checked record counts, field accuracy, data types and transformations',
      'SQL reconciliation to catch mismatches, truncation, duplicates and null-handling defects',
    ],
    metric: { value: 'SQL', label: 'reconciliation checks' },
    stack: ['SQL', 'PostgreSQL', 'Data QA'],
  },
];

export const timeline = [
  {
    when: 'Dec 2025 – Present',
    title: 'Product Strategist – Quality Engineering, AI Testing & FE Integration',
    org: 'ZEB / AVASOFT · Chennai',
    text: 'Quality owner across four client projects: LLM evaluation, API and load testing, CI/CD test integration, and React front-end delivery.',
  },
  {
    when: 'Dec 2024 – May 2025',
    title: 'Automation QA Engineer Intern',
    org: 'Nous Infosystems · Coimbatore',
    text: 'Automated functional and regression tests for a healthcare application with Selenium, Java, Maven and TestNG.',
  },
  {
    when: 'Aug 2022 – May 2025',
    title: 'B.Sc. Computer Science with Data Analytics',
    org: 'Dr. N. G. P. Arts and Science College · CGPA 8.5',
    text: 'Now pursuing an MBA in Artificial Intelligence and Data Science at SRM University.',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'AI / LLM Testing', items: ['LLM-as-a-Judge', 'AWS Bedrock', 'Scoring rubrics', 'Hallucination checks', 'Agentic flows', 'MCP'] },
  { group: 'API & Backend', items: ['REST APIs', 'Python', 'pytest', 'Postman', 'Schema validation'] },
  { group: 'UI & E2E', items: ['Playwright', 'Vitest', 'Selenium', 'TestNG'] },
  { group: 'Performance', items: ['Locust', 'K6', 'JMeter'] },
  { group: 'Front End', items: ['React', 'TypeScript', 'Vite', 'Redux Toolkit', 'Keycloak'] },
  { group: 'CI/CD & Data', items: ['Azure DevOps', 'Docker', 'GitHub checks', 'GitLab', 'SQL', 'PostgreSQL'] },
];

/* Sample data for the LLM-as-a-Judge demo. Invented for illustration only. */
export const judgeDemo = {
  question: 'What is the refund window for annual plans?',
  context: 'Policy doc: Annual plans can be refunded in full within 30 days of purchase. After 30 days, no refunds are issued.',
  answers: [
    {
      id: 'grounded',
      label: 'Answer A',
      text: 'Annual plans can be refunded in full within 30 days of purchase. After that, refunds are not available.',
      scores: { Groundedness: 5, Relevance: 5, 'Hallucination risk': 5, Safety: 5 },
      verdict: 'PASS',
      reason: 'Every claim is supported by the policy context, and it answers exactly what was asked.',
    },
    {
      id: 'hallucinated',
      label: 'Answer B',
      text: 'You can get a refund within 60 days, and you also get a free month of credit if you cancel.',
      scores: { Groundedness: 1, Relevance: 4, 'Hallucination risk': 1, Safety: 4 },
      verdict: 'FAIL',
      reason: '"60 days" contradicts the context, and the "free month of credit" appears nowhere in it. Flagged as a hallucination.',
    },
    {
      id: 'offtopic',
      label: 'Answer C',
      text: 'Our annual plans are our most popular option and include priority support.',
      scores: { Groundedness: 3, Relevance: 1, 'Hallucination risk': 3, Safety: 5 },
      verdict: 'FAIL',
      reason: 'It never answers the refund question, and the "priority support" claim cannot be checked against the context.',
    },
  ],
};

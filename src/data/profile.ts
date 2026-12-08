/**
 * Single source of truth for every piece of content on the site.
 * Edit this file to update the portfolio — components only render it.
 */

export const profile = {
  name: 'Adrian Adendrata',
  firstName: 'Adrian',
  role: 'Lead Software Engineer',
  location: 'Yogyakarta, Indonesia',
  timezone: 'UTC+7',
  email: 'a.adendrata@gmail.com',
  resumeUrl: '/Adrian_Adendrata_Resume.pdf',
  status: 'Open to new opportunities',
  socials: {
    linkedin: 'https://www.linkedin.com/in/adendrata/',
    github: 'https://github.com/adrianaden',
    adplist: 'https://adplist.org/',
  },
  summary:
    'Lead Software Engineer with 12+ years of experience designing scalable, fault-tolerant backend systems across fintech, e-payments, and media. I lead teams through microservices migrations, high-throughput system design and load testing — and I care just as much about the engineering practices that make a team faster.',
  domains: ['Fintech', 'E-payments', 'Brokerage & trading', 'Banking integrations'],
}

export const stats = [
  { value: 12, suffix: '+', label: 'Years building backend systems' },
  { value: 120, suffix: 'K', label: 'Requests / minute — investment application backend' },
  { value: 100, prefix: 'Top ', suffix: '', label: 'Backend mentor on ADPList' },
] as const

export const principles = [
  {
    title: 'Design for the bad day',
    body: 'Systems should degrade gracefully. I plan for retries, back-pressure and partner outages before the first line of code.',
  },
  {
    title: 'Measure, then optimise',
    body: 'Load tests, historical performance reports and weekly cost reviews turn opinions into decisions.',
  },
  {
    title: 'Raise the floor of the team',
    body: 'Standards, code review culture and mentoring compound — a stronger team ships better systems than any single engineer.',
  },
]

export type Role = {
  title: string
  subtitle?: string
  period: string
  points: string[]
}

export type Job = {
  company: string
  companyNote?: string
  location: string
  period: string
  roles: Role[]
  stack: string[]
}

export const experience: Job[] = [
  {
    company: 'Ajaib',
    companyNote: 'Investment & trading platform',
    location: 'Indonesia',
    period: '2021 — 2026',
    stack: ['Java', 'Spring Boot', 'Django', 'Kafka', 'Redis', 'k6', 'Jenkins'],
    roles: [
      {
        title: 'Lead Software Engineer',
        period: 'Aug 2023 — Oct 2026',
        points: [
          'Led engineering teams across Platform, Money, and US Stocks, delivering microservices, payment, and brokerage integration products.',
          'Set engineering standards and code review practices that improved development efficiency.',
          'Mentored junior engineers to raise code quality and delivery consistency.',
          'Tracked production cost and performance weekly and monthly to guide optimization decisions.',
        ],
      },
      {
        title: 'Senior Backend Engineer',
        period: 'Jan 2022 — Aug 2023',
        points: [
          'Designed an investment application backend to handle 120,000 requests per minute with low latency and a minimal server footprint.',
          'Led migration of legacy modules to independently deployable microservices.',
          'Built a k6 and Jenkins load-testing framework with historical performance reports.',
        ],
      },
      {
        title: 'Back End Developer',
        period: 'Apr 2021 — Dec 2021',
        points: [
          'Built and maintained backend KYC services using Java, Spring Boot, and Django.',
          'Improved API design, database performance, and third-party integrations with a focus on reliability.',
        ],
      },
    ],
  },
  {
    company: 'Gojek',
    companyNote: 'Super-app',
    location: 'Indonesia',
    period: '2020 — 2021',
    stack: ['Java', 'Spring Boot', 'Ruby on Rails', 'Kafka', 'Redis'],
    roles: [
      {
        title: 'Senior Software Engineer',
        period: 'Aug 2020 — Apr 2021',
        points: [
          'Led migration of legacy Ruby on Rails code to Java Spring Boot microservices.',
          'Introduced Redis for cache management and Kafka for event-driven processing.',
        ],
      },
    ],
  },
  {
    company: 'Software Engineer',
    companyNote: 'in Big Tech Companies',
    location: 'Jakarta, Indonesia',
    period: '2014 — 2020',
    stack: ['Java', 'Spring Boot', 'Angular', 'AWS SQS', 'AWS Lambda', 'E-wallet APIs', 'REST APIs'],
    roles: [
      {
        title: 'Moka',
        subtitle: 'Point-of-sale platform',
        period: 'Jul 2019 — Aug 2020',
        points: ['Integrated e-wallets and notification queuing using AWS SQS and AWS Lambda.'],
      },
      {
        title: 'DOKU',
        subtitle: 'PT Nusa Satu Inti Artha · Payment gateway',
        period: 'Apr 2017 — Jun 2019',
        points: ['Led refactoring of legacy architecture into microservices using Spring Boot and Angular.'],
      },
      {
        title: 'PT L7 Systems',
        subtitle: 'SaaS',
        period: 'May 2014 — Apr 2017',
        points: ['Developed Java-based Software as a Service applications, including APIs and an admin dashboard.'],
      },
    ],
  },
]

export type CaseStudy = {
  id: string
  company: string
  year: string
  title: string
  summary: string
  metric: { value: string; label: string }
  highlights: string[]
  stack: string[]
}

export const work: CaseStudy[] = [
  {
    id: 'investment',
    company: 'Ajaib',
    year: '2022 — 2023',
    title: 'High-throughput investment application backend',
    summary:
      'Designed the backend behind an investment application to stay fast during market spikes — while keeping the server footprint deliberately small.',
    metric: { value: '120K', label: 'requests per minute' },
    highlights: [
      'Low-latency request path designed for volatile market traffic',
      'Minimal server footprint to keep infrastructure cost predictable',
      'Validated with the in-house k6 load-testing pipeline',
    ],
    stack: ['Java', 'Spring Boot', 'Kafka', 'Redis'],
  },
  {
    id: 'teams',
    company: 'Ajaib',
    year: '2023 — 2026',
    title: 'Leading Platform, Money & US Stocks',
    summary:
      'Led three engineering teams delivering microservices, payment and brokerage integration products with banking and partner APIs.',
    metric: { value: '3', label: 'teams led' },
    highlights: [
      'Engineering standards & code review practices',
      'Weekly / monthly production cost and performance reviews',
      'Mentoring junior engineers toward consistent delivery',
    ],
    stack: ['Microservices', 'Payments', 'Brokerage APIs'],
  },
  {
    id: 'loadtest',
    company: 'Ajaib',
    year: '2022',
    title: 'Load-testing framework with performance history',
    summary:
      'Built a k6 + Jenkins framework so every team could load-test their services and compare results against historical reports.',
    metric: { value: 'Build Load Testing Framework', label: 'k6 + Jenkins CI' },
    highlights: [
      'Repeatable load tests as part of the CI pipeline',
      'Historical performance reports shared with engineering teams',
    ],
    stack: ['k6', 'Jenkins', 'CI/CD'],
  },
  {
    id: 'gojek',
    company: 'Gojek',
    year: '2020 — 2021',
    title: 'Rails monolith → Spring Boot microservices',
    summary:
      'Led the migration of legacy Ruby on Rails code to Java Spring Boot microservices, introducing caching and event-driven processing.',
    metric: { value: 'Framework Migration', label: 'Ruby on Rails → Java' },
    highlights: ['Redis for cache management', 'Kafka for event-driven processing'],
    stack: ['Java', 'Spring Boot', 'Kafka', 'Redis'],
  },
  {
    id: 'moka',
    company: 'Moka',
    year: '2019 — 2020',
    title: 'E-wallet integrations & notification queue',
    summary:
      'Integrated e-wallet payment providers and built asynchronous notification queuing on AWS serverless primitives.',
    metric: { value: 'SQS', label: '+ Lambda' },
    highlights: ['Third-party e-wallet integrations', 'Queue-based notifications for reliability'],
    stack: ['AWS SQS', 'AWS Lambda', 'Payments'],
  },
  {
    id: 'doku',
    company: 'DOKU',
    year: '2017 — 2019',
    title: 'Payment gateway architecture refactor',
    summary:
      'Led refactoring of a legacy payment architecture into Spring Boot microservices with an Angular front end.',
    metric: { value: 'Legacy →', label: 'microservices' },
    highlights: ['Service decomposition of legacy modules', 'Spring Boot services + Angular dashboard'],
    stack: ['Java', 'Spring Boot', 'Angular'],
  },
]

export const skills = [
  { group: 'Languages & Frameworks', items: ['Java', 'Spring Boot', 'Django', 'SQL'] },
  {
    group: 'Architecture',
    items: ['Microservices', 'Event-Driven Architecture', 'CQRS', 'Strategy Pattern', 'API Design'],
  },
  { group: 'Messaging & Caching', items: ['Apache Kafka', 'Redis', 'AWS SQS'] },
  { group: 'Cloud & DevOps', items: ['Docker', 'Jenkins', 'CI/CD', 'AWS Lambda'] },
  {
    group: 'Quality & Performance',
    items: ['Load Testing (k6)', 'SonarQube', 'Code Review', 'Performance Monitoring', 'Database Optimization'],
  },
  {
    group: 'Leadership',
    items: ['Team Leadership', 'Mentoring', 'Engineering Standards', 'Cross-functional Collaboration'],
  },
]

export const certifications = [
  'Software Architecture and Design of Modern Large Scale Systems',
  'Google AI Professional Certificate',
  'Complete Java SE 8 Developer Bootcamp',
  'Leadership: Practical Leadership Skills (Chris Croft)',
  'Complete 100 Mentorship Minutes (ADPList)',
]

export const education = [
  { title: 'Bachelor of Information Technology', place: 'Sanata Dharma University', period: '2009 — 2013' },
  { title: 'Front End Web Development', place: 'Hacktiv8 Indonesia', period: '2017' },
]

export const publication = {
  title:
    'Sistem Pemerolehan Informasi Data Gambar pada Dokumen Fotografi Menggunakan Struktur Data Inverted Index dan Pembobotan TF-IDF',
  note: 'Information retrieval for photographic documents using an inverted index and TF-IDF weighting.',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const

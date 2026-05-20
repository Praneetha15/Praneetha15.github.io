import type { ExperienceItem } from '../types';

/** Work experience entries in reverse-chronological order. */
export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'greenstand',
    role: 'Software Development Engineer',
    company: 'Greenstand',
    location: 'Remote, United States',
    startDate: 'Aug 2025',
    endDate: 'Present',
    bullets: [
      'Built a GenAI data pipeline on AWS Bedrock with Python Lambda orchestration and DynamoDB state management; implemented automated intent routing with fallback escalation and answer-quality telemetry surfacing regressions before contributor impact.',
      'Designed a multi-stage RAG pipeline (ingestion, chunking, embedding, retrieval, synthesis) with Pinecone and Redis semantic caching, reducing query latency from 3.1 s to 1.8 s at 89 % accuracy; automated regression alerts reduced MTTR by 60 % and prevented production incidents.',
      'Deployed Kubernetes infrastructure for a globally distributed platform with circuit breakers and rolling deployments, maintaining 99.8 % uptime at sub-2 s p95 latency with full SLI/SLO coverage.',
      'Architected prompt engineering pipelines with system prompt design, dynamic context injection, and guardrails for response safety and tone consistency, ensuring reliable, production-grade LLM output quality across diverse user intents.',
      'Built an authentication microservice using Node.js and Keycloak for SSO and role-based access control (RBAC), containerized with Docker Compose for multi-service orchestration.',
    ],
    tags: ['AWS Bedrock', 'Python', 'Lambda', 'RAG', 'Pinecone', 'Redis', 'Kubernetes', 'DynamoDB', 'Keycloak', 'Node.js', 'Docker'],
  },
  {
    id: 'superstars',
    role: 'Software Developer Intern',
    company: 'Superstars, Inc.',
    location: 'Remote, United States',
    startDate: 'Jan 2025',
    endDate: 'Apr 2025',
    bullets: [
      'Created application-wide reusable Angular UI components and a master layout system using content projection, reducing code duplication by 40 % across job-posting and connection-management modules.',
      'Optimized database queries on the job_postings table by creating a composite index on (status, location, posted_date), reducing query time from 840 ms to 195 ms for filtered job searches.',
      'Built RESTful API endpoints with Node.js and MySQL featuring connection pooling for efficient concurrent request handling, JWT-based authentication, and optimized database queries.',
      'Developed a video-editing feature with text overlays using Konva.js and FFmpeg.Wasm, improving mobile completion rates by 45 % through targeted performance optimization.',
      'Designed an A/B experimentation framework with statistical validation (t-tests, chi-square); implemented event instrumentation, variant tracking, and automated metric aggregation pipelines for data-informed product decisions.',
    ],
    tags: ['Node.js', 'MySQL', 'Angular', 'JWT', 'REST APIs', 'Konva.js', 'FFmpeg.Wasm', 'A/B Testing'],
  },
  {
    id: 'indpower',
    role: 'Full-Stack Developer',
    company: 'Indpower',
    location: 'Remote, India',
    startDate: 'Dec 2022',
    endDate: 'Jul 2023',
    bullets: [
      'Collaborated with stakeholders to build the company website in React, applying optimization techniques that improved Lighthouse performance score by 40 %.',
      'Designed a modular SEO architecture with React Helmet and TypeScript to dynamically generate structured JSON-LD metadata across pages, improving search-engine rankings and client inquiries.',
    ],
    tags: ['React', 'TypeScript', 'SEO', 'JSON-LD', 'Performance'],
  },
];

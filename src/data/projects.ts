import type { ProjectItem } from '../types';

/** Project entries — featured items appear first. */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexus',
    title: 'Nexus',
    subtitle: 'Multi-Agent Conversational Intelligence Platform',
    description: [
      'Architected a graph-based multi-agent chatbot on AWS Strands, implementing a supervisor agent that dynamically routes tasks across purpose-built sub-agents for concurrent user sessions.',
      'Integrated AgentCore Memory via the Strands AgentCoreMemorySessionManager as the session layer; maintained per-session conversation history with strict per-agent memory scoping across parallel graph branches, preventing cross-session state pollution.',
      'Engineered HITL interrupts enabling agents to pause mid-graph, prompt users for clarification, and resume from the preserved AgentCore session with full execution context intact and zero graph reinitialization.',
      'Built an S3-backed ingestion layer supporting multimodal uploads (PDFs, CSVs, images) with zero cross-session data leakage.',
    ],
    tags: ['Agentic AI', 'AWS Strands', 'Python', 'Amazon S3', 'React', 'AgentCore', 'Graph Architecture'],
    accent: 'brand',
    featured: true,
  },
  {
    id: 'marketsignal',
    title: 'MarketSignal AI',
    subtitle: 'Multi-Agent Market Intelligence System',
    description: [
      'Architected a multi-agent AI system with inter-agent communication using Python on Azure OpenAI, implementing 5 autonomous agents orchestrated through Azure Functions event-driven workflows and advanced prompt engineering.',
      'Implemented serverless backend APIs using Python Azure Functions and API Management, integrating OpenAI agents with Azure SQL Database for insights persistence and Blob Storage for unstructured data management.',
      'Built real-time market dashboards, customer insight pages, and an interactive chatbot in React that visualized agent outputs and allowed scenario-based banking queries with sub-2-second response latency.',
    ],
    tags: ['Agentic AI', 'Azure OpenAI', 'Python', 'React', 'Azure Functions', 'Azure SQL', 'Serverless'],
    accent: 'accent',
    featured: true,
  },
  {
    id: 'gatorevents',
    title: 'GatorEvents',
    subtitle: 'Full-Stack Event Management Application',
    description: [
      'Developed full-stack application using React and Express.js REST APIs with secure JWT authentication via HTTP-only cookies.',
      'Implemented a robust Express.js backend, integrating MySQL and AWS S3 for reliable data management and image storage.',
      'Deployed the application using a CI/CD pipeline with GitHub Actions, enabling automated builds, testing, and deployments.',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'AWS S3', 'AWS RDS', 'JWT', 'GitHub Actions', 'CI/CD'],
    accent: 'cyan',
    featured: false,
  },
  {
    id: 'lsm-kvstore',
    title: 'LSM-Tree Key-Value Store',
    subtitle: 'Production-Grade Persistent Storage Engine in Go',
    description: [
      'Built a persistent KV store using LSM-tree architecture with Write-Ahead Logging, in-memory memtables, immutable SSTables, and size-tiered compaction; reduced read amplification from 12 to 3–4 SSTable reads across benchmark workloads.',
      'Integrated Bloom-filter-based SSTable pruning, reducing disk reads during negative-key lookups by ~70 %.',
      'Implemented concurrent compaction, checksum-based corruption detection, and idempotent WAL replay with checkpointing; verified zero data loss across fault-injection testing and benchmarked against BoltDB and Badger on write amplification and p99 read latency.',
    ],
    tags: ['Go', 'LSM-Tree', 'WAL', 'SSTables', 'Bloom Filters', 'Systems Programming', 'BoltDB'],
    accent: 'purple',
    featured: false,
  },
];

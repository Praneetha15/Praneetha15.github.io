import type { SkillCategory } from '../types';

/** Skill taxonomy mapped to icon keys consumed by the Skills section. */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: 'Languages',
    icon: 'Code2',
    skills: ['Python', 'Go', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C++', 'Bash'],
  },
  {
    label: 'Full-Stack & APIs',
    icon: 'Layers',
    skills: ['React', 'Angular', 'Node.js', 'FastAPI', 'Express.js', 'REST APIs', 'GraphQL', 'gRPC'],
  },
  {
    label: 'AI & Machine Learning',
    icon: 'Brain',
    skills: ['AWS Bedrock', 'Azure OpenAI', 'LangChain', 'Strands', 'RAG Pipelines', 'Pinecone', 'ChromaDB', 'PyTorch', 'scikit-learn'],
  },
  {
    label: 'Cloud & Infrastructure',
    icon: 'Cloud',
    skills: ['AWS (S3, Lambda, EKS, Bedrock, API Gateway)', 'Azure Functions', 'Kubernetes', 'Docker', 'CI/CD', 'GitHub Actions'],
  },
  {
    label: 'Distributed Systems & Data',
    icon: 'Database',
    skills: ['Apache Kafka', 'Redis', 'PostgreSQL', 'DynamoDB', 'MongoDB', 'Elasticsearch', 'Azure SQL'],
  },
  {
    label: 'Certifications',
    icon: 'Award',
    skills: ['AWS Certified Solutions Architect – Associate'],
  },
];

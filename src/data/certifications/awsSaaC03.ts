import { ACRONYMS } from '../acronyms';
import { AWS_SERVICES } from '../awsServices';
import { DOMAINS } from '../domains';
import { VERIFIED_QUESTIONS } from '../questions';
import { AWS_SERVICE_CATEGORIES } from '../../lib/serviceQuiz';
import type { CertificationPack } from '../../types/certification';

export const AWS_SAA_C03_PACK: CertificationPack = {
  id: 'aws-saa-c03',
  code: 'SAA-C03',
  vendor: 'AWS',
  title: 'AWS Certified Solutions Architect - Associate',
  shortTitle: 'Solutions Architect Associate',
  description:
    'Scenario-driven architecture practice covering secure, resilient, high-performing, and cost-optimized AWS workloads with 2024 to 2026 services.',
  passingScorePct: 72,
  passingScoreLabel: '72% (720/1000 scaled)',
  examMinutesPerQuestion: 2,
  latestFeatureLabel: 'Latest AWS',
  domains: DOMAINS,
  questions: VERIFIED_QUESTIONS,
  acronyms: ACRONYMS,
  services: AWS_SERVICES,
  serviceCategories: AWS_SERVICE_CATEGORIES,
  aiPromptContext: {
    roleDescription:
      'AWS Certified Solutions Architect – Associate (SAA-C03) exam author',
    latestHighlights:
      'latest 2024-2026 AWS services (such as Amazon S3 Tables, S3 Vectors, S3 Express One Zone, S3 Metadata, Aurora DSQL, Aurora Serverless v2 scale-to-zero, EKS Auto Mode, EKS Pod Identity, Lambda Managed Instances, Lambda Durable Functions, Lambda SnapStart, Bedrock Guardrails/Knowledge Bases/AgentCore, CloudFront VPC Origins & OAC, DynamoDB MRSC & Warm Throughput, VPC Lattice, EventBridge Pipes, ElastiCache for Valkey, Organizations RCPs)',
    deprecatedRules:
      'Never recommend deprecated CloudFront Origin Access Identity (OAI); always use OAC or VPC Origins.',
    topicSuggestions: [
      'Amazon Aurora DSQL',
      'S3 Tables & S3 Vectors',
      'Bedrock Guardrails & AgentCore',
      'Lambda Durable Functions',
      'EKS Auto Mode',
      'CloudFront VPC Origins & OAC',
    ],
  },
};

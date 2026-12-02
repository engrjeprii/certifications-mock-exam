import type { Question } from '../types/question';

export type AwsServiceCategory =
  | 'Compute'
  | 'Storage'
  | 'Database & Analytics'
  | 'Networking & Edge'
  | 'Security & Identity'
  | 'Integration & AI'
  | 'Cost & Governance';

export interface AwsServiceHint {
  name: string;
  aliases?: string[];
  category: AwsServiceCategory;
  useHint: string;
  bestFor: string;
  isLatest?: boolean;
}

export const AWS_SERVICES: AwsServiceHint[] = [
  {
    name: 'Amazon API Gateway',
    aliases: ['API Gateway'],
    category: 'Networking & Edge',
    useHint:
      'Fully managed front door to create, publish, throttle, and secure REST, HTTP, and WebSocket APIs at scale.',
    bestFor: 'Serverless APIs backed by Lambda, HTTP endpoints, or private VPC links (29s default timeout).',
  },
  {
    name: 'Amazon Athena',
    aliases: ['Athena'],
    category: 'Database & Analytics',
    useHint:
      'Serverless interactive SQL query engine that reads Parquet, Iceberg, JSON, and CSV directly from Amazon S3.',
    bestFor: 'Ad-hoc SQL analytics over S3 data lakes and S3 Tables without managing clusters.',
  },
  {
    name: 'Amazon Aurora',
    aliases: ['Aurora', 'Aurora MySQL', 'Aurora PostgreSQL'],
    category: 'Database & Analytics',
    useHint:
      'Cloud-native MySQL and PostgreSQL-compatible database with auto-scaling storage up to 128 TiB across 3 AZs.',
    bestFor: 'High-throughput enterprise relational workloads needing fast failover and up to 15 read replicas.',
  },
  {
    name: 'Amazon Aurora DSQL',
    aliases: ['Aurora DSQL', 'DSQL'],
    category: 'Database & Analytics',
    useHint:
      'Serverless, distributed PostgreSQL-compatible SQL database with active-active multi-Region writes and strong consistency.',
    bestFor: 'Global relational apps needing ACID transactions across Regions without replication lag or failover ops.',
    isLatest: true,
  },
  {
    name: 'Amazon Aurora Global Database',
    aliases: ['Aurora Global Database'],
    category: 'Database & Analytics',
    useHint:
      'Single Aurora cluster spanning up to 5 secondary AWS Regions with sub-second storage-level physical replication.',
    bestFor: 'Disaster recovery (<1 min RPO) and low-latency local reads across Regions (single writer Region).',
  },
  {
    name: 'Amazon Aurora Read Replicas',
    aliases: ['Aurora Replicas', 'Aurora Reader Endpoint', 'Aurora Auto Scaling'],
    category: 'Database & Analytics',
    useHint:
      'Low-latency read nodes sharing the Aurora cluster volume behind one load-balanced Reader Endpoint.',
    bestFor: 'Offloading heavy SELECT analytics and automatically scaling read capacity out and in.',
  },
  {
    name: 'Amazon Aurora Serverless v2',
    aliases: ['Aurora Serverless v2', 'Aurora Serverless'],
    category: 'Database & Analytics',
    useHint:
      'On-demand Aurora compute scaling instantaneously in fine-grained ACUs down to 0 ACU (scale-to-zero).',
    bestFor: 'Spiky workloads and idle dev/test/staging databases that pause compute billing automatically.',
    isLatest: true,
  },
  {
    name: 'Amazon Bedrock',
    aliases: ['Bedrock'],
    category: 'Integration & AI',
    useHint:
      'Managed serverless API for foundation models from Amazon, Anthropic, Meta, Mistral, and others with enterprise privacy.',
    bestFor: 'Building generative AI features without managing GPU infrastructure.',
  },
  {
    name: 'Amazon Bedrock AgentCore',
    aliases: ['Bedrock AgentCore', 'AgentCore'],
    category: 'Integration & AI',
    useHint:
      'Managed production runtime for framework-agnostic AI agents with microVM session isolation, VPC PrivateLink, and multi-hour execution.',
    bestFor: 'Deploying autonomous AI agents (LangGraph, CrewAI, Strands) with strict per-tenant isolation.',
    isLatest: true,
  },
  {
    name: 'Amazon Bedrock Guardrails',
    aliases: ['Bedrock Guardrails', 'Guardrails'],
    category: 'Security & Identity',
    useHint:
      'Policy control plane that masks PII, blocks denied topics, and checks hallucination grounding on prompts and responses.',
    bestFor: 'Enforcing safety, compliance, and PII redaction across Bedrock models and Knowledge Bases.',
    isLatest: true,
  },
  {
    name: 'Amazon Bedrock Knowledge Bases',
    aliases: ['Bedrock Knowledge Bases', 'Knowledge Bases'],
    category: 'Integration & AI',
    useHint:
      'Managed RAG pipeline that chunks documents, generates embeddings, stores vectors (including S3 Vectors), and retrieves context.',
    bestFor: 'Grounding LLM responses on private S3 documents without writing custom ingestion pipelines.',
    isLatest: true,
  },
  {
    name: 'Bedrock Prompt Caching & Batch Inference',
    aliases: ['Prompt Caching', 'Batch Inference', 'Bedrock Prompt Caching'],
    category: 'Cost & Governance',
    useHint:
      'Prompt Caching discounts repeated long context prefixes up to 90%; Batch Inference runs async bulk jobs at ~50% lower token cost.',
    bestFor: 'Cutting Bedrock token bills on static system handbooks or overnight bulk summarization.',
    isLatest: true,
  },
  {
    name: 'Amazon CloudFront',
    aliases: ['CloudFront'],
    category: 'Networking & Edge',
    useHint:
      'Global CDN caching static and dynamic HTTP/HTTPS content at edge locations with free AWS origin-to-edge data transfer.',
    bestFor: 'Lowering global latency, absorbing traffic spikes, and reducing S3/ALB internet egress bills.',
  },
  {
    name: 'CloudFront Origin Access Control (OAC)',
    aliases: ['Origin Access Control', 'OAC'],
    category: 'Security & Identity',
    useHint:
      'SigV4 request-signing security control ensuring S3 origins accept reads only from your CloudFront distribution.',
    bestFor: 'Blocking direct public S3 access, including SSE-KMS encrypted buckets (replaces legacy OAI).',
    isLatest: true,
  },
  {
    name: 'CloudFront VPC Origins',
    aliases: ['CloudFront VPC Origins', 'VPC origin', 'VPC Origins'],
    category: 'Networking & Edge',
    useHint:
      'Connects CloudFront directly over AWS private networking to ALBs, NLBs, or EC2 instances placed inside private subnets.',
    bestFor: 'Keeping origin load balancers completely off the public internet with no custom secret headers.',
    isLatest: true,
  },
  {
    name: 'CloudFront Functions',
    aliases: ['CloudFront Functions'],
    category: 'Networking & Edge',
    useHint:
      'Sub-millisecond lightweight JavaScript runtime at CloudFront edge locations for URL rewrites, header checks, and redirects.',
    bestFor: 'High-scale, low-cost edge HTTP manipulation without full Lambda@Edge overhead.',
  },
  {
    name: 'Amazon Cognito',
    aliases: ['Cognito', 'Cognito User Pool', 'Cognito Identity Pool'],
    category: 'Security & Identity',
    useHint:
      'Consumer app identity service: User Pools handle sign-up/JWTs; Identity Pools vend temporary STS credentials for AWS resources.',
    bestFor: 'Mobile and web app user auth with social login and direct S3/API access.',
  },
  {
    name: 'Amazon Data Lifecycle Manager (DLM)',
    aliases: ['Data Lifecycle Manager', 'DLM'],
    category: 'Storage',
    useHint:
      'Automated policy engine to schedule creation, retention, copying, and deletion of EBS snapshots and EBS-backed AMIs.',
    bestFor: 'Simple scheduled EBS snapshot management (use AWS Backup for multi-service policies).',
  },
  {
    name: 'Amazon DynamoDB',
    aliases: ['DynamoDB'],
    category: 'Database & Analytics',
    useHint:
      'Serverless NoSQL key-value and document database delivering consistent single-digit millisecond latency at any scale.',
    bestFor: 'High-concurrency OLTP key-value lookups, session stores, and serverless state.',
  },
  {
    name: 'DynamoDB Accelerator (DAX)',
    aliases: ['DynamoDB Accelerator', 'DAX'],
    category: 'Database & Analytics',
    useHint:
      'Fully managed in-memory cache sitting transparently in front of DynamoDB without changing DynamoDB API calls.',
    bestFor: 'Read-heavy DynamoDB tables needing microsecond read latency on hot keys.',
  },
  {
    name: 'DynamoDB Global Tables',
    aliases: ['Global Tables', 'Multi-Region Strong Consistency', 'MRSC'],
    category: 'Database & Analytics',
    useHint:
      'Active-active multi-Region DynamoDB replication supporting either low-latency eventual consistency or zero-RPO Multi-Region Strong Consistency (MRSC).',
    bestFor: 'Global active-active key-value apps needing local fast reads/writes or zero-RPO consistency.',
    isLatest: true,
  },
  {
    name: 'DynamoDB Standard-IA',
    aliases: ['Standard-IA', 'DynamoDB Standard-Infrequent Access'],
    category: 'Cost & Governance',
    useHint:
      'DynamoDB table class cutting storage costs by up to 60% in exchange for slightly higher per-request read/write pricing.',
    bestFor: 'Large tables where storage makes up more than 50% of the monthly DynamoDB bill.',
  },
  {
    name: 'DynamoDB Warm Throughput',
    aliases: ['Warm Throughput'],
    category: 'Database & Analytics',
    useHint:
      'Pre-warms DynamoDB table partitions to a target RPS floor ahead of known massive traffic spikes.',
    bestFor: 'Preventing cold-partition throttling during instant 100x bursts such as ticket drops.',
    isLatest: true,
  },
  {
    name: 'Amazon EBS',
    aliases: ['EBS', 'Elastic Block Store'],
    category: 'Storage',
    useHint:
      'Persistent network-attached block volumes for EC2 instances within a single Availability Zone (gp3 default, io2 high IOPS, st1/sc1 HDD).',
    bestFor: 'OS boot volumes, databases on EC2, and durable single-AZ block storage.',
  },
  {
    name: 'Amazon EBS io2 Block Express',
    aliases: ['io2 Block Express', 'EBS io2'],
    category: 'Storage',
    useHint:
      'SAN-in-the-cloud EBS tier delivering up to 256,000 IOPS, 4,000 MB/s throughput, sub-ms latency, and 99.999% durability.',
    bestFor: 'Mission-critical SAP HANA, Oracle, and high-IOPS persistent EC2 databases.',
  },
  {
    name: 'Amazon EC2',
    aliases: ['EC2', 'EC2 instance', 'EC2 instances'],
    category: 'Compute',
    useHint:
      'Resizable virtual servers with full OS control across general-purpose, compute, memory, storage, and GPU families.',
    bestFor: 'Custom OS/kernel workloads, lift-and-shift apps, and specialized compute hardware.',
  },
  {
    name: 'EC2 Auto Scaling',
    aliases: ['Auto Scaling', 'Auto Scaling group', 'ASG'],
    category: 'Compute',
    useHint:
      'Automatically launches or terminates EC2 instances across AZs based on demand, schedules, and EC2 or ELB health checks.',
    bestFor: 'Elastic, self-healing EC2 fleets behind a load balancer.',
  },
  {
    name: 'EC2 Instance Store',
    aliases: ['Instance Store', 'NVMe Instance Store'],
    category: 'Storage',
    useHint:
      'Physically attached local NVMe SSDs on the EC2 host offering ultra-high IOPS, erased on instance stop or failure.',
    bestFor: 'Temporary scratch space, caches, and replicated buffers (never permanent solo data).',
  },
  {
    name: 'EC2 Placement Groups',
    aliases: ['Placement Group', 'Cluster Placement Group', 'Spread Placement Group', 'Partition Placement Group'],
    category: 'Compute',
    useHint:
      'Controls EC2 hardware placement: Cluster (lowest latency, 1 AZ), Partition (rack-isolated big data), Spread (distinct hardware HA).',
    bestFor: 'HPC/MPI networking speed (Cluster) or hardware fault isolation (Spread/Partition).',
  },
  {
    name: 'EC2 Spot Instances',
    aliases: ['Spot Instances', 'Spot capacity'],
    category: 'Cost & Governance',
    useHint:
      'Unused EC2 capacity sold at up to 90% discount with a 2-minute interruption warning when AWS reclaims capacity.',
    bestFor: 'Stateless, fault-tolerant batch jobs, CI runners, and diversified rendering fleets.',
  },
  {
    name: 'Amazon ECR',
    aliases: ['ECR'],
    category: 'Compute',
    useHint:
      'Managed private container image registry tightly integrated with IAM, ECS, EKS, and Inspector CVE scanning.',
    bestFor: 'Storing, scanning, and pulling Docker/OCI images inside AWS.',
  },
  {
    name: 'Amazon ECS',
    aliases: ['ECS', 'ECS Fargate'],
    category: 'Compute',
    useHint:
      'AWS-native container orchestrator with zero control-plane fees; run tasks on EC2 or serverless AWS Fargate.',
    bestFor: 'Teams wanting simple, deeply integrated AWS containers without Kubernetes complexity.',
  },
  {
    name: 'Amazon EFS',
    aliases: ['EFS', 'EFS Elastic Throughput', 'Elastic Throughput'],
    category: 'Storage',
    useHint:
      'Serverless Multi-AZ POSIX NFS file system that grows automatically; Elastic Throughput handles spiky traffic with no provisioning.',
    bestFor: 'Shared Linux file storage across multiple EC2 instances, ECS Fargate tasks, or Lambda.',
  },
  {
    name: 'Amazon EKS',
    aliases: ['EKS', 'EKS Anywhere'],
    category: 'Compute',
    useHint:
      'Managed Kubernetes control plane for portable container workloads using standard Kubernetes APIs and ecosystem tools.',
    bestFor: 'Organizations standardized on Kubernetes manifests, Helm, and CRDs.',
  },
  {
    name: 'Amazon EKS Auto Mode',
    aliases: ['EKS Auto Mode'],
    category: 'Compute',
    useHint:
      'Turns EKS node provisioning, autoscaling, OS AMI patching, and core storage/LB add-ons over to AWS management.',
    bestFor: 'Keeping Kubernetes portability without maintaining EC2 node groups or cluster controllers.',
    isLatest: true,
  },
  {
    name: 'Elastic Fabric Adapter (EFA)',
    aliases: ['Elastic Fabric Adapter', 'EFA'],
    category: 'Networking & Edge',
    useHint:
      'High-speed OS-bypass network interface enabling low-jitter MPI communication between EC2 instances in a Cluster Placement Group.',
    bestFor: 'Tightly coupled HPC simulations and distributed multi-node ML training.',
  },
  {
    name: 'Amazon ElastiCache',
    aliases: ['ElastiCache'],
    category: 'Database & Analytics',
    useHint:
      'Managed in-memory caching service (Valkey, Redis OSS, Memcached) delivering sub-millisecond reads inside your VPC.',
    bestFor: 'Offloading repetitive relational SQL queries, storing session state, and leaderboards.',
  },
  {
    name: 'Amazon ElastiCache for Valkey',
    aliases: ['ElastiCache for Valkey', 'Valkey'],
    category: 'Cost & Governance',
    useHint:
      'Open-source Redis-compatible in-memory engine priced 20 to 30% lower than ElastiCache for Redis OSS.',
    bestFor: 'Cutting caching costs with zero client code changes on Redis OSS workloads.',
    isLatest: true,
  },
  {
    name: 'Amazon EMR',
    aliases: ['EMR', 'EMR Spark'],
    category: 'Database & Analytics',
    useHint:
      'Managed big-data cluster framework running Apache Spark, Hive, Presto, and Flink over EC2, EKS, or EMR Serverless.',
    bestFor: 'Petabyte-scale distributed Spark ETL, data processing, and genomics.',
  },
  {
    name: 'Amazon EventBridge',
    aliases: ['EventBridge'],
    category: 'Integration & AI',
    useHint:
      'Serverless many-to-many event bus routing AWS, SaaS, and custom events via content-based rules and cron schedules.',
    bestFor: 'Decoupled event-driven architectures fanning out filtered events to multiple targets.',
  },
  {
    name: 'Amazon EventBridge Pipes',
    aliases: ['EventBridge Pipes'],
    category: 'Integration & AI',
    useHint:
      'Managed 1-to-1 point-to-point connector (Source, Filter, Enrich, Target) between queues/streams and downstream targets.',
    bestFor: 'Filtering and enriching SQS, Kinesis, or DynamoDB Streams without writing polling Lambda glue.',
    isLatest: true,
  },
  {
    name: 'AWS Fargate',
    aliases: ['Fargate'],
    category: 'Compute',
    useHint:
      'Serverless pay-per-task container compute for ECS and EKS with no EC2 servers to patch or scale.',
    bestFor: 'Running containers without managing underlying EC2 hosts.',
  },
  {
    name: 'Amazon FSx for Lustre',
    aliases: ['FSx for Lustre'],
    category: 'Storage',
    useHint:
      'High-performance POSIX parallel file system reaching hundreds of GB/s and syncing natively with S3 buckets.',
    bestFor: 'Compute-intensive Linux HPC, ML training, and media rendering over S3 datasets.',
  },
  {
    name: 'Amazon FSx for Windows File Server',
    aliases: ['FSx for Windows', 'FSx for Windows File Server'],
    category: 'Storage',
    useHint:
      'Fully managed native Microsoft Windows SMB file shares with Active Directory ACLs and DFS support.',
    bestFor: 'Windows enterprise file shares and lift-and-shift .NET workloads.',
  },
  {
    name: 'Application Load Balancer (ALB)',
    aliases: ['Application Load Balancer', 'ALB', 'ALBs'],
    category: 'Networking & Edge',
    useHint:
      'Layer 7 HTTP/HTTPS/gRPC load balancer routing traffic by URL path, host header, or query string to EC2, ECS, or Lambda.',
    bestFor: 'Microservices, web apps, container routing, and application-level /health checks.',
  },
  {
    name: 'Gateway Load Balancer (GWLB)',
    aliases: ['Gateway Load Balancer', 'GWLB', 'GWLBE'],
    category: 'Networking & Edge',
    useHint:
      'Layer 3/4 GENEVE load balancer scaling third-party virtual firewall and IDS/IPS appliances inline via route-table endpoints.',
    bestFor: 'Transparent inline deep-packet inspection with third-party security appliances.',
  },
  {
    name: 'Network Load Balancer (NLB)',
    aliases: ['Network Load Balancer', 'NLB', 'NLBs'],
    category: 'Networking & Edge',
    useHint:
      'Layer 4 TCP/UDP load balancer handling millions of requests/sec at ultra-low latency with static Elastic IPs and PrivateLink.',
    bestFor: 'Extreme TCP/UDP performance, static IPs, and exposing AWS PrivateLink services.',
  },
  {
    name: 'AWS Global Accelerator',
    aliases: ['Global Accelerator'],
    category: 'Networking & Edge',
    useHint:
      'Provides two static global Anycast IPs routing TCP/UDP traffic over the AWS backbone with instant edge failover.',
    bestFor: 'Non-HTTP global apps, firewall IP allowlisting, and bypassing sticky client DNS TTL caches.',
  },
  {
    name: 'AWS Glue',
    aliases: ['Glue', 'Glue DataBrew', 'Glue PySpark'],
    category: 'Database & Analytics',
    useHint:
      'Serverless data catalog, PySpark ETL engine, and visual DataBrew preparation service for analytics pipelines.',
    bestFor: 'Schema discovery and scheduled batch/streaming ETL into data lakes or Redshift.',
  },
  {
    name: 'AWS Graviton',
    aliases: ['Graviton'],
    category: 'Compute',
    useHint:
      'AWS-designed ARM64 processors delivering significantly better price-performance across EC2, Lambda, Fargate, RDS, and ElastiCache.',
    bestFor: 'Immediate 20 to 40% cost-performance gains on Linux/container/managed database workloads.',
  },
  {
    name: 'Amazon GuardDuty',
    aliases: ['GuardDuty'],
    category: 'Security & Identity',
    useHint:
      'Continuous ML threat detection analyzing CloudTrail, VPC Flow Logs, DNS logs, S3, and EKS for compromised credentials or crypto mining.',
    bestFor: 'Zero-agent threat monitoring across AWS accounts.',
  },
  {
    name: 'AWS IAM',
    aliases: ['IAM'],
    category: 'Security & Identity',
    useHint:
      'Core identity, role, and fine-grained permission policy control plane governing who can call which AWS APIs.',
    bestFor: 'Least-privilege roles, temporary credentials, and resource policies.',
  },
  {
    name: 'AWS IAM Access Analyzer',
    aliases: ['IAM Access Analyzer', 'Access Analyzer'],
    category: 'Security & Identity',
    useHint:
      'Audits external/internal resource sharing, flags unused IAM roles and keys, and generates least-privilege policies from CloudTrail.',
    bestFor: 'Finding unintended public/cross-account access and trimming unused permissions.',
    isLatest: true,
  },
  {
    name: 'AWS IAM Identity Center',
    aliases: ['IAM Identity Center', 'AWS SSO'],
    category: 'Security & Identity',
    useHint:
      'Central workforce SSO service integrating Okta/Entra ID (SAML + SCIM) with AWS Organizations permission sets across accounts.',
    bestFor: 'Workforce human login to AWS Console and temporary CLI credentials across multi-account orgs.',
  },
  {
    name: 'Amazon Inspector',
    aliases: ['Inspector'],
    category: 'Security & Identity',
    useHint:
      'Automated vulnerability scanner continuously checking EC2 instances, ECR container images, and Lambda functions for software CVEs.',
    bestFor: 'Continuous CVE patching visibility and unintended EC2 network reachability checks.',
  },
  {
    name: 'Amazon Kinesis Data Firehose',
    aliases: ['Kinesis Data Firehose', 'Data Firehose', 'Firehose'],
    category: 'Integration & AI',
    useHint:
      'Serverless streaming delivery service that buffers, transforms, and loads real-time records straight into S3, Redshift, or OpenSearch.',
    bestFor: 'Zero-administration streaming ingestion without managing shards or consumers.',
  },
  {
    name: 'AWS KMS',
    aliases: ['KMS', 'KMS multi-Region', 'S3 Bucket Keys'],
    category: 'Security & Identity',
    useHint:
      'Managed encryption key service; CMKs allow custom key policies and separation of duties, while S3 Bucket Keys cut KMS call costs up to 99%.',
    bestFor: 'Centralized encryption-at-rest control, auditability, and multi-Region active-active decryption.',
  },
  {
    name: 'AWS Lambda',
    aliases: ['Lambda'],
    category: 'Compute',
    useHint:
      'Serverless event-driven compute running code per request for up to 15 minutes with automatic scaling to zero.',
    bestFor: 'Event handlers, API backends, S3/SQS triggers, and short stateless functions.',
  },
  {
    name: 'AWS Lambda Durable Functions',
    aliases: ['Lambda Durable Functions', 'Durable Functions'],
    category: 'Compute',
    useHint:
      'Checkpointed stateful execution directly inside Lambda code allowing retries and zero-cost waits up to 1 year.',
    bestFor: 'Long-running multi-step workflows and human approvals in Python/TS without authoring ASL JSON.',
    isLatest: true,
  },
  {
    name: 'AWS Lambda Managed Instances',
    aliases: ['Lambda Managed Instances'],
    category: 'Compute',
    useHint:
      'Runs Lambda functions on AWS-managed EC2 compute so steady workloads can use specialized hardware, EC2 Savings Plans, or Spot.',
    bestFor: 'High-volume 24/7 Lambda or accelerator workloads wanting EC2 economics without managing servers.',
    isLatest: true,
  },
  {
    name: 'AWS Lambda SnapStart',
    aliases: ['Lambda SnapStart', 'SnapStart'],
    category: 'Compute',
    useHint:
      'Snapshots initialized Firecracker microVM state on published Python, .NET, and Java versions to deliver sub-second cold starts.',
    bestFor: 'Eliminating multi-second init cold starts without paying for 24/7 Provisioned Concurrency.',
    isLatest: true,
  },
  {
    name: 'Amazon Macie',
    aliases: ['Macie'],
    category: 'Security & Identity',
    useHint:
      'Managed data security service using ML and pattern matching to discover PII, PHI, and financial secrets inside S3 buckets.',
    bestFor: 'Automated sensitive data discovery and S3 security posture auditing.',
  },
  {
    name: 'NAT Gateway',
    aliases: ['NAT Gateway'],
    category: 'Networking & Edge',
    useHint:
      'Managed AZ-resilient gateway allowing private subnet resources to initiate outbound internet calls (charges hourly + per GB).',
    bestFor: 'Outbound internet egress from private subnets (pair with free S3/DynamoDB Gateway Endpoints to save cost).',
  },
  {
    name: 'AWS Network Firewall',
    aliases: ['Network Firewall'],
    category: 'Security & Identity',
    useHint:
      'Managed stateful VPC firewall performing domain filtering, IPS signatures, and north-south/east-west packet inspection.',
    bestFor: 'VPC-level stateful traffic filtering and domain allowlisting without third-party appliances.',
  },
  {
    name: 'Amazon OpenSearch Service',
    aliases: ['OpenSearch', 'OpenSearch Service'],
    category: 'Database & Analytics',
    useHint:
      'Managed search, log analytics, and vector k-NN engine supporting interactive dashboards and full-text search.',
    bestFor: 'Low-latency full-text log search and high-QPS hybrid keyword + vector retrieval.',
  },
  {
    name: 'AWS Organizations',
    aliases: ['Organizations', 'Resource Control Policy', 'Resource Control Policies', 'RCP', 'RCPs', 'SCP', 'SCPs'],
    category: 'Security & Identity',
    useHint:
      'Multi-account governance hub: SCPs cap what your accounts’ identities can do; RCPs cap who can access your resources.',
    bestFor: 'Enterprise data perimeters, consolidated billing, and organization-wide guardrails.',
    isLatest: true,
  },
  {
    name: 'AWS PrivateLink',
    aliases: ['PrivateLink', 'Interface VPC Endpoint', 'VPC Endpoint Service'],
    category: 'Networking & Edge',
    useHint:
      'Exposes AWS services or private NLB-backed SaaS endpoints across accounts over private AWS networking, even with overlapping CIDRs.',
    bestFor: 'Zero-internet cross-account SaaS connectivity and private access to AWS APIs.',
  },
  {
    name: 'Amazon RDS',
    aliases: ['RDS', 'RDS Multi-AZ'],
    category: 'Database & Analytics',
    useHint:
      'Managed relational databases (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) automating backups, patching, and Multi-AZ HA.',
    bestFor: 'Standard managed relational databases where full engine compatibility is needed.',
  },
  {
    name: 'Amazon RDS Multi-AZ DB Cluster',
    aliases: ['Multi-AZ DB Cluster'],
    category: 'Database & Analytics',
    useHint:
      'One writer and two readable standby instances across 3 AZs with sub-35-second failover and faster commits.',
    bestFor: 'RDS PostgreSQL/MySQL needing readable standbys and faster failover than traditional 2-AZ instances.',
  },
  {
    name: 'Amazon RDS Proxy',
    aliases: ['RDS Proxy'],
    category: 'Database & Analytics',
    useHint:
      'Fully managed connection pooler sitting in front of RDS/Aurora that multiplexes connections and cuts failover time up to 66%.',
    bestFor: 'Serverless Lambda workloads hitting database max_connections limits.',
  },
  {
    name: 'Amazon Redshift',
    aliases: ['Redshift', 'Redshift RA3'],
    category: 'Database & Analytics',
    useHint:
      'Petabyte-scale columnar OLAP data warehouse optimized for complex BI joins and aggregations.',
    bestFor: 'Enterprise reporting dashboards and Zero-ETL analytical warehousing.',
  },
  {
    name: 'Amazon Route 53',
    aliases: ['Route 53'],
    category: 'Networking & Edge',
    useHint:
      'Highly available authoritative DNS service with health checks and Latency, Failover, Geolocation, Weighted, and Geoproximity routing.',
    bestFor: 'DNS-based multi-Region routing and health-checked failover.',
  },
  {
    name: 'Amazon S3',
    aliases: ['S3'],
    category: 'Storage',
    useHint:
      'Serverless object storage offering 11 nines of durability across multiple storage classes from instant access to deep archive.',
    bestFor: 'Data lakes, static assets, backups, logs, and event-driven object pipelines.',
  },
  {
    name: 'Amazon S3 Express One Zone',
    aliases: ['S3 Express One Zone', 'directory bucket'],
    category: 'Storage',
    useHint:
      'Single-AZ S3 directory bucket storage delivering consistent single-digit millisecond latency and up to 10x higher request rates.',
    bestFor: 'ML training checkpoints and latency-sensitive compute co-located in the same AZ.',
    isLatest: true,
  },
  {
    name: 'Amazon S3 Glacier',
    aliases: ['Glacier Instant Retrieval', 'Glacier Flexible Retrieval', 'Glacier Deep Archive'],
    category: 'Storage',
    useHint:
      'Low-cost archive tiers: Instant (ms restore), Flexible (minutes to hours), and Deep Archive (12 to 48 hours, lowest cost).',
    bestFor: 'Long-term compliance archives and rarely accessed cold datasets.',
  },
  {
    name: 'Amazon S3 Intelligent-Tiering',
    aliases: ['S3 Intelligent-Tiering', 'Intelligent-Tiering'],
    category: 'Cost & Governance',
    useHint:
      'Automatically moves objects across Frequent, Infrequent, and Archive Instant tiers based on access with zero retrieval fees.',
    bestFor: 'Datasets with unknown, changing, or unpredictable access patterns.',
  },
  {
    name: 'Amazon S3 Lifecycle',
    aliases: ['S3 Lifecycle', 'Lifecycle rules', 'Lifecycle rule'],
    category: 'Cost & Governance',
    useHint:
      'Automated rules to transition objects to colder storage classes, expire noncurrent versions, and abort incomplete multipart uploads.',
    bestFor: 'Predictable data aging schedules and eliminating wasted multipart/version bytes.',
  },
  {
    name: 'Amazon S3 Multi-Region Access Points',
    aliases: ['Multi-Region Access Point', 'Multi-Region Access Points', 'MRAP'],
    category: 'Storage',
    useHint:
      'Single global S3 endpoint routing requests dynamically to the closest active Region bucket with controlled failover.',
    bestFor: 'Active-active or active-passive multi-Region S3 architectures.',
    isLatest: true,
  },
  {
    name: 'Amazon S3 Object Lock',
    aliases: ['S3 Object Lock', 'Object Lock'],
    category: 'Security & Identity',
    useHint:
      'Enforces WORM immutability: Compliance mode blocks deletion even by root; Governance mode allows privileged IAM override.',
    bestFor: 'SEC/FINRA WORM compliance and ransomware protection on S3 objects.',
  },
  {
    name: 'Amazon S3 Storage Lens',
    aliases: ['S3 Storage Lens', 'Storage Lens'],
    category: 'Cost & Governance',
    useHint:
      'Organization-wide S3 visibility dashboard flagging incomplete multipart uploads, noncurrent versions, and encryption gaps.',
    bestFor: 'Auditing multi-account S3 storage efficiency and optimization opportunities.',
  },
  {
    name: 'Amazon S3 Tables',
    aliases: ['S3 Tables', 'table buckets'],
    category: 'Storage',
    useHint:
      'Native Apache Iceberg table buckets automating small-file compaction, snapshot expiration, and unreferenced file cleanup.',
    bestFor: 'High-performance transactional S3 data lakes queried by Athena, Spark, and EMR.',
    isLatest: true,
  },
  {
    name: 'Amazon S3 Vectors',
    aliases: ['S3 Vectors', 'vector buckets'],
    category: 'Storage',
    useHint:
      'Native S3 vector storage and indexing supporting up to 2 billion embeddings per index at ~100 ms query latency.',
    bestFor: 'Cutting vector search costs up to 90% versus always-on memory-heavy vector clusters.',
    isLatest: true,
  },
  {
    name: 'Amazon S3 Versioning & MFA Delete',
    aliases: ['S3 Versioning', 'MFA Delete'],
    category: 'Storage',
    useHint:
      'Preserves prior object versions on overwrite/delete; MFA Delete requires a hardware/virtual MFA code to permanently purge versions.',
    bestFor: 'Guarding against accidental overwrites and destructive recursive delete scripts.',
  },
  {
    name: 'S3 Replication Time Control',
    aliases: ['Replication Time Control', 'RTC', 'S3 Cross-Region Replication', 'CRR'],
    category: 'Storage',
    useHint:
      'Cross-Region Replication (CRR) copies objects asynchronously; adding RTC guarantees 99.99% replicate within 15 minutes.',
    bestFor: 'Compliance-backed multi-Region S3 replication SLAs.',
  },
  {
    name: 'AWS Secrets Manager',
    aliases: ['Secrets Manager'],
    category: 'Security & Identity',
    useHint:
      'KMS-encrypted secret store with native automated rotation templates for RDS, Aurora, Redshift, and DocumentDB.',
    bestFor: 'Database passwords and API keys requiring automatic scheduled rotation.',
  },
  {
    name: 'Security Groups & Network ACLs',
    aliases: ['Security Group', 'Security Groups', 'Network ACL', 'Network ACLs', 'NACL'],
    category: 'Networking & Edge',
    useHint:
      'Security Groups are stateful ENI firewalls (allow only); NACLs are stateless subnet firewalls (allow + explicit deny).',
    bestFor: 'Defense-in-depth VPC segmentation and blocking specific abusive CIDRs at the subnet edge.',
  },
  {
    name: 'AWS Security Hub',
    aliases: ['Security Hub'],
    category: 'Security & Identity',
    useHint:
      'Aggregates security findings from GuardDuty, Inspector, and Macie and runs automated CIS/FSBP compliance posture checks.',
    bestFor: 'Centralized multi-account security posture dashboard.',
  },
  {
    name: 'AWS Shield',
    aliases: ['Shield Advanced', 'Shield Standard'],
    category: 'Security & Identity',
    useHint:
      'Managed DDoS protection: Standard is free L3/L4 protection; Advanced adds 24/7 SRT access and DDoS scaling cost protection.',
    bestFor: 'Defending CloudFront, Route 53, Global Accelerator, and ALBs from volumetric floods.',
  },
  {
    name: 'Amazon SNS',
    aliases: ['SNS'],
    category: 'Integration & AI',
    useHint:
      'Pub/sub messaging service pushing one message simultaneously to many SQS queues, Lambda functions, emails, or HTTP webhooks.',
    bestFor: '1-to-many fan-out architectures decoupled with per-subscriber SQS queues.',
  },
  {
    name: 'Amazon SQS',
    aliases: ['SQS', 'SQS FIFO', 'SQS Standard'],
    category: 'Integration & AI',
    useHint:
      'Managed durable message queue: Standard (highest throughput, at-least-once) and FIFO (strict per-MessageGroupId order, exactly-once).',
    bestFor: 'Decoupling producers from consumers and smoothing spiky workloads with DLQs.',
  },
  {
    name: 'AWS Step Functions',
    aliases: ['Step Functions'],
    category: 'Integration & AI',
    useHint:
      'Visual serverless workflow orchestrator: Standard Workflows run up to 1 year with full audit trails; Express handles high-rate <5m runs.',
    bestFor: 'Multi-service orchestration, retries, branching, and human-approval pipelines.',
  },
  {
    name: 'AWS Systems Manager Parameter Store',
    aliases: ['Parameter Store', 'Systems Manager'],
    category: 'Security & Identity',
    useHint:
      'Low-cost hierarchical store for configuration strings and KMS-encrypted SecureStrings (no built-in RDS password rotation).',
    bestFor: 'Application config flags and encrypted secrets that do not need managed DB rotation.',
  },
  {
    name: 'AWS Transit Gateway',
    aliases: ['Transit Gateway'],
    category: 'Networking & Edge',
    useHint:
      'Central cloud router connecting hundreds of VPCs, VPNs, and Direct Connect Gateways in a hub-and-spoke topology.',
    bestFor: 'Replacing sprawling VPC peering meshes across multi-account, multi-VPC enterprises.',
  },
  {
    name: 'AWS VPC Lattice',
    aliases: ['VPC Lattice'],
    category: 'Networking & Edge',
    useHint:
      'Layer 7 application networking connecting ECS, EKS, EC2, and Lambda services across accounts and overlapping CIDRs with IAM auth.',
    bestFor: 'Zero-trust cross-VPC microservice connectivity without complex Transit Gateway/ALB plumbing.',
    isLatest: true,
  },
  {
    name: 'Amazon VPC',
    aliases: ['VPC'],
    category: 'Networking & Edge',
    useHint:
      'Logically isolated virtual network where you control IP CIDR blocks, subnets, route tables, and security boundaries.',
    bestFor: 'Running private and public AWS workloads inside isolated network boundaries.',
  },
  {
    name: 'VPC Gateway Endpoints',
    aliases: ['VPC Gateway Endpoint', 'VPC Gateway Endpoints', 'Gateway Endpoint', 'Gateway Endpoints'],
    category: 'Networking & Edge',
    useHint:
      'Free route-table target keeping S3 and DynamoDB traffic private over the AWS backbone without NAT Gateway charges.',
    bestFor: 'Eliminating NAT Gateway per-GB charges for private-subnet S3 and DynamoDB traffic.',
  },
  {
    name: 'AWS WAF',
    aliases: ['WAF'],
    category: 'Security & Identity',
    useHint:
      'Layer 7 web firewall blocking SQLi, XSS, bots, and HTTP floods via rate-based rules on CloudFront, ALB, and API Gateway.',
    bestFor: 'Application-layer HTTP inspection, geo-blocking, and rate limiting.',
  },
  {
    name: 'AWS Zero-ETL',
    aliases: ['Zero-ETL', 'zero-ETL'],
    category: 'Database & Analytics',
    useHint:
      'Continuously replicates Aurora, RDS, or DynamoDB writes into Redshift or SageMaker Lakehouse within seconds with no ETL pipelines.',
    bestFor: 'Near-real-time analytical dashboards without managing Glue, DMS, or Spark jobs.',
    isLatest: true,
  },
  {
    name: 'AWS Backup',
    aliases: ['AWS Backup', 'Backup Vault Lock'],
    category: 'Storage',
    useHint:
      'Centralized policy-driven backup across EBS, RDS, EFS, DynamoDB, and FSx with cross-Region copy and WORM Vault Lock.',
    bestFor: 'Unified compliance backups and ransomware-proof immutable recovery points.',
  },
  {
    name: 'AWS Budgets',
    aliases: ['AWS Budgets'],
    category: 'Cost & Governance',
    useHint:
      'Monitors actual and forecasted AWS spend or usage and sends SNS/email/Slack alerts when thresholds approach.',
    bestFor: 'Proactive billing alerts and automated budget guardrail actions.',
  },
  {
    name: 'AWS Compute Optimizer',
    aliases: ['Compute Optimizer'],
    category: 'Cost & Governance',
    useHint:
      'ML analyzer recommending rightsizing across EC2, EBS, ECS Fargate, Lambda memory, and RDS based on CloudWatch utilization.',
    bestFor: 'Eliminating overprovisioned compute and storage waste.',
  },
  {
    name: 'AWS Compute Savings Plans',
    aliases: ['Compute Savings Plans', 'EC2 Instance Savings Plans', 'Savings Plans'],
    category: 'Cost & Governance',
    useHint:
      '1 or 3-year hourly spend commitments: Compute Savings Plans cover EC2, Fargate, and Lambda flexibly across families and Regions.',
    bestFor: 'Discounting steady 24/7 compute baselines by up to 66 to 72%.',
  },
  {
    name: 'AWS Direct Connect',
    aliases: ['Direct Connect', 'Direct Connect Gateway'],
    category: 'Networking & Edge',
    useHint:
      'Dedicated private fiber link (1 to 100+ Gbps) from on-premises to AWS bypassing public internet congestion and jitter.',
    bestFor: 'Predictable high-bandwidth hybrid transfers and consistent low-latency links.',
  },
  {
    name: 'Amazon EKS Pod Identity',
    aliases: ['EKS Pod Identity'],
    category: 'Security & Identity',
    useHint:
      'Associates IAM roles directly with EKS service accounts using pods.eks.amazonaws.com without per-cluster OIDC providers.',
    bestFor: 'Multi-cluster Kubernetes workloads needing simple, reusable IAM role trust relationships.',
    isLatest: true,
  },
  {
    name: 'AWS IAM Roles Anywhere',
    aliases: ['IAM Roles Anywhere'],
    category: 'Security & Identity',
    useHint:
      'Exchanges X.509 certificates from your corporate PKI or AWS Private CA for temporary STS IAM credentials outside AWS.',
    bestFor: 'On-premises or hybrid servers needing S3/AWS access without static IAM access keys.',
    isLatest: true,
  },
  {
    name: 'AWS Private CA',
    aliases: ['Private CA', 'AWS Private Certificate Authority'],
    category: 'Security & Identity',
    useHint:
      'Managed private PKI hierarchy issuing internal X.509 and mutual TLS (mTLS) certificates hidden from public CT logs.',
    bestFor: 'Internal microservice mTLS, IoT devices, and IAM Roles Anywhere trust anchors.',
  },
  {
    name: 'Amazon Verified Permissions',
    aliases: ['Verified Permissions'],
    category: 'Security & Identity',
    useHint:
      'Managed application authorization engine evaluating declarative Cedar policies in milliseconds.',
    bestFor: 'Externalizing fine-grained RBAC/ABAC SaaS permissions out of custom app code.',
    isLatest: true,
  },
  {
    name: 'AWS Systems Manager Session Manager',
    aliases: ['Session Manager'],
    category: 'Security & Identity',
    useHint:
      'Provides IAM-authenticated interactive shell access to private EC2 instances with zero open SSH ports or bastion hosts.',
    bestFor: 'Zero-bastion EC2 administration with full session logging to S3 and CloudTrail.',
  },
  {
    name: 'AWS CloudTrail',
    aliases: ['CloudTrail', 'Organization trail'],
    category: 'Security & Identity',
    useHint:
      'Records AWS API activity across accounts; organization trails and log file integrity validation prove audit immutability.',
    bestFor: 'Security auditing, governance forensics, and IAM Access Analyzer policy generation.',
  },
  {
    name: 'AWS Certificate Manager (ACM)',
    aliases: ['Certificate Manager', 'ACM'],
    category: 'Security & Identity',
    useHint:
      'Provisions free public SSL/TLS certificates for ALB, CloudFront, and API Gateway with automatic DNS-validated renewal.',
    bestFor: 'Zero-maintenance public HTTPS endpoints.',
  },
  {
    name: 'AWS CloudHSM',
    aliases: ['CloudHSM'],
    category: 'Security & Identity',
    useHint:
      'Dedicated single-tenant FIPS 140-3 Level 3 HSM appliances inside your VPC under exclusive customer cryptographic custody.',
    bestFor: 'Strict banking/regulatory mandates forbidding multi-tenant HSM key storage.',
  },
  {
    name: 'AWS Nitro Enclaves',
    aliases: ['Nitro Enclaves', 'Nitro Enclave'],
    category: 'Security & Identity',
    useHint:
      'Isolated, hardened confidential-computing VM inside EC2 protecting in-use memory even from parent OS root admins.',
    bestFor: 'Processing decrypted PII/genomic/financial data with cryptographic KMS attestation.',
  },
  {
    name: 'AWS Config',
    aliases: ['AWS Config'],
    category: 'Security & Identity',
    useHint:
      'Tracks continuous resource configuration history and evaluates compliance rules paired with SSM Automation remediation.',
    bestFor: 'Detecting and auto-remediating public S3 buckets or 0.0.0.0/0 SSH security groups.',
  },
  {
    name: 'AWS Artifact',
    aliases: ['AWS Artifact'],
    category: 'Security & Identity',
    useHint:
      'Self-service portal to download AWS third-party SOC 1/2/3, ISO 27001, PCI-DSS reports and accept HIPAA BAAs.',
    bestFor: 'Sharing AWS’s own infrastructure compliance attestations with auditors or customers.',
  },
  {
    name: 'AWS Audit Manager',
    aliases: ['Audit Manager'],
    category: 'Security & Identity',
    useHint:
      'Continuously collects and maps your account’s Config, CloudTrail, and Security Hub evidence to HIPAA/PCI/SOC frameworks.',
    bestFor: 'Eliminating manual compliance screenshots during recurring enterprise audits.',
  },
  {
    name: 'Amazon S3 Access Grants',
    aliases: ['S3 Access Grants'],
    category: 'Security & Identity',
    useHint:
      'Maps corporate directory groups (via IAM Identity Center) directly to granular S3 bucket/prefix permissions.',
    bestFor: 'Scaling enterprise data-lake S3 permissions past the 20 KB bucket policy limit.',
    isLatest: true,
  },
  {
    name: 'S3 Presigned URLs',
    aliases: ['Presigned URL', 'Presigned URLs'],
    category: 'Security & Identity',
    useHint:
      'Time-limited signed URLs minted by an authorized backend allowing temporary direct S3 upload/download on private buckets.',
    bestFor: 'Large browser/mobile object transfers without proxying binaries through Lambda or EC2.',
  },
  {
    name: 'S3 Block Public Access',
    aliases: ['Block Public Access', 'Bucket owner enforced'],
    category: 'Security & Identity',
    useHint:
      'Account and bucket guardrail overriding public policies/ACLs; Bucket owner enforced disables ACLs cleanly.',
    bestFor: 'Preventing accidental public S3 exposure across member accounts.',
  },
  {
    name: 'AWS Control Tower',
    aliases: ['Control Tower'],
    category: 'Cost & Governance',
    useHint:
      'Orchestrates a governed multi-account landing zone with Account Factory, preventive SCPs/RCPs, and detective Config guardrails.',
    bestFor: 'Standing up compliant multi-account AWS Organizations rapidly.',
  },
  {
    name: 'AWS Lake Formation',
    aliases: ['Lake Formation'],
    category: 'Security & Identity',
    useHint:
      'Centralizes table, column, row, and cell-level permissions on S3 data lakes queried by Athena, EMR, and Redshift.',
    bestFor: 'Restricting sensitive columns/rows on shared Parquet tables without duplicating S3 files.',
  },
  {
    name: 'Amazon Route 53 Resolver DNS Firewall',
    aliases: ['DNS Firewall'],
    category: 'Security & Identity',
    useHint:
      'Filters outbound VPC DNS queries against managed threat lists or custom allow/deny domain rules.',
    bestFor: 'Blocking compromised EC2 instances from resolving C2 domains or tunneling data via DNS.',
  },
  {
    name: 'EC2 IMDSv2',
    aliases: ['IMDSv2'],
    category: 'Security & Identity',
    useHint:
      'Session-token-required EC2 metadata protocol blocking GET-only SSRF attacks against 169.254.169.254.',
    bestFor: 'Hardening EC2 instance profile IAM credentials against web SSRF.',
  },
  {
    name: 'VPC Flow Logs & Traffic Mirroring',
    aliases: ['VPC Flow Logs', 'Traffic Mirroring', 'VPC Traffic Mirroring'],
    category: 'Networking & Edge',
    useHint:
      'Flow Logs log IP/port accept/reject metadata to S3; Traffic Mirroring copies full L7 packet payloads to out-of-band IDS appliances.',
    bestFor: 'Network audit logs (Flow Logs) vs deep packet forensics (Traffic Mirroring).',
  },
  {
    name: 'Amazon S3 Metadata',
    aliases: ['S3 Metadata'],
    category: 'Storage',
    useHint:
      'Automatically captures system attributes and user tags into a near-real-time Apache Iceberg table queryable with SQL.',
    bestFor: 'Discovering and auditing billions of S3 objects in seconds without 24h S3 Inventory lag.',
    isLatest: true,
  },
  {
    name: 'Amazon MQ',
    aliases: ['Amazon MQ'],
    category: 'Integration & AI',
    useHint:
      'Managed Apache ActiveMQ and RabbitMQ brokers supporting standard JMS, AMQP, MQTT, and STOMP protocols with Multi-AZ HA.',
    bestFor: 'Migrating existing enterprise message brokers without rewriting code to SQS/SNS.',
  },
  {
    name: 'Amazon MSK',
    aliases: ['MSK', 'MSK Replicator'],
    category: 'Integration & AI',
    useHint:
      'Managed Apache Kafka across multiple AZs with automatic broker recovery and cross-Region MSK Replicator.',
    bestFor: 'Workloads requiring native Kafka APIs, consumer groups, Kafka Connect, and log compaction.',
  },
  {
    name: 'Amazon Kinesis Data Streams',
    aliases: ['Kinesis Data Streams', 'Kinesis Data Stream'],
    category: 'Integration & AI',
    useHint:
      'Real-time ordered streaming ingestion supporting Provisioned or zero-management On-Demand shard auto-scaling.',
    bestFor: 'High-throughput clickstreams, telemetry, and bursty real-time event pipelines.',
  },
  {
    name: 'DynamoDB Point-in-Time Recovery (PITR)',
    aliases: ['Point-in-Time Recovery', 'PITR'],
    category: 'Database & Analytics',
    useHint:
      'Continuous 35-day per-second incremental DynamoDB backups with zero production throughput impact.',
    bestFor: 'Recovering from accidental scripts or logical overwrites down to the exact second.',
  },
  {
    name: 'Aurora Backtrack & Cloning',
    aliases: ['Aurora Backtrack', 'Aurora Cloning', 'Aurora Clone'],
    category: 'Database & Analytics',
    useHint:
      'Backtrack rewinds Aurora MySQL in-place in seconds; Cloning creates copy-on-write test clusters in minutes.',
    bestFor: 'Instant rollback from bad UPDATEs (Backtrack) and fast QA copies (Cloning).',
  },
  {
    name: 'EFS Replication',
    aliases: ['EFS Replication'],
    category: 'Storage',
    useHint:
      'Continuously replicates EFS POSIX file systems to another Region (RPO under 15 minutes) with zero rsync servers.',
    bestFor: 'Cross-Region disaster recovery for shared Linux EFS workloads.',
  },
  {
    name: 'Amazon FSx for NetApp ONTAP',
    aliases: ['FSx for NetApp ONTAP', 'NetApp ONTAP'],
    category: 'Storage',
    useHint:
      'Multi-AZ multiprotocol storage supporting NFS, SMB, and iSCSI concurrently with SnapMirror and deduplication.',
    bestFor: 'Mixed Linux/Windows shared file workloads and NetApp SnapMirror migrations.',
  },
  {
    name: 'AWS Storage Gateway',
    aliases: ['Storage Gateway', 'S3 File Gateway'],
    category: 'Storage',
    useHint:
      'On-premises hybrid gateway providing low-latency LAN NFS/SMB/iSCSI/VTL caching backed durably by AWS S3/EBS.',
    bestFor: 'Local clinic/branch SMB file caching seamlessly tiered to S3.',
  },
  {
    name: 'AWS DataSync',
    aliases: ['DataSync'],
    category: 'Storage',
    useHint:
      'High-speed online migration engine syncing NFS/SMB/object storage to S3, EFS, or FSx with throttling and checksums.',
    bestFor: 'Large online incremental data migrations over WAN or Direct Connect.',
  },
  {
    name: 'AWS Elastic Disaster Recovery (AWS DRS)',
    aliases: ['Elastic Disaster Recovery', 'AWS DRS'],
    category: 'Compute',
    useHint:
      'Continuous block-level replication to lightweight staging storage with sub-minute RPO and fast EC2 failover/failback.',
    bestFor: 'On-premises VMware/physical server DR into AWS without idle production EC2 cost.',
  },
  {
    name: 'Amazon Route 53 ARC',
    aliases: ['Route 53 ARC', 'Zonal Shift', 'Zonal Autoshift'],
    category: 'Networking & Edge',
    useHint:
      'Rapidly shifts ALB/NLB/EKS traffic away from a single impaired Availability Zone in seconds without DNS propagation.',
    bestFor: 'Surviving single-AZ gray failures cleanly.',
    isLatest: true,
  },
  {
    name: 'AWS Site-to-Site VPN',
    aliases: ['Site-to-Site VPN'],
    category: 'Networking & Edge',
    useHint:
      'Managed dual-tunnel IPsec VPN over the internet connecting on-premises networks to VPCs or Transit Gateways in minutes.',
    bestFor: 'Quick encrypted hybrid connectivity or automatic BGP failover behind Direct Connect.',
  },
  {
    name: 'EventBridge Archive & Replay',
    aliases: ['EventBridge Archive', 'EventBridge Replay'],
    category: 'Integration & AI',
    useHint:
      'Durably records EventBridge bus events and replays chosen time windows to specific rules without upstream resends.',
    bestFor: 'Recovering cleanly from downstream consumer bugs or lost event processing.',
  },
  {
    name: 'S3 Transfer Acceleration & Multipart Upload',
    aliases: ['Transfer Acceleration', 'Multipart Upload'],
    category: 'Storage',
    useHint:
      'Transfer Acceleration routes long-haul uploads via CloudFront edges; Multipart Upload parallelizes chunks (required >5 GB).',
    bestFor: 'Fast, resilient multi-GB global uploads into a central S3 bucket.',
  },
  {
    name: 'S3 Byte-Range Fetches',
    aliases: ['Byte-Range Fetches'],
    category: 'Storage',
    useHint:
      'Uses parallel HTTP Range requests to download large S3 objects faster or read small byte slices.',
    bestFor: 'High-speed multi-threaded S3 downloads and partial file reads.',
  },
  {
    name: 'Amazon ElastiCache Serverless',
    aliases: ['ElastiCache Serverless'],
    category: 'Database & Analytics',
    useHint:
      'Serverless Valkey/Redis caching that scales memory and throughput automatically in seconds with zero shard planning.',
    bestFor: 'Unpredictable viral session/cache spikes with zero cluster maintenance.',
    isLatest: true,
  },
  {
    name: 'Amazon MemoryDB',
    aliases: ['MemoryDB'],
    category: 'Database & Analytics',
    useHint:
      'Durable Redis/Valkey-compatible primary in-memory database persisting every write to a Multi-AZ transactional log.',
    bestFor: 'Microsecond in-memory performance requiring zero-data-loss primary DB durability.',
  },
  {
    name: 'Amazon Neptune',
    aliases: ['Neptune'],
    category: 'Database & Analytics',
    useHint:
      'Managed graph database supporting Gremlin, openCypher, and SPARQL for millisecond multi-hop traversals.',
    bestFor: 'Fraud rings, knowledge graphs, social networks, and recommendation engines.',
  },
  {
    name: 'Amazon DocumentDB',
    aliases: ['DocumentDB'],
    category: 'Database & Analytics',
    useHint:
      'Managed MongoDB-compatible JSON document database with Multi-AZ distributed storage and read replicas.',
    bestFor: 'Lift-and-shift MongoDB workloads preserving Mongoose/MongoDB drivers.',
  },
  {
    name: 'Amazon OpenSearch Serverless',
    aliases: ['OpenSearch Serverless'],
    category: 'Database & Analytics',
    useHint:
      'Auto-scaling OpenSearch Compute Units (OCUs) decoupling search/indexing from S3 storage with zero shard sizing.',
    bestFor: 'Bursty full-text search and vector workloads without managing cluster nodes.',
    isLatest: true,
  },
  {
    name: 'AWS AppSync',
    aliases: ['AppSync'],
    category: 'Integration & AI',
    useHint:
      'Serverless GraphQL service connecting DynamoDB, Aurora, and Lambda with real-time WebSocket subscriptions and offline sync.',
    bestFor: 'Collaborative mobile/web apps needing GraphQL and live real-time updates.',
  },
  {
    name: 'AWS Local Zones',
    aliases: ['Local Zones', 'Local Zone'],
    category: 'Compute',
    useHint:
      'Extends parent Region VPCs into metro cities for single-digit millisecond latency to local end users without hardware racks.',
    bestFor: 'Metro VFX rendering, real-time gaming, and low-latency regional trading.',
  },
  {
    name: 'AWS Wavelength',
    aliases: ['Wavelength', 'Wavelength Zone'],
    category: 'Compute',
    useHint:
      'Embeds AWS compute and GPUs inside 5G telecom carrier networks for ultra-low-latency mobile edge apps.',
    bestFor: '5G drones, connected vehicles, and mobile AR/VR needing <15 ms round trips.',
  },
  {
    name: 'Amazon FSx for OpenZFS',
    aliases: ['FSx for OpenZFS'],
    category: 'Storage',
    useHint:
      'High-IOPS (1M+ IOPS), sub-ms Linux NFS file system with instant zero-copy ZFS snapshots and clones.',
    bestFor: 'EDA chip design, CI build branching, and extreme Linux NFS performance.',
  },
  {
    name: 'Amazon S3 One Zone-IA',
    aliases: ['S3 One Zone-IA', 'One Zone-IA'],
    category: 'Cost & Governance',
    useHint:
      'Single-AZ infrequent access tier priced 20% below Standard-IA with millisecond retrieval.',
    bestFor: 'Infrequently accessed secondary thumbnails or easily recreatable derived data.',
  },
  {
    name: 'EFS Lifecycle Management',
    aliases: ['EFS Lifecycle Management', 'EFS Infrequent Access', 'EFS Archive'],
    category: 'Cost & Governance',
    useHint:
      'Automatically tiers inactive POSIX files to EFS IA (up to 92% cheaper) and EFS Archive under one namespace.',
    bestFor: 'Slashing storage bills on large aging Linux EFS shares with zero app changes.',
  },
  {
    name: 'Aurora I/O-Optimized',
    aliases: ['Aurora I/O-Optimized'],
    category: 'Cost & Governance',
    useHint:
      'Aurora cluster mode eliminating per-million I/O request charges in exchange for a slightly higher flat instance/storage rate.',
    bestFor: 'I/O-heavy 24/7 Aurora clusters where I/O exceeds 25% of total Aurora spend.',
  },
  {
    name: 'Amazon Redshift Serverless',
    aliases: ['Redshift Serverless'],
    category: 'Cost & Governance',
    useHint:
      'Automatically scales Redshift Processing Units (RPUs) per second during queries and bills zero compute when idle.',
    bestFor: 'Intermittent or sporadic BI reporting without idle 24/7 node charges.',
  },
  {
    name: 'AWS Fargate Spot',
    aliases: ['Fargate Spot'],
    category: 'Cost & Governance',
    useHint:
      'Runs fault-tolerant ECS Fargate containers at up to 70% discount with a 2-minute interruption notice.',
    bestFor: 'Stateless or checkpointed serverless container batch jobs.',
  },
  {
    name: 'AWS Cost Anomaly Detection',
    aliases: ['Cost Anomaly Detection'],
    category: 'Cost & Governance',
    useHint:
      'Free ML monitor learning daily AWS spend baselines and sending root-cause spike alerts via SNS/email/Slack.',
    bestFor: 'Catching runaway loops or unexpected billing spikes within hours.',
  },
  {
    name: 'AWS Billing Conductor',
    aliases: ['Billing Conductor'],
    category: 'Cost & Governance',
    useHint:
      'Generates custom pro forma chargeback/showback rates and markups across billing groups inside an AWS Organization.',
    bestFor: 'MSPs and enterprise FinOps teams allocating custom rates without losing Org discounts.',
  },
  {
    name: 'AWS Organizations Consolidated Billing',
    aliases: ['Consolidated Billing'],
    category: 'Cost & Governance',
    useHint:
      'Aggregates usage across Organization member accounts for volume-tier discounts and shared RI/Savings Plan savings.',
    bestFor: 'Capturing multi-account discounts automatically while preserving account isolation.',
  },
  {
    name: 'Amazon EventBridge Scheduler',
    aliases: ['EventBridge Scheduler'],
    category: 'Cost & Governance',
    useHint:
      'Serverless cron/one-time scheduler invoking AWS APIs directly (such as RDS/EC2 start and stop on business schedules).',
    bestFor: 'Automating nights-and-weekends shutdown of non-production RDS/EC2 resources.',
  },
  {
    name: 'AWS Trusted Advisor',
    aliases: ['Trusted Advisor'],
    category: 'Cost & Governance',
    useHint:
      'Built-in inspector flagging idle ELBs, unassociated EIPs, underutilized EC2/RDS, and security/fault-tolerance gaps.',
    bestFor: 'Quick zero-setup account hygiene and idle-resource audits (full checks on Business/Enterprise Support).',
  },
  {
    name: 'CloudWatch Logs Infrequent Access',
    aliases: ['CloudWatch Logs Infrequent Access', 'CloudWatch Logs'],
    category: 'Cost & Governance',
    useHint:
      'Halves CloudWatch Logs ingestion cost (50% discount) for compliance/audit logs queried ad hoc without metric filters or Live Tail.',
    bestFor: 'High-volume VPC Flow Logs and compliance logs retained long-term.',
    isLatest: true,
  },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isShortUppercaseToken(token: string): boolean {
  return /^[A-Z0-9-]{2,6}$/.test(token);
}

function matchesTerm(text: string, term: string): boolean {
  const escaped = escapeRegex(term);
  const flags = isShortUppercaseToken(term) ? '' : 'i';
  const pattern = new RegExp(
    `(?<![A-Za-z0-9-])${escaped}(?:'?s)?(?![A-Za-z0-9-])`,
    flags,
  );
  return pattern.test(text);
}

export function extractServicesFromText(
  text: string,
  catalog: AwsServiceHint[] = AWS_SERVICES,
): AwsServiceHint[] {
  if (!text) return [];
  const matches: AwsServiceHint[] = [];
  for (const entry of catalog) {
    const terms = [entry.name, ...(entry.aliases ?? [])];
    if (terms.some((term) => matchesTerm(text, term))) {
      matches.push(entry);
    }
  }
  return matches.sort((a, b) => a.name.localeCompare(b.name));
}

export function extractServicesForQuestion(
  question: Question,
  includeExplanation: boolean,
  catalog: AwsServiceHint[] = AWS_SERVICES,
): AwsServiceHint[] {
  const parts: string[] = [
    question.scenario,
    ...question.options.map((o) => o.text),
  ];

  if (includeExplanation) {
    parts.push(
      ...question.awsServices,
      question.explanation.whyCorrect,
      ...Object.values(question.explanation.optionBreakdown),
      ...question.explanation.examClues,
      question.explanation.serviceTakeaway,
    );
  }

  return extractServicesFromText(parts.join(' '), catalog);
}

export function resolveHintsForQuestionServices(
  serviceLabels: string[],
  catalog: AwsServiceHint[] = AWS_SERVICES,
): {
  matched: AwsServiceHint[];
  unmatchedLabels: string[];
} {
  const rankedPairs = catalog.flatMap((entry) =>
    [entry.name, ...(entry.aliases ?? [])].map((term) => ({
      entry,
      term,
      length: term.length,
    })),
  ).sort((a, b) => b.length - a.length);

  const matchedMap = new Map<string, AwsServiceHint>();
  const unmatchedLabels: string[] = [];

  for (const label of serviceLabels) {
    const hit = rankedPairs.find((pair) => matchesTerm(label, pair.term));
    if (hit) {
      matchedMap.set(hit.entry.name, hit.entry);
    } else {
      unmatchedLabels.push(label);
    }
  }

  return {
    matched: Array.from(matchedMap.values()),
    unmatchedLabels,
  };
}

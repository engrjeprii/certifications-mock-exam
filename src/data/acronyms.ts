import type { Question } from '../types/question';

export type AcronymCategory =
  | 'AWS Service'
  | 'Security'
  | 'Networking'
  | 'Data & Storage'
  | 'Compute & Architecture';

export interface AcronymEntry {
  acronym: string;
  expansion: string;
  category: AcronymCategory;
  note?: string;
}

export const ACRONYMS: AcronymEntry[] = [
  {
    acronym: 'ACID',
    expansion: 'Atomicity, Consistency, Isolation, Durability',
    category: 'Data & Storage',
    note: 'Core transaction guarantees for relational databases such as RDS and Aurora.',
  },
  {
    acronym: 'ACL',
    expansion: 'Access Control List',
    category: 'Security',
    note: 'Resource permission list used in S3 (prefer bucket policies instead) or network rules.',
  },
  {
    acronym: 'ACU',
    expansion: 'Aurora Capacity Unit',
    category: 'Data & Storage',
    note: 'Serverless compute and memory unit for Amazon Aurora Serverless v2 (0 ACU enables scale-to-zero).',
  },
  {
    acronym: 'AI',
    expansion: 'Artificial Intelligence',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'ALB',
    expansion: 'Application Load Balancer',
    category: 'Networking',
    note: 'Layer 7 HTTP/HTTPS load balancer supporting path, host, and header routing.',
  },
  {
    acronym: 'AMI',
    expansion: 'Amazon Machine Image',
    category: 'Compute & Architecture',
    note: 'Template containing OS, application server, and configuration to launch EC2 instances.',
  },
  {
    acronym: 'ANN',
    expansion: 'Approximate Nearest Neighbor',
    category: 'Data & Storage',
    note: 'Fast vector similarity search algorithm used for large embedding indexes.',
  },
  {
    acronym: 'API',
    expansion: 'Application Programming Interface',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'ASG',
    expansion: 'Auto Scaling Group',
    category: 'Compute & Architecture',
    note: 'Manages EC2 instance scaling, health checks, and Multi-AZ capacity.',
  },
  {
    acronym: 'ASL',
    expansion: 'Amazon States Language',
    category: 'Compute & Architecture',
    note: 'JSON-based state machine specification used by AWS Step Functions.',
  },
  {
    acronym: 'AWS',
    expansion: 'Amazon Web Services',
    category: 'AWS Service',
  },
  {
    acronym: 'AZ',
    expansion: 'Availability Zone',
    category: 'Networking',
    note: 'One or more isolated data centers with redundant power and networking inside an AWS Region.',
  },
  {
    acronym: 'BGP',
    expansion: 'Border Gateway Protocol',
    category: 'Networking',
    note: 'Dynamic routing protocol used with Direct Connect and Site-to-Site VPN.',
  },
  {
    acronym: 'BYOL',
    expansion: 'Bring Your Own License',
    category: 'Compute & Architecture',
    note: 'Often paired with EC2 Dedicated Hosts for socket or core-bound enterprise software.',
  },
  {
    acronym: 'CDN',
    expansion: 'Content Delivery Network',
    category: 'Networking',
    note: 'Global edge caching layer such as Amazon CloudFront.',
  },
  {
    acronym: 'CIDR',
    expansion: 'Classless Inter-Domain Routing',
    category: 'Networking',
    note: 'IP address range notation such as 10.0.0.0/16 used for VPCs and subnets.',
  },
  {
    acronym: 'CLI',
    expansion: 'Command Line Interface',
    category: 'AWS Service',
  },
  {
    acronym: 'CMK',
    expansion: 'Customer Managed Key',
    category: 'Security',
    note: 'AWS KMS key you create and control via custom key policies for separation of duties.',
  },
  {
    acronym: 'CPU',
    expansion: 'Central Processing Unit',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'CRD',
    expansion: 'Custom Resource Definition',
    category: 'Compute & Architecture',
    note: 'Kubernetes API extension mechanism supported on Amazon EKS.',
  },
  {
    acronym: 'CRR',
    expansion: 'Cross-Region Replication',
    category: 'Data & Storage',
    note: 'Automatic asynchronous replication of S3 objects to a bucket in a different AWS Region.',
  },
  {
    acronym: 'CSI',
    expansion: 'Container Storage Interface',
    category: 'Compute & Architecture',
    note: 'Kubernetes storage driver standard (such as EBS CSI and EFS CSI on EKS).',
  },
  {
    acronym: 'CSV',
    expansion: 'Comma-Separated Values',
    category: 'Data & Storage',
  },
  {
    acronym: 'CUR',
    expansion: 'AWS Cost and Usage Report',
    category: 'AWS Service',
    note: 'Most detailed line-item billing dataset delivered to Amazon S3.',
  },
  {
    acronym: 'CVE',
    expansion: 'Common Vulnerabilities and Exposures',
    category: 'Security',
    note: 'Standardized identifier for known software security vulnerabilities scanned by Amazon Inspector.',
  },
  {
    acronym: 'DAX',
    expansion: 'Amazon DynamoDB Accelerator',
    category: 'Data & Storage',
    note: 'Fully managed in-memory cache delivering microsecond read latency for DynamoDB.',
  },
  {
    acronym: 'DB',
    expansion: 'Database',
    category: 'Data & Storage',
  },
  {
    acronym: 'DDoS',
    expansion: 'Distributed Denial of Service',
    category: 'Security',
    note: 'Volumetric or application-layer flood mitigated by AWS Shield and AWS WAF.',
  },
  {
    acronym: 'DLM',
    expansion: 'Amazon Data Lifecycle Manager',
    category: 'Data & Storage',
    note: 'Automates creation, retention, and deletion of EBS snapshots and EBS-backed AMIs.',
  },
  {
    acronym: 'DLQ',
    expansion: 'Dead-Letter Queue',
    category: 'Compute & Architecture',
    note: 'Target queue (SQS) for messages that fail processing past maxReceiveCount.',
  },
  {
    acronym: 'DMS',
    expansion: 'AWS Database Migration Service',
    category: 'Data & Storage',
    note: 'Migrates and replicates relational/NoSQL databases with minimal downtime.',
  },
  {
    acronym: 'DNS',
    expansion: 'Domain Name System',
    category: 'Networking',
  },
  {
    acronym: 'DR',
    expansion: 'Disaster Recovery',
    category: 'Compute & Architecture',
    note: 'Strategies include Backup & Restore, Pilot Light, Warm Standby, and Multi-Site Active-Active.',
  },
  {
    acronym: 'DSQL',
    expansion: 'Distributed SQL (Amazon Aurora DSQL)',
    category: 'Data & Storage',
    note: 'Serverless, active-active multi-Region PostgreSQL-compatible SQL with strong consistency.',
  },
  {
    acronym: 'EBS',
    expansion: 'Amazon Elastic Block Store',
    category: 'Data & Storage',
    note: 'Persistent block storage volumes attached to EC2 instances within a single AZ.',
  },
  {
    acronym: 'EC2',
    expansion: 'Amazon Elastic Compute Cloud',
    category: 'AWS Service',
  },
  {
    acronym: 'ECR',
    expansion: 'Amazon Elastic Container Registry',
    category: 'AWS Service',
    note: 'Managed OCI/Docker container image registry scanned by Amazon Inspector.',
  },
  {
    acronym: 'ECS',
    expansion: 'Amazon Elastic Container Service',
    category: 'AWS Service',
  },
  {
    acronym: 'EFA',
    expansion: 'Elastic Fabric Adapter',
    category: 'Networking',
    note: 'OS-bypass network interface for tightly coupled HPC and MPI EC2 workloads.',
  },
  {
    acronym: 'EFS',
    expansion: 'Amazon Elastic File System',
    category: 'Data & Storage',
    note: 'Serverless, Multi-AZ POSIX-compliant NFS shared file system for Linux.',
  },
  {
    acronym: 'EIP',
    expansion: 'Elastic IP Address',
    category: 'Networking',
    note: 'Static public IPv4 address allocated to your AWS account in a specific Region.',
  },
  {
    acronym: 'EKS',
    expansion: 'Amazon Elastic Kubernetes Service',
    category: 'AWS Service',
  },
  {
    acronym: 'ELB',
    expansion: 'Elastic Load Balancing',
    category: 'Networking',
    note: 'Family comprising ALB, NLB, and GWLB.',
  },
  {
    acronym: 'EMR',
    expansion: 'Amazon EMR (Elastic MapReduce)',
    category: 'AWS Service',
    note: 'Managed big-data platform for Apache Spark, Hive, Presto, and Trino.',
  },
  {
    acronym: 'ENI',
    expansion: 'Elastic Network Interface',
    category: 'Networking',
    note: 'Logical virtual network card attached to VPC resources.',
  },
  {
    acronym: 'ETL',
    expansion: 'Extract, Transform, Load',
    category: 'Data & Storage',
  },
  {
    acronym: 'FIFO',
    expansion: 'First-In, First-Out',
    category: 'Compute & Architecture',
    note: 'SQS queue and SNS topic mode guaranteeing strict ordering and deduplication.',
  },
  {
    acronym: 'FSx',
    expansion: 'Amazon FSx',
    category: 'Data & Storage',
    note: 'Managed third-party file systems: Lustre, NetApp ONTAP, Windows File Server, OpenZFS.',
  },
  {
    acronym: 'FUSE',
    expansion: 'Filesystem in Userspace',
    category: 'Data & Storage',
  },
  {
    acronym: 'GENEVE',
    expansion: 'Generic Network Virtualization Encapsulation',
    category: 'Networking',
    note: 'UDP port 6081 encapsulation protocol used by Gateway Load Balancer (GWLB).',
  },
  {
    acronym: 'GPU',
    expansion: 'Graphics Processing Unit',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'GWLB',
    expansion: 'Gateway Load Balancer',
    category: 'Networking',
    note: 'Transparent Layer 3/4 load balancer for inline third-party firewall and IDS/IPS appliances.',
  },
  {
    acronym: 'GWLBE',
    expansion: 'Gateway Load Balancer Endpoint',
    category: 'Networking',
    note: 'VPC route-table target that steers traffic transparently through a GWLB.',
  },
  {
    acronym: 'HA',
    expansion: 'High Availability',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'HDD',
    expansion: 'Hard Disk Drive',
    category: 'Data & Storage',
    note: 'Magnetic block storage (EBS st1 and sc1) suited for sequential throughput, not high IOPS.',
  },
  {
    acronym: 'HPC',
    expansion: 'High-Performance Computing',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'HTML',
    expansion: 'HyperText Markup Language',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'HTTP',
    expansion: 'Hypertext Transfer Protocol',
    category: 'Networking',
  },
  {
    acronym: 'HTTPS',
    expansion: 'Hypertext Transfer Protocol Secure',
    category: 'Networking',
  },
  {
    acronym: 'IAM',
    expansion: 'AWS Identity and Access Management',
    category: 'Security',
  },
  {
    acronym: 'IdP',
    expansion: 'Identity Provider',
    category: 'Security',
    note: 'External workforce or consumer auth directory (Okta, Microsoft Entra ID, Google) using SAML/OIDC.',
  },
  {
    acronym: 'IDS',
    expansion: 'Intrusion Detection System',
    category: 'Security',
  },
  {
    acronym: 'IGW',
    expansion: 'Internet Gateway',
    category: 'Networking',
    note: 'Horizontally scaled VPC component enabling communication between public subnets and the internet.',
  },
  {
    acronym: 'IOPS',
    expansion: 'Input/Output Operations Per Second',
    category: 'Data & Storage',
  },
  {
    acronym: 'IoT',
    expansion: 'Internet of Things',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'IP',
    expansion: 'Internet Protocol',
    category: 'Networking',
  },
  {
    acronym: 'IPS',
    expansion: 'Intrusion Prevention System',
    category: 'Security',
  },
  {
    acronym: 'JSON',
    expansion: 'JavaScript Object Notation',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'JVM',
    expansion: 'Java Virtual Machine',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'JWT',
    expansion: 'JSON Web Token',
    category: 'Security',
  },
  {
    acronym: 'k-NN',
    expansion: 'k-Nearest Neighbors',
    category: 'Data & Storage',
    note: 'Vector similarity search query method used in semantic search and RAG.',
  },
  {
    acronym: 'KMS',
    expansion: 'AWS Key Management Service',
    category: 'Security',
    note: 'Managed service to create and control cryptographic keys across AWS services.',
  },
  {
    acronym: 'KV',
    expansion: 'Key-Value',
    category: 'Data & Storage',
  },
  {
    acronym: 'LB',
    expansion: 'Load Balancer',
    category: 'Networking',
  },
  {
    acronym: 'LLM',
    expansion: 'Large Language Model',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'MFA',
    expansion: 'Multi-Factor Authentication',
    category: 'Security',
  },
  {
    acronym: 'ML',
    expansion: 'Machine Learning',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'MPI',
    expansion: 'Message Passing Interface',
    category: 'Compute & Architecture',
    note: 'Inter-node communication standard for tightly coupled HPC clusters.',
  },
  {
    acronym: 'MRAP',
    expansion: 'S3 Multi-Region Access Point',
    category: 'Data & Storage',
    note: 'Single global S3 endpoint backed by AWS Global Accelerator across buckets in multiple Regions.',
  },
  {
    acronym: 'MREC',
    expansion: 'Multi-Region Eventual Consistency',
    category: 'Data & Storage',
    note: 'Default DynamoDB Global Tables replication mode optimized for lowest local latency.',
  },
  {
    acronym: 'MRSC',
    expansion: 'Multi-Region Strong Consistency',
    category: 'Data & Storage',
    note: 'DynamoDB Global Tables mode providing zero-RPO strongly consistent reads across Regions.',
  },
  {
    acronym: 'NACL',
    expansion: 'Network Access Control List',
    category: 'Networking',
    note: 'Stateless subnet-level firewall supporting explicit ALLOW and DENY rules in rule-number order.',
  },
  {
    acronym: 'NAT',
    expansion: 'Network Address Translation',
    category: 'Networking',
    note: 'Allows private-subnet instances to initiate outbound internet traffic without inbound exposure.',
  },
  {
    acronym: 'NLB',
    expansion: 'Network Load Balancer',
    category: 'Networking',
    note: 'Ultra-low-latency Layer 4 TCP/UDP load balancer supporting static Elastic IPs and PrivateLink.',
  },
  {
    acronym: 'NoSQL',
    expansion: 'Non-Relational Database (Not Only SQL)',
    category: 'Data & Storage',
  },
  {
    acronym: 'NVMe',
    expansion: 'Non-Volatile Memory Express',
    category: 'Data & Storage',
    note: 'High-speed PCIe SSD protocol used by EC2 Instance Store and Nitro EBS.',
  },
  {
    acronym: 'OAC',
    expansion: 'Origin Access Control',
    category: 'Security',
    note: 'Current CloudFront mechanism to restrict S3 bucket access (supports SSE-KMS and SigV4; replaces OAI).',
  },
  {
    acronym: 'OAI',
    expansion: 'Origin Access Identity (Legacy)',
    category: 'Security',
    note: 'Deprecated CloudFront S3 access identity; always prefer OAC or CloudFront VPC Origins.',
  },
  {
    acronym: 'OIDC',
    expansion: 'OpenID Connect',
    category: 'Security',
  },
  {
    acronym: 'OLAP',
    expansion: 'Online Analytical Processing',
    category: 'Data & Storage',
    note: 'Analytical data-warehouse workloads such as Amazon Redshift and Athena.',
  },
  {
    acronym: 'OLTP',
    expansion: 'Online Transaction Processing',
    category: 'Data & Storage',
    note: 'Transactional workloads such as RDS, Aurora, Aurora DSQL, and DynamoDB.',
  },
  {
    acronym: 'OS',
    expansion: 'Operating System',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'OSS',
    expansion: 'Open-Source Software',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'PHI',
    expansion: 'Protected Health Information',
    category: 'Security',
  },
  {
    acronym: 'PII',
    expansion: 'Personally Identifiable Information',
    category: 'Security',
  },
  {
    acronym: 'POSIX',
    expansion: 'Portable Operating System Interface',
    category: 'Data & Storage',
    note: 'Standard Linux/Unix file-system interface provided by EFS and FSx for Lustre.',
  },
  {
    acronym: 'QPS',
    expansion: 'Queries Per Second',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'RAG',
    expansion: 'Retrieval-Augmented Generation',
    category: 'Compute & Architecture',
    note: 'Pattern grounding LLM answers with retrieved embeddings (Bedrock Knowledge Bases + S3 Vectors).',
  },
  {
    acronym: 'RAM',
    expansion: 'Random Access Memory (also AWS Resource Access Manager)',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'RCP',
    expansion: 'Resource Control Policy',
    category: 'Security',
    note: 'AWS Organizations policy setting maximum permissions for who can access resources in member accounts.',
  },
  {
    acronym: 'RCU',
    expansion: 'Read Capacity Unit',
    category: 'Data & Storage',
    note: 'DynamoDB provisioned read throughput unit (4 KB strongly consistent or two eventual reads/sec).',
  },
  {
    acronym: 'RDS',
    expansion: 'Amazon Relational Database Service',
    category: 'AWS Service',
  },
  {
    acronym: 'REST',
    expansion: 'Representational State Transfer',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'RI',
    expansion: 'Reserved Instance',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'RPO',
    expansion: 'Recovery Point Objective',
    category: 'Compute & Architecture',
    note: 'Maximum acceptable amount of data loss measured in time between last backup/sync and outage.',
  },
  {
    acronym: 'RPS',
    expansion: 'Requests Per Second',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'RTC',
    expansion: 'S3 Replication Time Control',
    category: 'Data & Storage',
    note: 'Adds an SLA guaranteeing 99.99% of S3 objects replicate cross-Region within 15 minutes.',
  },
  {
    acronym: 'RTO',
    expansion: 'Recovery Time Objective',
    category: 'Compute & Architecture',
    note: 'Maximum acceptable downtime before a system must be restored after a failure.',
  },
  {
    acronym: 'S3',
    expansion: 'Amazon Simple Storage Service',
    category: 'AWS Service',
  },
  {
    acronym: 'SAA',
    expansion: 'Solutions Architect Associate',
    category: 'AWS Service',
  },
  {
    acronym: 'SaaS',
    expansion: 'Software as a Service',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'SAML',
    expansion: 'Security Assertion Markup Language',
    category: 'Security',
  },
  {
    acronym: 'SCIM',
    expansion: 'System for Cross-domain Identity Management',
    category: 'Security',
    note: 'Protocol synchronizing users and groups automatically from Okta/Entra ID into IAM Identity Center.',
  },
  {
    acronym: 'SCP',
    expansion: 'Service Control Policy',
    category: 'Security',
    note: 'AWS Organizations guardrail capping maximum permissions for IAM principals inside member accounts.',
  },
  {
    acronym: 'SDK',
    expansion: 'Software Development Kit',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'SEC',
    expansion: 'U.S. Securities and Exchange Commission',
    category: 'Security',
  },
  {
    acronym: 'SigV4',
    expansion: 'AWS Signature Version 4',
    category: 'Security',
    note: 'Cryptographic request-signing protocol used for IAM auth, OAC, and VPC Lattice.',
  },
  {
    acronym: 'SLA',
    expansion: 'Service Level Agreement',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'SMB',
    expansion: 'Server Message Block',
    category: 'Data & Storage',
    note: 'Windows shared file-system protocol supported by FSx for Windows File Server and FSx ONTAP.',
  },
  {
    acronym: 'SNS',
    expansion: 'Amazon Simple Notification Service',
    category: 'AWS Service',
  },
  {
    acronym: 'SQL',
    expansion: 'Structured Query Language',
    category: 'Data & Storage',
  },
  {
    acronym: 'SQS',
    expansion: 'Amazon Simple Queue Service',
    category: 'AWS Service',
  },
  {
    acronym: 'SRR',
    expansion: 'Same-Region Replication',
    category: 'Data & Storage',
    note: 'Replicates S3 objects automatically to another bucket within the same AWS Region.',
  },
  {
    acronym: 'SRT',
    expansion: 'AWS Shield Response Team',
    category: 'Security',
    note: '24/7 DDoS specialist team included exclusively with AWS Shield Advanced.',
  },
  {
    acronym: 'SSE-KMS',
    expansion: 'Server-Side Encryption with AWS KMS Keys',
    category: 'Security',
  },
  {
    acronym: 'SSE-S3',
    expansion: 'Server-Side Encryption with Amazon S3 Managed Keys',
    category: 'Security',
  },
  {
    acronym: 'SSH',
    expansion: 'Secure Shell',
    category: 'Security',
  },
  {
    acronym: 'SSM',
    expansion: 'AWS Systems Manager',
    category: 'AWS Service',
  },
  {
    acronym: 'SSO',
    expansion: 'Single Sign-On (now AWS IAM Identity Center)',
    category: 'Security',
  },
  {
    acronym: 'STS',
    expansion: 'AWS Security Token Service',
    category: 'Security',
    note: 'Issues short-lived temporary IAM credentials (AssumeRole, GetSessionToken).',
  },
  {
    acronym: 'TCP',
    expansion: 'Transmission Control Protocol',
    category: 'Networking',
  },
  {
    acronym: 'TLS',
    expansion: 'Transport Layer Security',
    category: 'Security',
  },
  {
    acronym: 'TTL',
    expansion: 'Time to Live',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'UDP',
    expansion: 'User Datagram Protocol',
    category: 'Networking',
  },
  {
    acronym: 'URL',
    expansion: 'Uniform Resource Locator',
    category: 'Networking',
  },
  {
    acronym: 'VPC',
    expansion: 'Amazon Virtual Private Cloud',
    category: 'Networking',
  },
  {
    acronym: 'VPN',
    expansion: 'Virtual Private Network',
    category: 'Networking',
  },
  {
    acronym: 'WAF',
    expansion: 'AWS Web Application Firewall',
    category: 'Security',
    note: 'Layer 7 HTTP firewall protecting CloudFront, ALB, and API Gateway.',
  },
  {
    acronym: 'WAN',
    expansion: 'Wide Area Network',
    category: 'Networking',
  },
  {
    acronym: 'WCU',
    expansion: 'Write Capacity Unit',
    category: 'Data & Storage',
    note: 'DynamoDB provisioned write throughput unit (1 KB item write per second).',
  },
  {
    acronym: 'WORM',
    expansion: 'Write-Once-Read-Many',
    category: 'Security',
    note: 'Immutable compliance retention enforced by S3 Object Lock and AWS Backup Vault Lock.',
  },
  {
    acronym: 'ABAC',
    expansion: 'Attribute-Based Access Control',
    category: 'Security',
    note: 'Authorization strategy using principal/resource tags or session attributes.',
  },
  {
    acronym: 'ACM',
    expansion: 'AWS Certificate Manager',
    category: 'Security',
    note: 'Provisions and auto-renews free public TLS certificates for ALB, CloudFront, and API Gateway.',
  },
  {
    acronym: 'AMQP',
    expansion: 'Advanced Message Queuing Protocol',
    category: 'Compute & Architecture',
    note: 'Open messaging protocol preserved when migrating RabbitMQ/ActiveMQ to Amazon MQ.',
  },
  {
    acronym: 'ARC',
    expansion: 'Amazon Route 53 Application Recovery Controller',
    category: 'Networking',
    note: 'Provides Zonal Shift and Zonal Autoshift to drain traffic away from an impaired AZ in seconds.',
  },
  {
    acronym: 'ARN',
    expansion: 'Amazon Resource Name',
    category: 'AWS Service',
    note: 'Globally unique identifier for an AWS resource used in IAM policies and APIs.',
  },
  {
    acronym: 'BAA',
    expansion: 'Business Associate Addendum',
    category: 'Security',
    note: 'HIPAA compliance agreement accepted via AWS Artifact.',
  },
  {
    acronym: 'BI',
    expansion: 'Business Intelligence',
    category: 'Data & Storage',
  },
  {
    acronym: 'CA',
    expansion: 'Certificate Authority',
    category: 'Security',
  },
  {
    acronym: 'CI',
    expansion: 'Continuous Integration',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'DRS',
    expansion: 'AWS Elastic Disaster Recovery',
    category: 'Compute & Architecture',
    note: 'Continuous block-level replication from on-premises/cloud VMs for fast DR failover and failback.',
  },
  {
    acronym: 'EDA',
    expansion: 'Electronic Design Automation',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'FIPS',
    expansion: 'Federal Information Processing Standards',
    category: 'Security',
    note: 'Government cryptographic validation standard (FIPS 140-3 Level 3 on AWS CloudHSM).',
  },
  {
    acronym: 'GDPR',
    expansion: 'General Data Protection Regulation',
    category: 'Security',
  },
  {
    acronym: 'GSI',
    expansion: 'Global Secondary Index',
    category: 'Data & Storage',
    note: 'DynamoDB index with an alternate partition key that can be added or deleted anytime.',
  },
  {
    acronym: 'HIPAA',
    expansion: 'Health Insurance Portability and Accountability Act',
    category: 'Security',
  },
  {
    acronym: 'HSM',
    expansion: 'Hardware Security Module',
    category: 'Security',
    note: 'Dedicated tamper-resistant hardware for cryptographic key custody (AWS CloudHSM).',
  },
  {
    acronym: 'IMDSv2',
    expansion: 'Instance Metadata Service Version 2',
    category: 'Security',
    note: 'Session-oriented EC2 metadata protocol blocking classic SSRF credential theft.',
  },
  {
    acronym: 'IRSA',
    expansion: 'IAM Roles for Service Accounts',
    category: 'Security',
    note: 'Older EKS OIDC method for pod IAM permissions (simplified by Amazon EKS Pod Identity).',
  },
  {
    acronym: 'ISO',
    expansion: 'International Organization for Standardization',
    category: 'Security',
  },
  {
    acronym: 'JMS',
    expansion: 'Java Message Service',
    category: 'Compute & Architecture',
    note: 'Standard enterprise messaging API supported natively by Amazon MQ.',
  },
  {
    acronym: 'LSI',
    expansion: 'Local Secondary Index',
    category: 'Data & Storage',
    note: 'DynamoDB index sharing the base partition key; creation-time only with a 10 GB collection limit.',
  },
  {
    acronym: 'MGN',
    expansion: 'AWS Application Migration Service',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'MQ',
    expansion: 'Message Queue (Amazon MQ)',
    category: 'AWS Service',
    note: 'Managed Apache ActiveMQ and RabbitMQ brokers preserving JMS, AMQP, and MQTT.',
  },
  {
    acronym: 'MQTT',
    expansion: 'Message Queuing Telemetry Transport',
    category: 'Networking',
  },
  {
    acronym: 'MSK',
    expansion: 'Amazon Managed Streaming for Apache Kafka',
    category: 'AWS Service',
  },
  {
    acronym: 'MSP',
    expansion: 'Managed Service Provider',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'mTLS',
    expansion: 'Mutual Transport Layer Security',
    category: 'Security',
    note: 'Two-way TLS authentication where both client and server present X.509 certificates.',
  },
  {
    acronym: 'NAS',
    expansion: 'Network Attached Storage',
    category: 'Data & Storage',
  },
  {
    acronym: 'NFS',
    expansion: 'Network File System',
    category: 'Data & Storage',
    note: 'Linux POSIX shared file protocol used by Amazon EFS and FSx.',
  },
  {
    acronym: 'OCU',
    expansion: 'OpenSearch Compute Unit',
    category: 'Data & Storage',
    note: 'Serverless auto-scaling compute unit for Amazon OpenSearch Serverless.',
  },
  {
    acronym: 'PCI-DSS',
    expansion: 'Payment Card Industry Data Security Standard',
    category: 'Security',
  },
  {
    acronym: 'PCR',
    expansion: 'Platform Configuration Register',
    category: 'Security',
    note: 'Cryptographic attestation measurement verified by KMS for AWS Nitro Enclaves.',
  },
  {
    acronym: 'PEM',
    expansion: 'Privacy-Enhanced Mail',
    category: 'Security',
  },
  {
    acronym: 'PITR',
    expansion: 'Point-in-Time Recovery',
    category: 'Data & Storage',
    note: 'Continuous per-second backup recovery up to 35 days in DynamoDB, RDS, and Aurora.',
  },
  {
    acronym: 'PKI',
    expansion: 'Public Key Infrastructure',
    category: 'Security',
  },
  {
    acronym: 'RBAC',
    expansion: 'Role-Based Access Control',
    category: 'Security',
  },
  {
    acronym: 'RDP',
    expansion: 'Remote Desktop Protocol',
    category: 'Networking',
  },
  {
    acronym: 'RPU',
    expansion: 'Redshift Processing Unit',
    category: 'Data & Storage',
    note: 'Serverless compute unit billed per second in Amazon Redshift Serverless.',
  },
  {
    acronym: 'SAN',
    expansion: 'Storage Area Network',
    category: 'Data & Storage',
  },
  {
    acronym: 'SOC',
    expansion: 'System and Organization Controls',
    category: 'Security',
    note: 'Independent security compliance reports (SOC 1/2/3) downloadable in AWS Artifact.',
  },
  {
    acronym: 'SQLi',
    expansion: 'SQL Injection',
    category: 'Security',
  },
  {
    acronym: 'SSRF',
    expansion: 'Server-Side Request Forgery',
    category: 'Security',
    note: 'Attack tricked into querying internal metadata endpoints (mitigated on EC2 by requiring IMDSv2).',
  },
  {
    acronym: 'STOMP',
    expansion: 'Simple Text Oriented Messaging Protocol',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'TPS',
    expansion: 'Transactions Per Second',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'VFX',
    expansion: 'Visual Effects',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'VTL',
    expansion: 'Virtual Tape Library',
    category: 'Data & Storage',
  },
  {
    acronym: 'X.509',
    expansion: 'Standard Public Key Digital Certificate Format',
    category: 'Security',
  },
  {
    acronym: 'XSS',
    expansion: 'Cross-Site Scripting',
    category: 'Security',
  },
  {
    acronym: 'YAML',
    expansion: 'YAML Ain’t Markup Language',
    category: 'Compute & Architecture',
  },
  {
    acronym: 'ZFS',
    expansion: 'Zettabyte File System (OpenZFS)',
    category: 'Data & Storage',
  },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const DEFAULT_COMPILED_ACRONYMS = ACRONYMS.map((entry) => ({
  entry,
  regex: new RegExp(
    `(?<![A-Za-z0-9-])${escapeRegex(entry.acronym)}(?:'?s)?(?![A-Za-z0-9-])`,
  ),
}));

export function extractAcronymsFromText(
  text: string,
  catalog: AcronymEntry[] = ACRONYMS,
): AcronymEntry[] {
  if (!text) return [];
  const compiled =
    catalog === ACRONYMS
      ? DEFAULT_COMPILED_ACRONYMS
      : catalog.map((entry) => ({
          entry,
          regex: new RegExp(
            `(?<![A-Za-z0-9-])${escapeRegex(entry.acronym)}(?:'?s)?(?![A-Za-z0-9-])`,
          ),
        }));
  const matches: AcronymEntry[] = [];
  for (const { entry, regex } of compiled) {
    if (regex.test(text)) {
      matches.push(entry);
    }
  }
  return matches.sort((a, b) => a.acronym.localeCompare(b.acronym));
}

export function extractAcronymsForQuestion(
  question: Question,
  includeExplanation: boolean,
  catalog: AcronymEntry[] = ACRONYMS,
): AcronymEntry[] {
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

  return extractAcronymsFromText(parts.join(' '), catalog);
}

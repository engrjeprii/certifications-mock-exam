import type { Question } from '../../types/question';

export const DOMAIN_2_QUESTIONS: Question[] = [
  {
    id: 'd2-01',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Aurora DSQL'],
    scenario:
      'A global payments platform requires a relational SQL database supporting active-active writes across two AWS Regions with strong consistency, ACID transactions, and automatic serverless scaling—without managing cross-Region replication lag, primary-replica failover, or custom sharding. Which AWS database service fits best?',
    options: [
      {
        id: 'a',
        text: 'Provision an Amazon Aurora DSQL multi-Region cluster with active-active endpoints in both Regions.',
      },
      {
        id: 'b',
        text: 'Deploy an Amazon Aurora Global Database cluster with write forwarding enabled on the secondary Region.',
      },
      {
        id: 'c',
        text: 'Deploy an Amazon RDS for PostgreSQL Multi-AZ DB Cluster in one Region with cross-Region read replicas.',
      },
      {
        id: 'd',
        text: 'Configure Amazon DynamoDB Global Tables across both Regions with Multi-Region Eventual Consistency.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora DSQL is a serverless, distributed PostgreSQL-compatible SQL database designed specifically for active-active multi-Region applications requiring strong consistency, ACID transactions, and zero infrastructure management.',
      optionBreakdown: {
        a: 'Correct. Aurora DSQL delivers serverless active-active multi-Region relational SQL with strong consistency and no failover management.',
        b: 'Incorrect. Aurora Global Database has a single writer Region with asynchronous physical replication to secondary Regions, so read replicas can lag and cross-Region failover is still required.',
        c: 'Incorrect. RDS cross-Region read replicas are read-only and asynchronous, not active-active strongly consistent writers.',
        d: 'Incorrect. DynamoDB is NoSQL (not relational SQL), and Multi-Region Eventual Consistency violates the strong consistency constraint.',
      },
      examClues: [
        'Relational SQL database with active-active writes across two AWS Regions',
        'Strong consistency and ACID transactions',
        'Without managing replication lag or primary-replica failover',
      ],
      serviceTakeaway:
        'Use Amazon Aurora DSQL when an architecture needs serverless, active-active multi-Region relational SQL with strong consistency. Contrast it with Aurora Global Database (single-writer Region + async read replicas).',
    },
    source: 'verified',
  },
  {
    id: 'd2-02',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon DynamoDB Global Tables', 'Multi-Region Strong Consistency'],
    scenario:
      'A distributed ledger application stores key-value account balances in Amazon DynamoDB across three AWS Regions. Previously, multi-Region deployments risked stale reads after a failover or concurrent cross-Region updates. The team needs active-active multi-Region reads that always return the latest committed state across Regions with zero RPO. Which DynamoDB capability solves this?',
    options: [
      {
        id: 'a',
        text: 'Configure DynamoDB Global Tables with Multi-Region Strong Consistency (MRSC).',
      },
      {
        id: 'b',
        text: 'Enable DynamoDB Global Tables with eventual consistency and DynamoDB Accelerator (DAX) in each Region.',
      },
      {
        id: 'c',
        text: 'Configure single-Region DynamoDB with hourly AWS Backup cross-Region copies and Route 53 failover.',
      },
      {
        id: 'd',
        text: 'Enable DynamoDB Streams and write a custom Lambda conflict-resolution function across Regions.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon DynamoDB Global Tables support Multi-Region Strong Consistency (MRSC) for zero-RPO, strongly consistent reads and writes across Regions without custom conflict resolution.',
      optionBreakdown: {
        a: 'Correct. DynamoDB Global Tables with MRSC guarantee strongly consistent multi-Region reads and zero RPO.',
        b: 'Incorrect. Default eventual consistency in Global Tables uses last-writer-wins async replication, and DAX is a single-Region cache that does not enforce cross-Region consistency.',
        c: 'Incorrect. Hourly cross-Region backups yield a 1-hour RPO and do not provide active-active multi-Region availability.',
        d: 'Incorrect. Custom stream-based synchronization still suffers asynchronous lag and complex race conditions.',
      },
      examClues: [
        'Key-value account balances across three AWS Regions',
        'Always return the latest committed state across Regions with zero RPO',
      ],
      serviceTakeaway:
        'DynamoDB Global Tables offer both Multi-Region Eventual Consistency (MREC, lowest local latency) and Multi-Region Strong Consistency (MRSC, zero-RPO strong consistency across Regions).',
    },
    source: 'verified',
  },
  {
    id: 'd2-03',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Lambda Durable Functions'],
    scenario:
      'A developer is writing a multi-step Python order-approval workflow inside AWS Lambda that must call a payment API, pause up to 7 days waiting for a human compliance sign-off callback, and resume cleanly from the exact checkpoint if interrupted—without paying for idle compute during the wait or authoring separate ASL JSON state-machine definitions. Which feature provides this directly in Lambda code?',
    options: [
      {
        id: 'a',
        text: 'Implement AWS Lambda Durable Functions with durable steps and wait checkpoints.',
      },
      {
        id: 'b',
        text: 'Run a standard AWS Lambda function with a 15-minute timeout sleeping while polling DynamoDB.',
      },
      {
        id: 'c',
        text: 'Send waiting order state to an Amazon SQS delay queue with a 7-day message visibility timeout.',
      },
      {
        id: 'd',
        text: 'Provision an Amazon EC2 Auto Scaling group of Spot Instances polling DynamoDB every 5 seconds.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda Durable Functions allow developers to write long-running, stateful workflows natively in standard Lambda code (Python, TypeScript/JavaScript) with built-in step checkpointing, automatic retries, and durable waits lasting up to 1 year without incurring idle compute charges.',
      optionBreakdown: {
        a: 'Correct. Lambda Durable Functions checkpoint step progress and suspend without compute billing during long waits up to 1 year.',
        b: 'Incorrect. Standard Lambda terminates after 15 minutes and bills continuously while sleeping and polling DynamoDB.',
        c: 'Incorrect. SQS maximum visibility timeout is 12 hours (and max delay is 15 minutes), so it cannot pause a stateful multi-step function for 7 days.',
        d: 'Incorrect. Spot Instances can be reclaimed with 2-minute notice and incur continuous compute charges during idle polling.',
      },
      examClues: [
        'Multi-step Python workflow inside AWS Lambda',
        'Pause up to 7 days waiting for human sign-off',
        'Resume from exact checkpoint without idle compute charges or separate ASL JSON',
      ],
      serviceTakeaway:
        'Use AWS Lambda Durable Functions when teams want checkpointed multi-step workflows and long human-in-the-loop waits (up to 1 year) directly in code, versus AWS Step Functions for visual ASL orchestration across many AWS SDK integrations.',
    },
    source: 'verified',
  },
  {
    id: 'd2-04',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon EKS Auto Mode'],
    scenario:
      'An engineering team wants to run portable Kubernetes workloads on AWS so they can keep standard Kubernetes manifests and ecosystem add-ons, but they lack dedicated platform staff to size EC2 node groups, manage Karpenter upgrades, patch node AMIs, or configure load-balancer and EBS CSI controllers. What is the lowest-overhead EKS architecture?',
    options: [
      {
        id: 'a',
        text: 'Deploy an Amazon EKS cluster with Amazon EKS Auto Mode enabled and default NodePools.',
      },
      {
        id: 'b',
        text: 'Deploy self-managed EC2 worker nodes with custom UserData bootstrap scripts and cron-based AMI rotation.',
      },
      {
        id: 'c',
        text: 'Deploy an Amazon EKS cluster using managed node groups with custom Karpenter and CSI Helm charts.',
      },
      {
        id: 'd',
        text: 'Deploy an Amazon EKS Anywhere cluster on-premises connected over an AWS Site-to-Site VPN.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EKS Auto Mode transfers operational ownership of Kubernetes compute nodes, autoscaling, storage CSI, load-balancing controllers, and immutable OS patching to AWS—giving teams standard Kubernetes portability with near-serverless operational overhead.',
      optionBreakdown: {
        a: 'Correct. EKS Auto Mode automates node selection, scaling, security patching, and core cluster add-ons on AWS.',
        b: 'Incorrect. Self-managed EC2 worker nodes create the exact operational burden the team wants to eliminate.',
        c: 'Incorrect. Managed node groups with self-managed Karpenter and CSI Helm charts still require the team to upgrade Karpenter, patch/rotate node AMIs, and maintain core controllers.',
        d: 'Incorrect. EKS Anywhere increases operational burden by requiring customer-managed on-premises hardware and OS upgrades.',
      },
      examClues: [
        'Keep standard Kubernetes manifests and ecosystem add-ons',
        'Do not size node groups, patch node AMIs, or manage CSI/LB controllers',
        'Lowest-overhead EKS architecture',
      ],
      serviceTakeaway:
        'EKS Auto Mode is the go-to SAA-C03 answer when a prompt requires Kubernetes (EKS) portability while minimizing infrastructure, node-group, and add-on maintenance.',
    },
    source: 'verified',
  },
  {
    id: 'd2-05',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon EventBridge Pipes', 'Amazon SQS', 'AWS Step Functions'],
    scenario:
      'An order processing service writes events to an Amazon SQS queue. Before triggering an AWS Step Functions workflow, only orders with status="PAID" should be forwarded, and each event needs customer tier metadata looked up from an API Destination—without writing and maintaining a custom polling Lambda function. Which service handles this point-to-point integration?',
    options: [
      {
        id: 'a',
        text: 'Create an Amazon EventBridge Pipe with SQS source, status filter, API Destination enrichment, and Step Functions.',
      },
      {
        id: 'b',
        text: 'Route messages from the SQS queue directly into an Amazon EventBridge Event Bus rule targeting Step Functions.',
      },
      {
        id: 'c',
        text: 'Use an AWS Glue streaming ETL job to poll the SQS queue, enrich records, and invoke Step Functions.',
      },
      {
        id: 'd',
        text: 'Configure Amazon Data Firehose with a Lambda transformation to read SQS messages and invoke Step Functions.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EventBridge Pipes provides managed point-to-point integration between a single source (like SQS, DynamoDB Streams, or Kinesis) and a target (like Step Functions), with built-in filtering and optional enrichment (Lambda, Step Functions, API Gateway, or API Destinations) and zero custom polling glue code.',
      optionBreakdown: {
        a: 'Correct. EventBridge Pipes natively polls SQS, filters events, enriches via API Destinations, and invokes Step Functions without custom Lambda glue.',
        b: 'Incorrect. An EventBridge Event Bus cannot directly poll an SQS queue or perform API Destination enrichment before targeting Step Functions.',
        c: 'Incorrect. AWS Glue streaming ETL reads from Kafka/Kinesis streams for data-lake transforms, not point-to-point SQS message enrichment into Step Functions.',
        d: 'Incorrect. Data Firehose delivers streaming data to destinations like S3, Redshift, or OpenSearch and cannot poll SQS or trigger Step Functions directly.',
      },
      examClues: [
        'SQS source -> filter -> enrich -> Step Functions target',
        'Without writing and maintaining a custom polling Lambda function',
      ],
      serviceTakeaway:
        'Remember the distinction: EventBridge Event Bus is many-to-many pub/sub routing; EventBridge Pipes is 1-to-1 ordered point-to-point integration (Source -> Filter -> Enrichment -> Target) that eliminates polling Lambda glue.',
    },
    source: 'verified',
  },
  {
    id: 'd2-06',
    domain: 2,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon S3 Multi-Region Access Points', 'S3 Cross-Region Replication', 'S3 Replication Time Control'],
    scenario:
      'A global document platform stores user uploads in Amazon S3 buckets in us-west-2 and eu-central-1. Application servers must use a single global endpoint that routes requests to the closest healthy Region, and compliance requires 99.99% of newly uploaded objects to replicate to the backup Region within 15 minutes with predictable SLA metrics. Which TWO S3 features satisfy these requirements?',
    options: [
      {
        id: 'a',
        text: 'Create an Amazon S3 Multi-Region Access Point (MRAP) spanning both buckets with failover controls.',
      },
      {
        id: 'b',
        text: 'Enable S3 Cross-Region Replication (CRR) with S3 Replication Time Control (RTC).',
      },
      {
        id: 'c',
        text: 'Configure S3 Same-Region Replication (SRR) with RTC between the us-west-2 and eu-central-1 buckets.',
      },
      {
        id: 'd',
        text: 'Enable S3 Transfer Acceleration and rely on standard best-effort CRR for a guaranteed 15-minute SLA.',
      },
      {
        id: 'e',
        text: 'Configure an Amazon Route 53 latency-based routing record pointing directly to both regional S3 buckets.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'S3 Multi-Region Access Points provide a single global S3 endpoint backed by AWS Global Accelerator that dynamically routes traffic to the lowest-latency active bucket and supports fast traffic failover. S3 Replication Time Control (RTC) adds a backed SLA guaranteeing most objects replicate in seconds and 99.99% within 15 minutes.',
      optionBreakdown: {
        a: 'Correct. MRAP provides one global endpoint with nearest-Region routing and failover controls across buckets.',
        b: 'Correct. CRR + RTC delivers predictable 15-minute SLA replication and replication progress metrics.',
        c: 'Incorrect. Same-Region Replication only replicates within the same AWS Region, not across us-west-2 and eu-central-1.',
        d: 'Incorrect. Standard CRR does not include the 15-minute SLA; RTC is required for SLA-backed replication.',
        e: 'Incorrect. Route 53 cannot route one S3 endpoint name directly across two differently named regional buckets with MRAP-style active failover controls.',
      },
      examClues: [
        'Single global endpoint routing to closest healthy Region',
        '99.99% of objects replicate within 15 minutes with SLA metrics',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Pair S3 Multi-Region Access Points (single global endpoint + routing/failover) with S3 CRR + Replication Time Control (15-minute SLA) for resilient active-active or active-passive global S3 architectures.',
    },
    source: 'verified',
  },
  {
    id: 'd2-07',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon SQS FIFO', 'Dead-Letter Queue (DLQ)'],
    scenario:
      'A financial clearing microservice processes account ledger updates where events for the same accountId must execute strictly in order and never be processed twice. Poison-pill messages that fail after 3 attempts must be isolated for manual inspection without blocking other accounts. What messaging design meets these requirements?',
    options: [
      {
        id: 'a',
        text: 'Use an SQS FIFO queue with accountId MessageGroupId, content-based deduplication, and a FIFO DLQ (maxReceiveCount=3).',
      },
      {
        id: 'b',
        text: 'Deploy an Amazon SQS Standard queue with a Standard DLQ (maxReceiveCount=3) and sort events by timestamp in consumers.',
      },
      {
        id: 'c',
        text: 'Configure an Amazon SNS Standard topic invoking an AWS Lambda function with max retry attempts of 3 and a Standard DLQ.',
      },
      {
        id: 'd',
        text: 'Use an Amazon SQS FIFO queue with a single static MessageGroupId="all" and an attached Standard DLQ (maxReceiveCount=3).',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'SQS FIFO guarantees strict FIFO ordering per MessageGroupId and exactly-once processing (via deduplication IDs). Using accountId as MessageGroupId lets different accounts process in parallel while preserving strict order per account, and a FIFO DLQ with maxReceiveCount=3 isolates failing messages.',
      optionBreakdown: {
        a: 'Correct. Per-account MessageGroupId preserves per-account order without head-of-line blocking across accounts, and FIFO DLQ matches the FIFO source.',
        b: 'Incorrect. SQS Standard provides best-effort ordering and at-least-once delivery, risking duplicates and out-of-order updates.',
        c: 'Incorrect. SNS Standard topics and asynchronous Lambda retries do not guarantee strict per-account ordering or exactly-once delivery.',
        d: 'Incorrect. A FIFO queue can only use a FIFO DLQ (not Standard), and a single global MessageGroupId would serialize every account behind one bottleneck.',
      },
      examClues: [
        'Events for the same accountId execute strictly in order',
        'Never be processed twice',
        'Isolate poison-pill messages after 3 attempts',
      ],
      serviceTakeaway:
        'In SQS FIFO, choose a granular MessageGroupId (such as accountId or orderId) so ordering is preserved per entity without blocking unrelated traffic, and always match FIFO queues with FIFO DLQs.',
    },
    source: 'verified',
  },
  {
    id: 'd2-08',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Route 53', 'AWS Global Accelerator'],
    scenario:
      'A real-time multiplayer gaming backend runs behind ALBs in two AWS Regions. Players connect from mobile devices on networks that aggressively cache DNS records for hours. When a Region becomes unhealthy, traffic must fail over globally within seconds without waiting for DNS TTL expiration, and clients require two static anycast IP addresses for firewall allowlisting. Which service should be used?',
    options: [
      {
        id: 'a',
        text: 'Deploy AWS Global Accelerator with endpoint groups in both Regions and continuous health checks.',
      },
      {
        id: 'b',
        text: 'Configure an Amazon Route 53 failover routing policy with health checks and a 60-second DNS TTL.',
      },
      {
        id: 'c',
        text: 'Deploy an Amazon CloudFront distribution with an Origin Group failing over between both regional ALBs.',
      },
      {
        id: 'd',
        text: 'Replace both ALBs with Network Load Balancers assigned regional Elastic IPs and Route 53 latency records.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Global Accelerator provides two static Anycast IP addresses at the AWS edge and routes TCP/UDP traffic over the AWS backbone to healthy regional endpoints. Because failover happens at the Anycast routing layer rather than DNS, sticky client DNS caches do not delay failover.',
      optionBreakdown: {
        a: 'Correct. Global Accelerator gives two static Anycast IPs and instant edge failover immune to client DNS caching.',
        b: 'Incorrect. Route 53 relies on DNS resolution; clients/ISPs that ignore short TTLs keep hitting the failed Region, and Route 53 does not provide static Anycast IPs.',
        c: 'Incorrect. CloudFront only supports HTTP/HTTPS (not general UDP/TCP game traffic) and does not provide two static Anycast IPs.',
        d: 'Incorrect. NLB Elastic IPs are regional per Availability Zone (not two global Anycast IPs), and Route 53 latency routing still suffers from client DNS caching during failover.',
      },
      examClues: [
        'Clients aggressively cache DNS records',
        'Fail over within seconds without waiting for DNS TTL',
        'Two static anycast IP addresses',
      ],
      serviceTakeaway:
        'Whenever an SAA-C03 question mentions static global IP addresses, non-HTTP TCP/UDP global acceleration, or bypassing slow DNS TTL failover, pick AWS Global Accelerator.',
    },
    source: 'verified',
  },
  {
    id: 'd2-09',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon RDS Multi-AZ DB Cluster', 'Amazon RDS'],
    scenario:
      'An enterprise runs a transactional PostgreSQL workload on Amazon RDS. They want automatic Multi-AZ failover in under 35 seconds (faster than the 60–120 second failover of a traditional standby instance) AND want to offload read-only reporting queries onto the two standby nodes without paying for separate read replicas. Which RDS deployment should they choose?',
    options: [
      {
        id: 'a',
        text: 'Deploy an Amazon RDS for PostgreSQL Multi-AZ DB Cluster across three Availability Zones.',
      },
      {
        id: 'b',
        text: 'Deploy an Amazon RDS for PostgreSQL Multi-AZ DB Instance with one primary and one standby instance.',
      },
      {
        id: 'c',
        text: 'Deploy a Single-AZ Amazon RDS for PostgreSQL instance with two asynchronous read replicas in separate AZs.',
      },
      {
        id: 'd',
        text: 'Deploy a Single-AZ Amazon RDS for PostgreSQL instance fronted by an Amazon ElastiCache for Redis cluster.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'An Amazon RDS Multi-AZ DB Cluster provisions one writer and two readable standby instances across three Availability Zones using local NVMe-backed instances and semi-synchronous replication. It provides up to 2x faster transaction commits, readable standby capacity, and typical failover times under 35 seconds.',
      optionBreakdown: {
        a: 'Correct. RDS Multi-AZ DB Cluster delivers two readable standby instances and sub-35-second automated failover.',
        b: 'Incorrect. A standard Multi-AZ DB Instance has only one non-readable standby and typically takes 60–120 seconds to fail over.',
        c: 'Incorrect. A single-AZ instance with an async read replica requires manual promotion (risking data loss) and does not guarantee sub-35s automatic failover.',
        d: 'Incorrect. ElastiCache does not provide database HA/failover if the underlying Single-AZ RDS instance fails.',
      },
      examClues: [
        'Failover in under 35 seconds',
        'Offload read-only queries onto readable standby nodes',
        'PostgreSQL on Amazon RDS',
      ],
      serviceTakeaway:
        'Know the RDS HA difference: Multi-AZ DB Instance = 1 primary + 1 non-readable standby (~60-120s failover); Multi-AZ DB Cluster = 1 writer + 2 readable standbys across 3 AZs (<35s failover).',
    },
    source: 'verified',
  },
  {
    id: 'd2-10',
    domain: 2,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['AWS Backup', 'AWS Backup Vault Lock'],
    scenario:
      'A hospital stores PHI across Amazon EBS volumes, Amazon RDS databases, and Amazon EFS file systems. Ransomware resilience rules require centralized daily backups across all three services, immutable protection so even compromised account administrators cannot delete backups during a 90-day retention window, and an isolated copy stored in a secondary AWS Region. Which TWO configurations meet these requirements?',
    options: [
      {
        id: 'a',
        text: 'Create an AWS Backup plan covering EBS, RDS, and EFS with cross-Region copy to a secondary Region vault.',
      },
      {
        id: 'b',
        text: 'Enable AWS Backup Vault Lock in Compliance mode on the backup vaults after the grace period.',
      },
      {
        id: 'c',
        text: 'Configure Amazon Data Lifecycle Manager (DLM) policies to copy EBS, RDS, and EFS snapshots cross-Region.',
      },
      {
        id: 'd',
        text: 'Export EBS, RDS, and EFS backups to an Amazon S3 bucket with Versioning and standard IAM deny policies.',
      },
      {
        id: 'e',
        text: 'Enable AWS Backup Vault Lock in Governance mode and configure EventBridge alerts on CloudTrail delete calls.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'AWS Backup centrally orchestrates scheduled backups and cross-Region copies across EBS, RDS, EFS, DynamoDB, and FSx. Enabling AWS Backup Vault Lock in Compliance mode makes recovery points immutable—even to the account root user—once the grace period expires.',
      optionBreakdown: {
        a: 'Correct. AWS Backup unifies EBS, RDS, and EFS backup schedules plus automated cross-Region vault replication.',
        b: 'Correct. Vault Lock in Compliance mode enforces WORM immutability against deletion by admins or attackers.',
        c: 'Incorrect. Amazon DLM manages EBS snapshots and AMIs only, not RDS databases or EFS file systems.',
        d: 'Incorrect. Standard S3 Versioning and IAM deny policies without Compliance Object Lock can still be bypassed or deleted by compromised administrators, and EBS snapshots are not exported natively as S3 objects.',
        e: 'Incorrect. Governance mode allows privileged administrators with bypass permissions to delete recovery points, and CloudTrail alerts are detective rather than preventive.',
      },
      examClues: [
        'Centralized backups across EBS, RDS, and EFS',
        'Immutable protection so administrators cannot delete backups',
        'Isolated copy in a secondary AWS Region',
      ],
      serviceTakeaway:
        'AWS Backup + Vault Lock (Compliance mode) + Cross-Region Copy is the canonical SAA-C03 pattern for multi-service ransomware-proof disaster recovery.',
    },
    source: 'verified',
  },
  {
    id: 'd2-11',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Route 53', 'AWS CloudFormation', 'Amazon Aurora'],
    scenario:
      'A company defines an enterprise DR requirement of RPO < 5 minutes and RTO < 15 minutes for a stateful web and database application, while keeping steady-state DR costs well below a full 100% active-active duplicate footprint. Which DR strategy balances sub-15-minute RTO with minimal idle compute cost?',
    options: [
      {
        id: 'a',
        text: 'Use Pilot Light with continuous cross-Region DB replication and DR Auto Scaling groups set to 0 capacity.',
      },
      {
        id: 'b',
        text: 'Use Backup and Restore by copying nightly database snapshots to DR and deploying via CloudFormation on failure.',
      },
      {
        id: 'c',
        text: 'Use Multi-Site Active-Active running 100% of production EC2 and database capacity continuously in both Regions.',
      },
      {
        id: 'd',
        text: 'Use Backup and Restore with hourly AWS Backup cross-Region RDS snapshots and manual VPC creation during failover.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'In AWS disaster recovery, Pilot Light keeps core data continuously replicated (meeting tight RPOs in seconds/minutes) while compute servers are kept off or minimal and rapidly spun up on failover—delivering low RTO (~10–15 minutes) at much lower cost than Multi-Site Active-Active.',
      optionBreakdown: {
        a: 'Correct. Pilot Light maintains live data replication for low RPO while scaling compute only during failover to control cost.',
        b: 'Incorrect. Backup and Restore with nightly snapshots has an RPO up to 24 hours and an RTO often measured in hours.',
        c: 'Incorrect. Multi-Site Active-Active has near-zero RTO/RPO, but runs full duplicate compute continuously and violates the cost constraint.',
        d: 'Incorrect. Hourly snapshots yield up to a 60-minute RPO (violating < 5 minutes) and manual VPC creation plus snapshot restore cannot meet < 15-minute RTO.',
      },
      examClues: [
        'RPO < 5 minutes and RTO < 15 minutes',
        'Keep steady-state DR costs well below a full 100% active-active duplicate footprint',
      ],
      serviceTakeaway:
        'Memorize the 4 AWS DR tiers in cost/speed order: Backup & Restore (hours) < Pilot Light (10s of min, data live/compute off) < Warm Standby (minutes, scaled-down live compute) < Multi-Site Active-Active (seconds, full live capacity).',
    },
    source: 'verified',
  },
  {
    id: 'd2-12',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon EC2 Auto Scaling', 'Application Load Balancer'],
    scenario:
      'An application behind an Application Load Balancer occasionally enters a deadlocked JVM state where the Linux OS stays healthy (EC2 status checks pass) yet the HTTP /health endpoint returns HTTP 500. Currently, EC2 Auto Scaling never replaces deadlocked instances. How should the architect fix this?',
    options: [
      {
        id: 'a',
        text: 'Set Auto Scaling HealthCheckType to ELB and configure the ALB target group check on /health for HTTP 200.',
      },
      {
        id: 'b',
        text: 'Reduce the Auto Scaling group HealthCheckGracePeriod from 300 seconds to 0 seconds with EC2 health checks.',
      },
      {
        id: 'c',
        text: 'Enable 1-minute CloudWatch detailed monitoring and attach a target tracking alarm on CPUUtilization.',
      },
      {
        id: 'd',
        text: 'Configure an Amazon Route 53 HTTP health check on /health and attach it directly to the EC2 Auto Scaling group.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'By default, EC2 Auto Scaling relies only on EC2 instance status checks, which do not inspect application-level health. Switching the ASG HealthCheckType to ELB causes Auto Scaling to terminate and replace any instance marked unhealthy by the ALB target group /health probe.',
      optionBreakdown: {
        a: 'Correct. Setting ASG health check type to ELB ties instance replacement directly to the ALB application /health check.',
        b: 'Incorrect. A 0-second grace period with EC2 health checks still ignores HTTP 500 errors and prematurely kills booting JVM instances.',
        c: 'Incorrect. Deadlocked JVMs often show normal or 0% CPU, and CloudWatch CPU scaling policies do not replace unhealthy individual instances.',
        d: 'Incorrect. Route 53 health checks monitor public DNS endpoints rather than individual private ASG instances and cannot trigger ASG instance replacement.',
      },
      examClues: [
        'EC2 status checks pass yet HTTP /health returns HTTP 500',
        'EC2 Auto Scaling never replaces deadlocked instances',
      ],
      serviceTakeaway:
        'Always change EC2 Auto Scaling health check type from default EC2 to ELB when instances sit behind a load balancer so application-level failures trigger automatic instance replacement.',
    },
    source: 'verified',
  },
  {
    id: 'd2-13',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon SNS', 'Amazon SQS'],
    scenario:
      'An e-commerce checkout service emits OrderConfirmed events that must independently trigger three downstream systems: Inventory, Shipping, and Billing. Each system processes messages at different speeds, and if Billing goes offline for 2 hours, no billing events may be lost while Inventory and Shipping keep running uninterrupted. Which pattern provides this resilience?',
    options: [
      {
        id: 'a',
        text: 'Publish OrderConfirmed events to an Amazon SNS topic with three separate Amazon SQS queue subscriptions.',
      },
      {
        id: 'b',
        text: 'Publish events to a single shared Amazon SQS queue polled competitively by Inventory, Shipping, and Billing.',
      },
      {
        id: 'c',
        text: 'Invoke Inventory, Shipping, and Billing endpoints synchronously via REST API calls from the checkout service.',
      },
      {
        id: 'd',
        text: 'Publish OrderConfirmed events to an Amazon SNS topic subscribed directly to HTTP/S endpoints for all services.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'SNS-to-SQS fan-out decouples publishers from multiple independent consumers. Every subscriber receives its own durable copy in its own SQS queue, so a 2-hour Billing outage simply buffers messages in Billing’s queue without impacting Inventory or Shipping.',
      optionBreakdown: {
        a: 'Correct. SNS + one SQS queue per consumer gives durable, isolated buffering and independent scaling per service.',
        b: 'Incorrect. Multiple services reading one SQS queue compete for messages—a message consumed and deleted by Inventory would never reach Billing.',
        c: 'Incorrect. Synchronous sequential REST calls tightly couple checkout availability to all three downstream services.',
        d: 'Incorrect. Direct SNS HTTP retries eventually drop messages if an endpoint stays offline past the retry window.',
      },
      examClues: [
        'Independently trigger three downstream systems',
        'Different processing speeds; 2-hour Billing outage must lose zero events',
      ],
      serviceTakeaway:
        'One-to-many decoupled processing with per-consumer buffering and durability is the classic SNS + multiple SQS queues fan-out pattern.',
    },
    source: 'verified',
  },
  {
    id: 'd2-14',
    domain: 2,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon Aurora', 'Amazon RDS Proxy'],
    scenario:
      'A high-traffic serverless API uses AWS Lambda functions inside a VPC to query an Amazon Aurora MySQL cluster. During traffic spikes, thousands of concurrent Lambda executions exhaust database max_connections and failover events take up to 30 seconds to recover client connections. Which TWO changes eliminate connection exhaustion and cut failover recovery time?',
    options: [
      {
        id: 'a',
        text: 'Deploy Amazon RDS Proxy in front of the Aurora cluster and point Lambda functions to the proxy endpoint.',
      },
      {
        id: 'b',
        text: 'Store DB credentials in AWS Secrets Manager and configure an IAM role for RDS Proxy authentication.',
      },
      {
        id: 'c',
        text: 'Remove VPC configuration from the Lambda functions and enable PubliclyAccessible on the Aurora writer.',
      },
      {
        id: 'd',
        text: 'Place a Network Load Balancer in front of the Aurora cluster to multiplex and pool MySQL TCP connections.',
      },
      {
        id: 'e',
        text: 'Increase max_connections in the Aurora parameter group and disable connection reuse across Lambda invocations.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon RDS Proxy sits between serverless compute (Lambda) and RDS/Aurora, pooling and multiplexing thousands of application connections over far fewer database connections while preserving connections across writer failovers (cutting failover recovery by up to 66%). RDS Proxy uses Secrets Manager and IAM roles for database authentication.',
      optionBreakdown: {
        a: 'Correct. RDS Proxy pools and shares DB connections across Lambda bursts and handles Aurora failovers transparently.',
        b: 'Correct. RDS Proxy integrates with Secrets Manager and IAM authentication to authenticate cleanly without hardcoding secrets.',
        c: 'Incorrect. Publicly exposing Aurora violates security best practices and does not fix connection exhaustion.',
        d: 'Incorrect. Network Load Balancers forward TCP connections 1:1 to targets without multiplexing/pooling SQL sessions or speeding Aurora writer failover.',
        e: 'Incorrect. Raising max_connections still exhausts database memory/CPU under Lambda bursts and does not speed up 30-second client failover recovery.',
      },
      examClues: [
        'Concurrent Lambda executions exhaust database max_connections',
        'Cut Aurora failover recovery time',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Whenever Lambda (or bursty serverless compute) hits RDS/Aurora connection limits or slow DNS-based DB failover, Amazon RDS Proxy + Secrets Manager is the standard solution.',
    },
    source: 'verified',
  },
  {
    id: 'd2-15',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'S3 Versioning', 'MFA Delete'],
    scenario:
      'A design studio stores raw master assets in Amazon S3. A junior engineer accidentally ran a recursive delete script that removed critical folders. To guard against accidental overwrites and deletions while requiring an extra hardware/virtual authenticator factor before permanently purging object versions, what should the architect enable?',
    options: [
      {
        id: 'a',
        text: 'Enable S3 Versioning and S3 MFA Delete on the bucket using the AWS account root credentials.',
      },
      {
        id: 'b',
        text: 'Require aws:MultiFactorAuthPresent in the S3 bucket policy without enabling S3 Versioning.',
      },
      {
        id: 'c',
        text: 'Enable S3 Versioning with an S3 Lifecycle rule that permanently deletes noncurrent versions after 1 day.',
      },
      {
        id: 'd',
        text: 'Enable S3 Server Access Logging and AWS CloudTrail data events without enabling S3 Versioning.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'S3 Versioning turns standard DELETE requests into reversible delete markers and preserves previous versions on overwrites. Adding MFA Delete requires a valid MFA token to permanently delete any object version or suspend versioning.',
      optionBreakdown: {
        a: 'Correct. S3 Versioning preserves prior versions and MFA Delete prevents irreversible version deletion without MFA.',
        b: 'Incorrect. Without S3 Versioning, accidental overwrites still destroy objects immediately and there are no preserved versions to guard with MFA Delete.',
        c: 'Incorrect. Expiring noncurrent versions after 1 day purges recovery history rather than protecting it with an extra MFA factor.',
        d: 'Incorrect. Access logging and CloudTrail data events only audit requests; without S3 Versioning, deleted objects cannot be recovered.',
      },
      examClues: [
        'Guard against accidental overwrites and deletions',
        'Extra authenticator factor before permanently purging versions',
      ],
      serviceTakeaway:
        'S3 Versioning protects against accidental overwrites and deletes (creating delete markers), while MFA Delete adds a second authentication gate before permanently deleting versions (note: enabling MFA Delete requires root credentials).',
    },
    source: 'verified',
  },
  {
    id: 'd2-16',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Step Functions', 'Amazon ECS', 'Amazon SQS'],
    scenario:
      'A video post-processing pipeline needs to orchestrate four sequential stages: transcode video (up to 45 minutes on ECS), extract thumbnails, run content moderation, and notify the creator—with conditional branching on moderation failure, automatic exponential backoff retries, and a visual execution audit trail. Which orchestrator fits best?',
    options: [
      {
        id: 'a',
        text: 'Use an AWS Step Functions Standard Workflow with ECS .sync integration, Lambda tasks, and SNS.',
      },
      {
        id: 'b',
        text: 'Configure an AWS Step Functions Express Workflow triggered synchronously via Amazon API Gateway.',
      },
      {
        id: 'c',
        text: 'Configure an Amazon EventBridge Scheduler rule polling S3 every 5 minutes to trigger each stage.',
      },
      {
        id: 'd',
        text: 'Orchestrate all four stages synchronously inside a single AWS Lambda function with a 15-minute timeout.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Step Functions Standard Workflows support long-running executions (up to 1 year), exact-once execution semantics, full execution history/visual audit logs, native ECS .sync task integration, built-in Catch/Retry exponential backoff, and conditional Choice states.',
      optionBreakdown: {
        a: 'Correct. Standard Workflows handle 45-minute ECS runs, conditional branching, retries, and full execution audit trails.',
        b: 'Incorrect. Express Workflows have a 5-minute maximum duration and cannot wait for a 45-minute ECS job.',
        c: 'Incorrect. Cron polling adds latency and lacks conditional branching, retry state, and execution history.',
        d: 'Incorrect. Lambda has a 15-minute max timeout and cannot wait synchronously for a 45-minute job.',
      },
      examClues: [
        '45-minute ECS task plus sequential stages',
        'Conditional branching, exponential backoff retries, and visual audit trail',
      ],
      serviceTakeaway:
        'Step Functions Standard Workflows = up to 1 year duration, exactly-once, full visual audit history; Express Workflows = up to 5 minutes, high-volume event processing (>100,000/sec).',
    },
    source: 'verified',
  },
];

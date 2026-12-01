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
        text: 'Amazon Aurora DSQL configured as a multi-Region cluster with strongly consistent active-active endpoints.',
      },
      {
        id: 'b',
        text: 'Amazon Aurora Global Database with write forwarding enabled on secondary Region readers.',
      },
      {
        id: 'c',
        text: 'Amazon RDS for PostgreSQL Multi-AZ DB Cluster with cross-Region read replicas.',
      },
      {
        id: 'd',
        text: 'Amazon DynamoDB Global Tables with eventual consistency.',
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
        d: 'Incorrect. DynamoDB is NoSQL (not relational SQL), and eventual consistency violates the strong consistency constraint.',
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
        text: 'Use single-Region DynamoDB with scheduled AWS Backup cross-Region copies every hour.',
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
        c: 'Incorrect. Hourly backups yield a 1-hour RPO and do not provide active-active multi-Region availability.',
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
        text: 'AWS Lambda Durable Functions using durable steps and wait checkpoints.',
      },
      {
        id: 'b',
        text: 'Standard synchronous AWS Lambda with time.sleep() inside a 15-minute execution loop.',
      },
      {
        id: 'c',
        text: 'Amazon SQS delay queues with visibility timeouts extended to 7 days.',
      },
      {
        id: 'd',
        text: 'Amazon EC2 Spot Instances polling DynamoDB every 5 seconds in a cron loop.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda Durable Functions allow developers to write long-running, stateful workflows natively in standard Lambda code (Python, TypeScript/JavaScript) with built-in step checkpointing, automatic retries, and durable waits lasting up to 1 year without incurring idle compute charges.',
      optionBreakdown: {
        a: 'Correct. Lambda Durable Functions checkpoint step progress and suspend without compute billing during long waits up to 1 year.',
        b: 'Incorrect. Standard Lambda terminates after 15 minutes and bills continuously while sleeping.',
        c: 'Incorrect. SQS maximum visibility timeout is 12 hours (and max delay is 15 minutes), so it cannot pause a stateful multi-step function for 7 days.',
        d: 'Incorrect. Spot Instances can be reclaimed with 2-minute notice and pay continuously for idle polling.',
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
        text: 'Enable Amazon EKS Auto Mode so AWS automatically provisions optimal compute instances, scales nodes, patches OS AMIs, and manages core cluster controllers.',
      },
      {
        id: 'b',
        text: 'Deploy self-managed EC2 worker nodes with custom UserData bootstrap scripts and cron-based AMI rotation.',
      },
      {
        id: 'c',
        text: 'Migrate all Kubernetes manifests to AWS Elastic Beanstalk single-container Docker environments.',
      },
      {
        id: 'd',
        text: 'Use Amazon EKS Anywhere on-premises and connect it over AWS Site-to-Site VPN.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EKS Auto Mode transfers operational ownership of Kubernetes compute nodes, autoscaling, storage CSI, load-balancing controllers, and immutable OS patching to AWS—giving teams standard Kubernetes portability with near-serverless operational overhead.',
      optionBreakdown: {
        a: 'Correct. EKS Auto Mode automates node selection, scaling, security patching, and core cluster add-ons on AWS.',
        b: 'Incorrect. Self-managed EC2 worker nodes create the exact operational burden the team wants to eliminate.',
        c: 'Incorrect. Elastic Beanstalk is not a Kubernetes control plane and cannot run Kubernetes manifests or ecosystem CRDs.',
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
        text: 'Amazon EventBridge Pipes connecting SQS as the source, a JSON filter pattern, API Destination enrichment, and Step Functions as the target.',
      },
      {
        id: 'b',
        text: 'Amazon SNS topic subscription directly attached to SQS with Step Functions polling SQS.',
      },
      {
        id: 'c',
        text: 'AWS Glue DataBrew job polling SQS every minute to enrich messages.',
      },
      {
        id: 'd',
        text: 'Amazon Kinesis Data Firehose transforming SQS messages into Step Functions executions.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EventBridge Pipes provides managed point-to-point integration between a single source (like SQS, DynamoDB Streams, or Kinesis) and a target (like Step Functions), with built-in filtering and optional enrichment (Lambda, Step Functions, API Gateway, or API Destinations) and zero custom polling glue code.',
      optionBreakdown: {
        a: 'Correct. EventBridge Pipes natively polls SQS, filters events, enriches via API Destinations, and invokes Step Functions without custom Lambda glue.',
        b: 'Incorrect. SNS pushes to SQS rather than reading from SQS, and Step Functions cannot natively poll SQS with API enrichment without glue.',
        c: 'Incorrect. AWS Glue DataBrew is a visual data-preparation tool for S3 datasets, not an event-driven SQS-to-Step-Functions pipe.',
        d: 'Incorrect. Data Firehose delivers streaming data to S3/Redshift/OpenSearch and cannot poll SQS or trigger Step Functions directly.',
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
        text: 'Use S3 Same-Region Replication (SRR) between the us-west-2 and eu-central-1 buckets.',
      },
      {
        id: 'd',
        text: 'Enable S3 Transfer Acceleration and rely on standard best-effort CRR for a guaranteed 15-minute SLA.',
      },
      {
        id: 'e',
        text: 'Create an Application Load Balancer in front of both S3 buckets for global Anycast routing.',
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
        e: 'Incorrect. ALBs are regional VPC resources and do not provide global Anycast routing to multi-Region S3 buckets.',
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
        text: 'Use an Amazon SQS FIFO queue with accountId as the MessageGroupId, content-based deduplication enabled, and an attached FIFO Dead-Letter Queue (DLQ) with maxReceiveCount=3.',
      },
      {
        id: 'b',
        text: 'Use an Amazon SQS Standard queue with a Standard DLQ and sort messages by timestamp in the consumer.',
      },
      {
        id: 'c',
        text: 'Use an Amazon SNS Standard topic directly invoking an AWS Lambda function with max retry attempts set to 3.',
      },
      {
        id: 'd',
        text: 'Use an Amazon SQS FIFO queue with a single static MessageGroupId="all" and a Standard DLQ.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'SQS FIFO guarantees strict FIFO ordering per MessageGroupId and exactly-once processing (via deduplication IDs). Using accountId as MessageGroupId lets different accounts process in parallel while preserving strict order per account, and a FIFO DLQ with maxReceiveCount=3 isolates failing messages.',
      optionBreakdown: {
        a: 'Correct. Per-account MessageGroupId preserves per-account order without head-of-line blocking across accounts, and FIFO DLQ matches the FIFO source.',
        b: 'Incorrect. SQS Standard provides best-effort ordering and at-least-once delivery, risking duplicates and out-of-order updates.',
        c: 'Incorrect. SNS Standard topics do not guarantee strict ordering or exactly-once delivery.',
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
        text: 'AWS Global Accelerator with endpoint groups in both Regions and continuous health checks.',
      },
      {
        id: 'b',
        text: 'Amazon Route 53 failover routing policy with a 60-second TTL.',
      },
      {
        id: 'c',
        text: 'Amazon CloudFront in front of both ALBs using origin failover.',
      },
      {
        id: 'd',
        text: 'Elastic IP addresses attached directly to each regional ALB.',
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
        d: 'Incorrect. ALBs do not support Elastic IPs (only NLBs support regional EIPs), and EIPs are regional rather than global Anycast.',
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
        text: 'Amazon RDS Multi-AZ DB Cluster (one writer instance and two readable standby instances across three AZs).',
      },
      {
        id: 'b',
        text: 'Amazon RDS Multi-AZ DB Instance (one primary and one non-readable standby instance).',
      },
      {
        id: 'c',
        text: 'Single-AZ Amazon RDS instance with a single asynchronous read replica in another AZ.',
      },
      {
        id: 'd',
        text: 'Amazon ElastiCache cluster in front of a Single-AZ RDS instance.',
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
        text: 'Create an AWS Backup plan covering EBS, RDS, and EFS with a cross-Region copy action to a vault in a secondary Region.',
      },
      {
        id: 'b',
        text: 'Enable AWS Backup Vault Lock in Compliance mode on the backup vaults after the grace period.',
      },
      {
        id: 'c',
        text: 'Configure Amazon Data Lifecycle Manager (DLM) to copy RDS and EFS snapshots into S3 Glacier.',
      },
      {
        id: 'd',
        text: 'Use an S3 bucket policy without Object Lock to store exported EBS snapshots.',
      },
      {
        id: 'e',
        text: 'Grant backup administrators full delete permissions in IAM and rely on CloudTrail alerts.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'AWS Backup centrally orchestrates scheduled backups and cross-Region copies across EBS, RDS, EFS, DynamoDB, and FSx. Enabling AWS Backup Vault Lock in Compliance mode makes recovery points immutable—even to the account root user—once the grace period expires.',
      optionBreakdown: {
        a: 'Correct. AWS Backup unifies EBS, RDS, and EFS backup schedules plus automated cross-Region vault replication.',
        b: 'Correct. Vault Lock in Compliance mode enforces WORM immutability against deletion by admins or attackers.',
        c: 'Incorrect. Amazon DLM manages EBS snapshots and AMIs only, not RDS or EFS backups.',
        d: 'Incorrect. EBS snapshots are managed as incremental AWS blocks rather than plain S3 objects without Object Lock.',
        e: 'Incorrect. Detective CloudTrail alerts do not prevent ransomware or a rogue admin from deleting backups.',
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
        text: 'Pilot Light: continuously replicate the database to the DR Region (e.g., Aurora Global Database) while keeping application compute scaled to 0/minimal until Route 53 + Auto Scaling launches capacity on failover.',
      },
      {
        id: 'b',
        text: 'Backup and Restore: store nightly database snapshots in S3 and provision the entire stack via CloudFormation only after a disaster.',
      },
      {
        id: 'c',
        text: 'Multi-Site Active-Active: run 100% of production EC2 capacity continuously in both Regions simultaneously.',
      },
      {
        id: 'd',
        text: 'Single-AZ snapshot restore into a new VPC created manually during an outage.',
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
        d: 'Incorrect. Manual VPC creation and snapshot restore cannot reliably achieve < 15-minute RTO or < 5-minute RPO.',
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
        text: 'Enable ELB health checks on the Auto Scaling group and configure the ALB target group health check to probe /health for HTTP 200.',
      },
      {
        id: 'b',
        text: 'Switch the Auto Scaling group health check grace period to 0 seconds.',
      },
      {
        id: 'c',
        text: 'Enable detailed CloudWatch 1-minute EC2 CPU monitoring on the Auto Scaling group.',
      },
      {
        id: 'd',
        text: 'Move all instances into a single Availability Zone so the ALB monitors them faster.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'By default, EC2 Auto Scaling relies only on EC2 instance status checks, which do not inspect application-level health. Switching the ASG HealthCheckType to ELB causes Auto Scaling to terminate and replace any instance marked unhealthy by the ALB target group /health probe.',
      optionBreakdown: {
        a: 'Correct. Setting ASG health check type to ELB ties instance replacement directly to the ALB application /health check.',
        b: 'Incorrect. A 0-second grace period prematurely kills newly booting instances before the JVM finishes starting.',
        c: 'Incorrect. Deadlocked JVMs often show normal or 0% CPU and CloudWatch CPU metrics do not replace ELB health checks.',
        d: 'Incorrect. Reducing to a single AZ destroys Multi-AZ fault tolerance and has no effect on health-check detection.',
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
        text: 'Fan-out architecture: publish OrderConfirmed events to an Amazon SNS topic subscribed to three separate Amazon SQS queues (one per downstream service).',
      },
      {
        id: 'b',
        text: 'Publish events to a single shared Amazon SQS queue polled competitively by Inventory, Shipping, and Billing.',
      },
      {
        id: 'c',
        text: 'Have checkout make synchronous REST calls sequentially to Inventory, Shipping, and Billing.',
      },
      {
        id: 'd',
        text: 'Use Amazon SNS HTTP/S subscriptions directly to Billing without buffering.',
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
        text: 'Place Amazon RDS Proxy in front of the Aurora cluster and update Lambda functions to connect to the RDS Proxy endpoint.',
      },
      {
        id: 'b',
        text: 'Store database credentials in AWS Secrets Manager and attach an IAM role allowing Lambda/RDS Proxy IAM authentication.',
      },
      {
        id: 'c',
        text: 'Move Lambda functions out of the VPC and enable public access on the Aurora writer instance.',
      },
      {
        id: 'd',
        text: 'Add an Application Load Balancer in front of the Aurora cluster to pool TCP SQL connections.',
      },
      {
        id: 'e',
        text: 'Replace Aurora with Amazon Redshift Serverless for single-row OLTP updates.',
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
        d: 'Incorrect. ALBs only route HTTP/HTTPS Layer 7 requests and cannot pool MySQL protocol connections.',
        e: 'Incorrect. Redshift Serverless is an OLAP analytical data warehouse, not a transactional OLTP database.',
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
        text: 'Enable S3 Versioning and configure S3 MFA Delete on the bucket using the bucket owner root account.',
      },
      {
        id: 'b',
        text: 'Enable S3 Transfer Acceleration and S3 Intelligent-Tiering.',
      },
      {
        id: 'c',
        text: 'Attach an S3 Lifecycle rule that expires current versions after 1 day.',
      },
      {
        id: 'd',
        text: 'Turn on S3 Server Access Logging to restore deleted files automatically.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'S3 Versioning turns standard DELETE requests into reversible delete markers and preserves previous versions on overwrites. Adding MFA Delete requires a valid MFA token to permanently delete any object version or suspend versioning.',
      optionBreakdown: {
        a: 'Correct. S3 Versioning preserves prior versions and MFA Delete prevents irreversible version deletion without MFA.',
        b: 'Incorrect. Transfer Acceleration speeds uploads and Intelligent-Tiering optimizes cost; neither protects against accidental deletes.',
        c: 'Incorrect. Expiring versions after 1 day removes safety history rather than protecting it.',
        d: 'Incorrect. Access logging records requests for auditing; it cannot restore deleted object data.',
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
        text: 'AWS Step Functions Standard Workflow orchestrating the ECS task (.sync), Lambda functions, and SNS notifications.',
      },
      {
        id: 'b',
        text: 'AWS Step Functions Express Workflow running synchronously via API Gateway.',
      },
      {
        id: 'c',
        text: 'An Amazon EventBridge scheduled cron rule polling S3 every 5 minutes.',
      },
      {
        id: 'd',
        text: 'A single AWS Lambda function chaining HTTP calls to ECS.',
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

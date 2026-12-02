import type { Question } from '../../types/question';

export const DOMAIN_4_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'd4-13',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3 Glacier', 'Amazon S3 Lifecycle'],
    scenario:
      'A medical imaging archive stores 400 TB of historical X-rays in Amazon S3. Once an X-ray is 30 days old, it is accessed less than once a year, yet when an emergency doctor requests an archived scan, it must download within milliseconds—at the lowest possible storage price. Which S3 storage class satisfies millisecond retrieval at lowest cost?',
    options: [
      {
        id: 'a',
        text: 'Create an S3 Lifecycle rule to transition objects after 30 days to Amazon S3 Glacier Instant Retrieval.',
      },
      {
        id: 'b',
        text: 'Create an S3 Lifecycle rule to transition objects after 30 days to S3 Glacier Flexible Retrieval.',
      },
      {
        id: 'c',
        text: 'Create an S3 Lifecycle rule to transition objects after 30 days to Amazon S3 Standard-IA.',
      },
      {
        id: 'd',
        text: 'Create an S3 Lifecycle rule to transition objects after 30 days to Amazon S3 Glacier Deep Archive.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Glacier Instant Retrieval delivers the lowest storage cost (~68% cheaper than S3 Standard-IA) for long-lived archive data accessed roughly once a quarter or year while still returning objects instantaneously in milliseconds without an async restore job.',
      optionBreakdown: {
        a: 'Correct. Glacier Instant Retrieval combines archive-level pricing with millisecond synchronous access.',
        b: 'Incorrect. Glacier Flexible Retrieval takes 1–5 minutes (Expedited) up to 12 hours to restore, failing millisecond access.',
        c: 'Incorrect. S3 Standard-IA costs roughly three times more per GB-month than Glacier Instant Retrieval for data accessed less than once a year.',
        d: 'Incorrect. Glacier Deep Archive takes 12–48 hours to restore and fails the millisecond download requirement.',
      },
      examClues: [
        'Accessed less than once a year',
        'Must download within milliseconds at lowest possible price',
      ],
      serviceTakeaway:
        'Match S3 archive classes to restore SLA: milliseconds = Glacier Instant Retrieval; minutes to hours = Glacier Flexible Retrieval; 12 to 48 hours = Glacier Deep Archive (cheapest).',
    },
    source: 'verified',
  },
  {
    id: 'd4-14',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'Amazon S3 One Zone-IA'],
    scenario:
      'A photo-sharing platform stores indestructible original RAW photos in S3 Standard across multiple AZs. It also generates resized thumbnail previews stored in S3 that are accessed infrequently after 30 days and can be trivially regenerated from the original RAW files if an Availability Zone fails. How should the team store those secondary thumbnails at minimum cost while keeping millisecond reads?',
    options: [
      {
        id: 'a',
        text: 'Store the regenerated thumbnails in the Amazon S3 One Zone-Infrequent Access storage class.',
      },
      {
        id: 'b',
        text: 'Store the thumbnails in Amazon S3 Standard-Infrequent Access with Cross-Region Replication enabled.',
      },
      {
        id: 'c',
        text: 'Move the thumbnails into an Amazon S3 Express One Zone directory bucket in a single Availability Zone.',
      },
      {
        id: 'd',
        text: 'Transition the thumbnails to Amazon S3 Glacier Flexible Retrieval with Expedited retrievals enabled.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 One Zone-IA costs 20% less than Standard-IA because data resides in a single Availability Zone—making it the canonical cost-optimized answer whenever objects are infrequently accessed AND easily recreatable from primary sources.',
      optionBreakdown: {
        a: 'Correct. One Zone-IA cuts infrequent storage cost by 20% for easily recreatable secondary derivatives with millisecond access.',
        b: 'Incorrect. Standard-IA costs more than One Zone-IA, and Cross-Region Replication multiplies storage and transfer costs for recreatable copies.',
        c: 'Incorrect. S3 Express One Zone is a high-performance low-latency tier priced much higher than One Zone-IA.',
        d: 'Incorrect. Glacier Flexible Retrieval requires 1–5 minute asynchronous restores even with Expedited retrieval and fails millisecond reads.',
      },
      examClues: [
        'Secondary thumbnails easily regenerated from original RAW files',
        'Infrequently accessed with millisecond reads at minimum cost',
      ],
      serviceTakeaway:
        'Whenever SAA-C03 mentions "easily recreatable" or "secondary derived copies" with infrequent access, pick S3 One Zone-IA (20% cheaper than Standard-IA).',
    },
    source: 'verified',
  },
  {
    id: 'd4-15',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon EFS', 'EFS Lifecycle Management'],
    scenario:
      'An enterprise stores 80 TB of shared Linux engineering logs and build artifacts on Amazon EFS. Over 85% of the files are never read again after 30 days, yet compliance requires keeping them mounted on the POSIX file system for 3 years. How can the team reduce EFS storage costs by more than 80% automatically with zero application changes?',
    options: [
      {
        id: 'a',
        text: 'Enable EFS Lifecycle Management to tier inactive files to EFS Infrequent Access and EFS Archive.',
      },
      {
        id: 'b',
        text: 'Switch the EFS file system throughput mode from Bursting to Elastic throughput without enabling lifecycle rules.',
      },
      {
        id: 'c',
        text: 'Configure an AWS DataSync task to move files older than 30 days to S3 Glacier and delete them from EFS.',
      },
      {
        id: 'd',
        text: 'Copy files older than 30 days onto Amazon EBS Cold HDD (sc1) volumes attached to a single EC2 NFS server.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EFS Lifecycle Management transparently tiers inactive files from EFS Standard to EFS Infrequent Access (up to 92% cheaper) and EFS Archive (even lower cost for cold POSIX data) while keeping every file visible under the exact same POSIX directory path.',
      optionBreakdown: {
        a: 'Correct. EFS Lifecycle Management tiers cold files to EFS IA / EFS Archive transparently with zero code or mount changes.',
        b: 'Incorrect. Changing throughput mode does not reduce storage costs for the 85% cold files sitting in EFS Standard.',
        c: 'Incorrect. Moving files off EFS to S3 Glacier removes them from the POSIX mount namespace, violating the 3-year mounted POSIX requirement.',
        d: 'Incorrect. Self-managing an EC2 NFS server on EBS Cold HDD adds single-AZ operational overhead and breaks managed EFS POSIX sharing.',
      },
      examClues: [
        '80 TB on Amazon EFS with 85% untouched after 30 days',
        'Keep files mounted on POSIX for 3 years with zero app changes',
      ],
      serviceTakeaway:
        'Enable EFS Lifecycle Management (to EFS IA and EFS Archive) whenever EFS holds large volumes of older infrequently accessed files under one POSIX namespace.',
    },
    source: 'verified',
  },
  {
    id: 'd4-16',
    domain: 4,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon EBS', 'AWS Compute Optimizer'],
    scenario:
      'A FinOps audit across 120 EC2 servers finds two chronic sources of EBS waste: (1) hundreds of older 500 GB gp2 volumes provisioned solely for 1,500 IOPS, and (2) dozens of unattached EBS volumes and obsolete 2-year-old snapshots left behind after EC2 instances were terminated. Which TWO steps cut EBS spend cleanly with zero downtime?',
    options: [
      {
        id: 'a',
        text: 'Modify the gp2 EBS volumes online to the gp3 volume type using Elastic Volumes.',
      },
      {
        id: 'b',
        text: 'Locate unattached EBS volumes and stale snapshots with Trusted Advisor and delete unneeded resources.',
      },
      {
        id: 'c',
        text: 'Convert the 500 GB gp2 volumes to io2 Block Express volumes provisioned with 3,000 IOPS each.',
      },
      {
        id: 'd',
        text: 'Resize the 500 GB gp2 volumes up to 1 TB each so they reach 3,000 baseline IOPS without io2 charges.',
      },
      {
        id: 'e',
        text: 'Enable Amazon EBS Fast Snapshot Restore on the 2-year-old snapshots while keeping unattached volumes available.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Migrating `gp2` to `gp3` immediately drops per-GB pricing by ~20% while granting 3,000 IOPS and 125 MB/s free baseline with zero downtime. Unattached ("available") EBS volumes continue billing full GB-month rates forever after EC2 termination until deleted.',
      optionBreakdown: {
        a: 'Correct. Converting gp2 -> gp3 online cuts base storage cost ~20% and includes 3,000 free IOPS.',
        b: 'Correct. Purging orphaned unattached EBS volumes and obsolete snapshots eliminates pure idle waste.',
        c: 'Incorrect. io2 Block Express charges higher per-GB storage plus per-provisioned-IOPS fees, increasing EBS spend.',
        d: 'Incorrect. Doubling gp2 volume size to 1 TB doubles monthly GB storage charges instead of upgrading to gp3.',
        e: 'Incorrect. Fast Snapshot Restore adds hourly DSU fees and keeping available volumes continues full GB-month billing.',
      },
      examClues: [
        'Older gp2 volumes and unattached EBS volumes left after termination',
        'Cut EBS spend cleanly with zero downtime',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Top two EBS cost quick wins: upgrade gp2 -> gp3 online (~20% cheaper + 3,000 free IOPS) and clean up unattached "available" EBS volumes.',
    },
    source: 'verified',
  },
  {
    id: 'd4-17',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Aurora', 'Aurora I/O-Optimized'],
    scenario:
      'An analytics-heavy Amazon Aurora PostgreSQL production cluster runs continuously 24/7 with stable compute size, and Cost Explorer reveals that per-million I/O request charges now account for 45% of the total monthly Aurora bill. How can the team cut their Aurora bill and make monthly spend completely predictable without rewriting SQL queries?',
    options: [
      {
        id: 'a',
        text: 'Switch the Aurora cluster storage configuration from Aurora Standard to Aurora I/O-Optimized.',
      },
      {
        id: 'b',
        text: 'Add two Aurora Read Replicas to distribute read queries across multiple DB instances in the cluster.',
      },
      {
        id: 'c',
        text: 'Migrate the production cluster to an Amazon RDS Single-AZ db.t4g.medium instance with gp3 storage.',
      },
      {
        id: 'd',
        text: 'Configure Amazon RDS Proxy in front of the Aurora writer endpoint to pool application connections.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora I/O-Optimized charges a slightly higher flat rate for compute and storage while reducing I/O request fees to $0—saving up to 40% whenever I/O charges exceed ~25% of total Aurora spend.',
      optionBreakdown: {
        a: 'Correct. Switching to Aurora I/O-Optimized saves money and eliminates variable I/O fees whenever I/O exceeds ~25% of Aurora cost.',
        b: 'Incorrect. Adding read replicas increases compute charges without removing Aurora Standard per-million I/O request fees.',
        c: 'Incorrect. Moving an analytics-heavy 24/7 production cluster to a Single-AZ burstable instance degrades performance and availability.',
        d: 'Incorrect. RDS Proxy reduces connection overhead on DB memory/CPU but does not eliminate storage I/O request charges from analytics queries.',
      },
      examClues: [
        '24/7 Aurora cluster where I/O request charges are 45% of total Aurora bill',
        'Cut bill and make spend predictable without rewriting SQL',
      ],
      serviceTakeaway:
        'Aurora I/O-Optimized rule of thumb on SAA-C03: if I/O costs exceed 25% of your Aurora cluster spend, switch from Aurora Standard to Aurora I/O-Optimized.',
    },
    source: 'verified',
  },
  {
    id: 'd4-18',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Redshift Serverless'],
    scenario:
      'A small finance team runs end-of-week financial reconciliation SQL queries on 4 TB of warehouse data in Amazon Redshift—only running queries for about 4 hours every Friday while sitting completely idle the remaining 164 hours of the week. Which Redshift configuration minimizes cost with zero manual cluster pause/resume scripts?',
    options: [
      {
        id: 'a',
        text: 'Migrate the 4 TB data warehouse to Amazon Redshift Serverless with managed storage.',
      },
      {
        id: 'b',
        text: 'Provision a 4-node Amazon Redshift RA3.4xlarge cluster and purchase 1-year All Upfront Reserved Nodes.',
      },
      {
        id: 'c',
        text: 'Run a provisioned Amazon Redshift RA3.xlplus cluster with custom AWS Lambda scripts to pause and resume it.',
      },
      {
        id: 'd',
        text: 'Export the 4 TB tables to Amazon DynamoDB On-Demand and execute weekly aggregations via Scan operations.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Redshift Serverless automatically provisions and scales Redshift Processing Units (RPUs) when queries arrive and stops compute billing when idle—paying only per-second for active query execution plus managed storage.',
      optionBreakdown: {
        a: 'Correct. Redshift Serverless eliminates 164 hours/week of idle cluster billing automatically.',
        b: 'Incorrect. Reserved Nodes reduce hourly rates for 24/7 clusters but still cost far more than serverless for 4 hours/week.',
        c: 'Incorrect. Custom Lambda pause/resume scripts violate the zero-script requirement, whereas Redshift Serverless handles scaling automatically.',
        d: 'Incorrect. DynamoDB is a key-value NoSQL store, unsuitable and prohibitively expensive for 4 TB OLAP SQL warehouse aggregations.',
      },
      examClues: [
        '4 TB Redshift queries running only 4 hours every Friday',
        'Idle 164 hours/week with zero manual pause/resume scripts',
      ],
      serviceTakeaway:
        'Intermittent or unpredictable Redshift BI workloads = Amazon Redshift Serverless (pay per-second RPUs when querying); steady 24/7 warehouse = Provisioned RA3 + Reserved Nodes.',
    },
    source: 'verified',
  },
  {
    id: 'd4-19',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Fargate', 'AWS Fargate Spot'],
    scenario:
      'A media pipeline runs containerized video-transcoding tasks on Amazon ECS with AWS Fargate. Each task takes 3 minutes, saves checkpoints to S3, and can safely retry if interrupted on 2 minutes’ notice. How can the team slash Fargate compute charges by up to 70% without switching to self-managed EC2 worker instances?',
    options: [
      {
        id: 'a',
        text: 'Configure the Amazon ECS service capacity provider strategy to use FARGATE_SPOT.',
      },
      {
        id: 'b',
        text: 'Switch the ECS cluster capacity provider to an Amazon EC2 Auto Scaling group running Spot Instances.',
      },
      {
        id: 'c',
        text: 'Purchase 1-year EC2 Instance Savings Plans and apply them to the standard FARGATE capacity provider.',
      },
      {
        id: 'd',
        text: 'Enable ECS Service Auto Scaling with target tracking and keep 100% tasks on standard Fargate On-Demand.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Fargate Spot runs interruptible ECS tasks on spare serverless Fargate capacity at up to a 70% discount over standard On-Demand Fargate, issuing a 2-minute SIGTERM warning prior to reclamation—with zero EC2 hosts to manage.',
      optionBreakdown: {
        a: 'Correct. Fargate Spot cuts serverless container compute costs by up to 70% for fault-tolerant checkpointed tasks.',
        b: 'Incorrect. Switching to an EC2 Auto Scaling group requires managing EC2 worker instances, violating the serverless Fargate requirement.',
        c: 'Incorrect. EC2 Instance Savings Plans do not cover AWS Fargate (only Compute Savings Plans do), and Spot offers deeper discounts for interruptible tasks.',
        d: 'Incorrect. Scaling On-Demand Fargate capacity adjusts task count but misses up to 70% Spot compute discounts.',
      },
      examClues: [
        'Fault-tolerant 3-minute ECS Fargate tasks tolerating 2-minute interruption',
        'Cut Fargate cost by up to 70% without managing EC2 instances',
      ],
      serviceTakeaway:
        'Use AWS Fargate Spot (and capacity provider weighting like 20% FARGATE + 80% FARGATE_SPOT) for fault-tolerant serverless containers.',
    },
    source: 'verified',
  },
  {
    id: 'd4-20',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon CloudFront'],
    scenario:
      'A regional newspaper serves static articles and images through Amazon CloudFront strictly to readers located inside the United States, Canada, and Western Europe. Monthly billing shows unexpectedly high CloudFront edge egress rates because occasional bots from South America and Asia-Pacific trigger edge hits in higher-cost edge regions. How can the team lower CloudFront distribution costs immediately?',
    options: [
      {
        id: 'a',
        text: 'Set the CloudFront distribution price class to Price Class 100 (North America and Europe).',
      },
      {
        id: 'b',
        text: 'Keep Price Class All and enable Amazon CloudFront Real-Time Logs delivered to Kinesis Data Streams.',
      },
      {
        id: 'c',
        text: 'Remove CloudFront and serve all static articles and images directly from an Application Load Balancer.',
      },
      {
        id: 'd',
        text: 'Change the CloudFront distribution price class to Price Class 200 to include Asia-Pacific edge locations.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon CloudFront Price Class 100 restricts edge delivery to the lowest-cost North America and Europe edge locations (routing distant requests there instead of expensive South America/Australia/Asia edges), cutting CloudFront delivery bills for regional US/EU audiences.',
      optionBreakdown: {
        a: 'Correct. Price Class 100 uses only North America and Europe edges, matching the regional audience at lowest CloudFront cost.',
        b: 'Incorrect. Keeping Price Class All retains high-cost global edge billing, and Real-Time Logs add extra per-million log charges.',
        c: 'Incorrect. Removing CloudFront eliminates edge caching and incurs higher EC2/ALB internet egress charges.',
        d: 'Incorrect. Price Class 200 still includes higher-cost Asia-Pacific and Middle East edges that the regional US/Europe audience does not need.',
      },
      examClues: [
        'Readers strictly in US, Canada, and Western Europe',
        'Lower CloudFront distribution edge costs immediately',
      ],
      serviceTakeaway:
        'CloudFront Price Classes: Price Class 100 (NA + Europe, cheapest), Price Class 200 (adds Asia/Middle East/Africa), Price Class All (global including South America/Australia).',
    },
    source: 'verified',
  },
  {
    id: 'd4-21',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon EC2', 'Amazon VPC'],
    scenario:
      'A high-volume stateful analytics cluster exchanges 150 TB of intermediate shuffle data daily between 40 EC2 compute nodes spread across three Availability Zones inside us-east-1. Reviewing Cost Explorer reveals thousands of dollars in intra-Region cross-AZ EC2 data-transfer charges ($0.01/GB each way). The cluster is fault-tolerant via S3 checkpoints and tolerates single-AZ execution during batch runs. How can they eliminate cross-AZ data-transfer charges?',
    options: [
      {
        id: 'a',
        text: 'Launch all 40 transient batch nodes in one Availability Zone using an EC2 Cluster Placement Group.',
      },
      {
        id: 'b',
        text: 'Route inter-node shuffle traffic through VPC Interface Endpoints across the three Availability Zones.',
      },
      {
        id: 'c',
        text: 'Assign Elastic IP addresses to each compute node and configure shuffle traffic over public DNS endpoints.',
      },
      {
        id: 'd',
        text: 'Keep nodes across three AZs and route shuffle traffic through a centralized Transit Gateway attachment.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Private-IP EC2-to-EC2 data transfer within the same Availability Zone is free ($0/GB), whereas cross-AZ traffic inside the same Region costs $0.01/GB out + $0.01/GB in. Running transient S3-checkpointed batch clusters in one AZ eliminates 150 TB/day of cross-AZ transfer bills.',
      optionBreakdown: {
        a: 'Correct. Same-AZ private-IP EC2 traffic is free ($0/GB), eliminating cross-AZ shuffle fees.',
        b: 'Incorrect. Interface Endpoints incur per-GB processing charges and do not eliminate cross-AZ data transfer fees.',
        c: 'Incorrect. Communicating over public IPs/DNS charges regional/public data transfer fees even within the same AZ.',
        d: 'Incorrect. Transit Gateway adds per-GB data processing fees on top of cross-AZ transfer costs.',
      },
      examClues: [
        '150 TB/day shuffle traffic between 40 EC2 nodes across three AZs',
        'Tolerates single-AZ batch runs via S3 checkpoints',
        'Eliminate intra-Region cross-AZ transfer charges',
      ],
      serviceTakeaway:
        'AWS VPC transfer cost rule: same-AZ private IP = free; cross-AZ = $0.01/GB each side; always use private IPs (never public IPs) between EC2 instances in the same VPC.',
    },
    source: 'verified',
  },
  {
    id: 'd4-22',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Cost Anomaly Detection'],
    scenario:
      'A developer accidentally launched an infinite Lambda loop writing to S3 on Friday night, generating $14,000 in unexpected charges before Monday morning. Management wants automated machine-learning monitoring that learns each account’s and service’s normal daily spend baseline and alerts Slack/email within hours whenever an abnormal spike occurs—without writing hundreds of static dollar thresholds. Which service provides this for free?',
    options: [
      {
        id: 'a',
        text: 'Configure AWS Cost Anomaly Detection monitors with Amazon SNS subscriptions routed to email and AWS Chatbot.',
      },
      {
        id: 'b',
        text: 'Create static monthly AWS Budgets fixed-dollar alarms manually for every service across every account.',
      },
      {
        id: 'c',
        text: 'Configure Amazon Macie discovery jobs with EventBridge alerts to monitor S3 billing spikes.',
      },
      {
        id: 'd',
        text: 'Configure AWS Cost and Usage Report delivery to Amazon S3 and inspect monthly PDF invoices.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Cost Anomaly Detection is a free ML-powered service that continuously evaluates daily spend patterns per AWS service, linked account, or cost category and sends immediate alerts (including root-cause service/account attribution) when abnormal spikes occur.',
      optionBreakdown: {
        a: 'Correct. Cost Anomaly Detection uses ML baselines at zero extra cost to catch unexpected spend spikes early with root-cause attribution.',
        b: 'Incorrect. Static AWS Budgets require maintaining manual dollar thresholds and do not learn per-service daily ML spend baselines.',
        c: 'Incorrect. Macie inspects S3 objects for sensitive data and does not monitor AWS billing spend baselines or Lambda runaways.',
        d: 'Incorrect. Delivering CUR files and checking monthly invoices provides no automated ML anomaly alerting within hours of a spike.',
      },
      examClues: [
        'Unexpected Friday-night runaway spend spike',
        'ML baseline monitoring without manual static thresholds per service',
      ],
      serviceTakeaway:
        'AWS Budgets = static/forecasted threshold alerts; AWS Cost Anomaly Detection = free ML-driven unexpected spike alerts with root-cause attribution.',
    },
    source: 'verified',
  },
  {
    id: 'd4-23',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Billing Conductor'],
    scenario:
      'A managed service provider (MSP) hosts 30 client AWS accounts inside one AWS Organization. Because consolidated billing receives enterprise volume discounts and shared Savings Plans, the raw CUR reflects wholesale AWS pricing rather than the custom markup/rate cards agreed upon in each client’s contract. How can the MSP generate custom pro forma billing views per client group without building custom spreadsheets?',
    options: [
      {
        id: 'a',
        text: 'Configure AWS Billing Conductor billing groups with custom pricing rules for pro forma client billing.',
      },
      {
        id: 'b',
        text: 'Remove all 30 client accounts from AWS Organizations so each account generates an isolated retail AWS bill.',
      },
      {
        id: 'c',
        text: 'Activate user-defined Cost Allocation Tags across all 30 accounts and apply custom markups in AWS Cost Explorer.',
      },
      {
        id: 'd',
        text: 'Enable AWS Compute Optimizer across the Organization to generate client-specific pro forma rate cards.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Billing Conductor lets organizations and MSPs group member accounts into billing groups and apply custom pricing rules (markups, discounts, custom rates, and credit distribution) to produce accurate pro forma customer/department chargeback views while preserving consolidated billing discounts.',
      optionBreakdown: {
        a: 'Correct. AWS Billing Conductor generates custom pro forma rate cards and chargeback views per billing group.',
        b: 'Incorrect. Leaving AWS Organizations forfeits enterprise volume-tier discounts and centralized governance, and still lacks custom MSP markups.',
        c: 'Incorrect. Cost Allocation Tags and Cost Explorer display actual AWS costs and cannot apply custom MSP markups or pro forma rate cards.',
        d: 'Incorrect. Compute Optimizer provides resource rightsizing recommendations, not custom MSP billing markups or pro forma CURs.',
      },
      examClues: [
        'MSP hosting 30 client accounts in one AWS Organization',
        'Custom pro forma markup/rate cards per client billing group',
      ],
      serviceTakeaway:
        'Whenever an SAA-C03 question asks for internal chargeback/showback or MSP custom pro forma pricing views across Organization accounts, choose AWS Billing Conductor.',
    },
    source: 'verified',
  },
  {
    id: 'd4-24',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Organizations', 'Consolidated Billing'],
    scenario:
      'A conglomerate owns four separate business units, each with its own AWS account. Currently each account pays separately, missing S3/data-transfer volume tier discounts, and Reserved Instances/Savings Plans purchased in Account A sit idle overnight while Account B runs On-Demand workloads on identical instance types. What zero-code billing change captures volume discounts and shares unused commitments across all four accounts?',
    options: [
      {
        id: 'a',
        text: 'Join all four accounts into one AWS Organization with Consolidated Billing and discount sharing enabled.',
      },
      {
        id: 'b',
        text: 'Migrate all workloads from the four business unit accounts into a single shared production AWS account.',
      },
      {
        id: 'c',
        text: 'Use AWS Resource Access Manager (RAM) to share Reserved Instances across unlinked accounts.',
      },
      {
        id: 'd',
        text: 'Configure AWS Budgets and AWS Cost Explorer linked dashboards across the four independent accounts.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Organizations Consolidated Billing aggregates usage across all member accounts to unlock lower volume pricing tiers (S3 storage, data transfer) and automatically shares eligible Reserved Instances and Savings Plans discounts across accounts at zero extra cost.',
      optionBreakdown: {
        a: 'Correct. Consolidated Billing pools usage tiers and shares RI/Savings Plan discounts across member accounts automatically.',
        b: 'Incorrect. Merging four business units into one account destroys security isolation and blast-radius boundaries.',
        c: 'Incorrect. AWS RAM shares network and infrastructure resources like subnets and Transit Gateways, not Reserved Instances or billing tiers.',
        d: 'Incorrect. Budgets and Cost Explorer monitor spend but do not pool volume discounts or share RI/Savings Plan discounts across unlinked accounts.',
      },
      examClues: [
        'Four separate AWS accounts missing volume tier discounts',
        'Share unused RIs/Savings Plans across accounts with zero code changes',
      ],
      serviceTakeaway:
        'AWS Organizations Consolidated Billing pools S3/egress volume tiers and shares RI/Savings Plan discounts across member accounts without sacrificing account isolation.',
    },
    source: 'verified',
  },
  {
    id: 'd4-25',
    domain: 4,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon RDS', 'Amazon EventBridge Scheduler'],
    scenario:
      'A company runs 15 Amazon RDS for PostgreSQL instances for development and QA. Developers work 09:00 to 19:00 Monday through Friday, leaving the databases completely idle nights and weekends—yet paying full hourly RDS compute fees 24/7. Which TWO actions cut RDS compute spend dramatically with minimal effort?',
    options: [
      {
        id: 'a',
        text: 'Schedule Amazon EventBridge Scheduler to stop the RDS instances at 19:00 and start them at 08:45 weekdays.',
      },
      {
        id: 'b',
        text: 'Migrate intermittent dev and QA PostgreSQL databases to Amazon Aurora Serverless v2 with 0 ACU minimum.',
      },
      {
        id: 'c',
        text: 'Purchase 3-year All Upfront Reserved Instances for all 15 RDS PostgreSQL instances running 50 hours per week.',
      },
      {
        id: 'd',
        text: 'Convert the 15 development and QA PostgreSQL instances into Multi-AZ DB Clusters with two readable standbys.',
      },
      {
        id: 'e',
        text: 'Replace Amazon RDS with Amazon DynamoDB Global Tables and reload relational schemas every Monday morning.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Stopping idle non-production RDS instances nights and weekends via EventBridge Scheduler eliminates ~70% of hourly DB instance compute charges (note: stopped RDS instances auto-start after 7 days, so scheduled weekday start/stop handles that cleanly). Alternatively, Aurora Serverless v2 with 0 ACU minimum pauses automatically whenever idle.',
      optionBreakdown: {
        a: 'Correct. Automated EventBridge Scheduler stop/start eliminates ~70% of idle night/weekend RDS compute hours.',
        b: 'Correct. Aurora Serverless v2 scale-to-zero handles irregular idle times automatically with zero cron schedules.',
        c: 'Incorrect. Paying 24/7 Reserved Instance rates for databases used only ~30% of the week costs more than stopping them overnight and weekends.',
        d: 'Incorrect. Multi-AZ DB Clusters deploy three continuous DB instances per cluster, tripling compute spend on idle QA environments.',
        e: 'Incorrect. DynamoDB is NoSQL rather than PostgreSQL, and dropping/reloading schemas loses QA data and adds operational overhead.',
      },
      examClues: [
        '15 dev/QA RDS instances idle nights and weekends',
        'Cut hourly RDS compute fees cleanly',
        'Choose TWO',
      ],
      serviceTakeaway:
        'For predictable office-hours dev/test EC2/RDS instances, automate stop/start with EventBridge Scheduler (remember: stopped RDS instances auto-restart after 7 days); for unpredictable idle gaps, use Aurora Serverless v2 (0 ACU).',
    },
    source: 'verified',
  },
  {
    id: 'd4-26',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Trusted Advisor'],
    scenario:
      'A newly hired cloud architect joins a company on the AWS Business Support plan and wants an immediate, zero-setup audit across the account to flag idle load balancers, unassociated Elastic IP addresses, underutilized EC2 instances, and idle RDS DB instances. Which built-in AWS tool surfaces all of these cost optimization checks directly?',
    options: [
      {
        id: 'a',
        text: 'Inspect the Cost Optimization pillar checks in AWS Trusted Advisor for the Business Support account.',
      },
      {
        id: 'b',
        text: 'Enable Amazon GuardDuty threat detection findings across all AWS Regions in the account.',
      },
      {
        id: 'c',
        text: 'Run AWS Compute Optimizer across the account to flag idle Elastic Load Balancers and unassociated Elastic IPs.',
      },
      {
        id: 'd',
        text: 'Query AWS CloudTrail event history for DescribeLoadBalancers and DescribeAddresses API calls.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Trusted Advisor (full Cost Optimization checks unlocked on Business/Enterprise Support plans) specifically flags idle load balancers, unassociated Elastic IPs (which incur hourly charges!), low-utilization EC2/EBS/RDS resources, and underutilized Redshift clusters.',
      optionBreakdown: {
        a: 'Correct. Trusted Advisor Cost Optimization directly flags idle ELBs, unassociated EIPs, and low-utilization EC2/RDS.',
        b: 'Incorrect. GuardDuty detects security threats, not idle load balancers or unassociated EIPs.',
        c: 'Incorrect. Compute Optimizer evaluates EC2, EBS, ECS, Lambda, and RDS sizing, but does not flag idle ELBs or unassociated Elastic IPs.',
        d: 'Incorrect. CloudTrail logs API call history rather than summarizing idle resource cost checks.',
      },
      examClues: [
        'Business Support plan',
        'Flag idle load balancers, unassociated EIPs, underutilized EC2, and idle RDS',
      ],
      serviceTakeaway:
        'Trusted Advisor (Business/Enterprise Support unlocks full checks) is the exam’s classic built-in checklist for idle ELBs, unassociated EIPs, and underutilized resources across Cost, Performance, Security, Fault Tolerance, and Service Quotas.',
    },
    source: 'verified',
  },
  {
    id: 'd4-27',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon CloudWatch Logs', 'CloudWatch Logs Infrequent Access'],
    scenario:
      'A financial services platform ingests 5 TB per day of verbose compliance and VPC Flow Logs into Amazon CloudWatch Logs for 1-year retention. Engineers rarely run live metric filters or Live Tail on these compliance logs, only querying them ad hoc during rare audits. How can they cut CloudWatch Logs ingestion costs by 50% immediately?',
    options: [
      {
        id: 'a',
        text: 'Configure the compliance and VPC Flow Log groups using the CloudWatch Logs Infrequent Access class.',
      },
      {
        id: 'b',
        text: 'Keep the Standard log class and configure a 1-day CloudWatch Logs retention policy on all audit log groups.',
      },
      {
        id: 'c',
        text: 'Keep the Standard log class and attach Amazon Kinesis Data Firehose subscription filters to archive logs.',
      },
      {
        id: 'd',
        text: 'Write all 5 TB of daily compliance logs directly onto EBS io2 Block Express volumes attached to EC2 instances.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon CloudWatch Logs Infrequent Access (IA) reduces log ingestion pricing by 50% compared to Standard log groups while retaining managed encryption, retention policies, and ad-hoc Logs Insights SQL/querying—omitting real-time metric filters, Live Tail, and subscriptions.',
      optionBreakdown: {
        a: 'Correct. CloudWatch Logs Infrequent Access cuts log ingestion costs by 50% for audit/compliance logs queried only ad hoc.',
        b: 'Incorrect. 1-day retention violates the 1-year compliance requirement.',
        c: 'Incorrect. Using the Standard log class with subscription filters still pays full Standard ingestion pricing and adds Firehose delivery costs.',
        d: 'Incorrect. Storing logs on io2 Block Express costs far more and lacks centralized retention/querying.',
      },
      examClues: [
        '5 TB/day verbose compliance logs retained 1 year',
        'Rarely need live metric filters or Live Tail; queried ad hoc',
        'Cut CloudWatch Logs ingestion cost by 50%',
      ],
      serviceTakeaway:
        'Use CloudWatch Logs Infrequent Access (50% cheaper ingestion) for compliance/audit log groups that still need ad-hoc Logs Insights queries without real-time metric filters or Live Tail.',
    },
    source: 'verified',
  },
  {
    id: 'd4-28',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Lambda', 'AWS Graviton'],
    scenario:
      'A company runs Node.js and Python serverless APIs on AWS Lambda totaling 500 million invocations per month on x86_64 architecture. Profiling shows no x86-only native binary dependencies. Which single configuration change reduces Lambda compute duration costs by roughly 20% while improving execution speed?',
    options: [
      {
        id: 'a',
        text: 'Change the Lambda function instruction set architecture from x86_64 to arm64 (AWS Graviton2).',
      },
      {
        id: 'b',
        text: 'Configure Lambda Provisioned Concurrency across 500 execution environments running continuously 24/7.',
      },
      {
        id: 'c',
        text: 'Attach the Lambda functions to private VPC subnets with two NAT Gateways for outbound API calls.',
      },
      {
        id: 'd',
        text: 'Mount an Amazon EFS file system to the Lambda functions to load Node.js and Python dependencies.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda functions running on `arm64` (AWS Graviton2 processors) charge 20% less per GB-second than `x86_64` while delivering up to 19–34% better price-performance for interpreted/managed runtimes like Node.js, Python, and Java.',
      optionBreakdown: {
        a: 'Correct. Switching Lambda to arm64 Graviton2 immediately delivers ~20% lower duration pricing and better performance.',
        b: 'Incorrect. Keeping 500 idle Provisioned Concurrency containers 24/7 drastically increases cost.',
        c: 'Incorrect. Unnecessary NAT Gateways add hourly and per-GB network charges.',
        d: 'Incorrect. Moving package code to EFS adds EFS storage/throughput charges and cold latency without cutting Lambda duration prices.',
      },
      examClues: [
        'Node.js and Python Lambdas with no x86-only native binaries',
        'Single change reducing Lambda duration cost by ~20%',
      ],
      serviceTakeaway:
        'Moving portable Lambda, Fargate, EC2, RDS, and ElastiCache workloads to arm64 AWS Graviton is one of the highest-yield, lowest-effort cost optimizations on SAA-C03.',
    },
    source: 'verified',
  },
  {
    id: 'd4-29',
    domain: 4,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon S3 Tables', 'Amazon S3 Vectors'],
    scenario:
      'An AI and analytics startup is re-architecting two expensive data stores on AWS: (1) a self-managed Iceberg data lake accumulating terabytes of invisible unreferenced orphan Parquet files from failed Spark jobs, and (2) an always-on 12-node memory-optimized vector cluster serving low-QPS semantic document lookups. Which TWO modern S3 capabilities eliminate both sources of waste?',
    options: [
      {
        id: 'a',
        text: 'Migrate the Iceberg tables to Amazon S3 Tables with automated table maintenance enabled.',
      },
      {
        id: 'b',
        text: 'Migrate the low-QPS vector embeddings from the memory cluster to Amazon S3 Vectors.',
      },
      {
        id: 'c',
        text: 'Move the unreferenced orphan Parquet files onto Amazon EBS io2 Block Express volumes attached to Spark nodes.',
      },
      {
        id: 'd',
        text: 'Scale the OpenSearch vector cluster to larger memory nodes and disable S3 Lifecycle expiration rules.',
      },
      {
        id: 'e',
        text: 'Transition the live semantic vector index objects directly into Amazon S3 Glacier Deep Archive.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon S3 Tables automatically compacts files, expires old snapshots, and sweeps unreferenced orphan files left by failed Iceberg writers—stopping silent storage bloat. Amazon S3 Vectors replaces idle 24/7 RAM vector nodes with pay-per-use native S3 vector buckets.',
      optionBreakdown: {
        a: 'Correct. S3 Tables automated maintenance cleans up orphaned unreferenced Iceberg files and expired snapshots.',
        b: 'Correct. S3 Vectors eliminates always-on RAM vector cluster costs for low-to-moderate QPS embeddings.',
        c: 'Incorrect. EBS io2 Block Express is expensive block storage, not an Iceberg lake.',
        d: 'Incorrect. Doubling memory nodes increases monthly waste.',
        e: 'Incorrect. Glacier Deep Archive takes 12–48 hours to restore and cannot serve live vector similarity queries.',
      },
      examClues: [
        'Iceberg lake accumulating unreferenced orphan Parquet files',
        'Always-on memory-heavy vector cluster with low QPS',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Modern S3 cost savers: S3 Tables stops Iceberg orphan-file bloat and slow small-file scans; S3 Vectors cuts vector-search cost by up to 90% vs always-on RAM clusters.',
    },
    source: 'verified',
  },
  {
    id: 'd4-30',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon DynamoDB'],
    scenario:
      'A web session table in Amazon DynamoDB adds 5 million temporary session items daily that become completely useless after 24 hours. Currently a nightly Lambda scans the table and issues 5 million BatchWriteItem deletes, consuming massive WCUs and inflating monthly bills. How should the team expire old session items at zero WCU cost?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon DynamoDB Time to Live (TTL) on a numeric epoch-timestamp expiration attribute.',
      },
      {
        id: 'b',
        text: 'Switch the DynamoDB table to Provisioned capacity mode with Auto Scaling to handle nightly BatchWriteItem deletes.',
      },
      {
        id: 'c',
        text: 'Enable Amazon DynamoDB Global Tables across three AWS Regions to distribute the nightly delete throughput.',
      },
      {
        id: 'd',
        text: 'Migrate the session table to an Amazon RDS Multi-AZ PostgreSQL instance and run nightly SQL DELETE jobs.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon DynamoDB Time to Live (TTL) automatically deletes expired items in the background (typically within 48 hours of expiration) using zero Write Capacity Units (WCUs) and zero Lambda code—and note that expired items can be filtered out in application queries immediately.',
      optionBreakdown: {
        a: 'Correct. DynamoDB TTL purges expired items automatically at zero WCU cost with zero maintenance scripts.',
        b: 'Incorrect. Provisioned Auto Scaling still consumes and bills WCUs for every BatchWriteItem delete issued by the nightly Lambda.',
        c: 'Incorrect. Global Tables replicate writes across Regions, increasing WCU and storage spend.',
        d: 'Incorrect. Migrating to RDS Multi-AZ adds continuous instance charges for simple ephemeral key-value sessions.',
      },
      examClues: [
        '5 million temporary session items per day useless after 24 hours',
        'Expire old items at zero WCU cost without nightly delete scripts',
      ],
      serviceTakeaway:
        'DynamoDB TTL is completely free (consumes zero WCUs!) and removes the need for cleanup cron Lambdas on expiring sessions, logs, or temporary tokens.',
    },
    source: 'verified',
  },
];

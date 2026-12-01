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
        text: 'Transition objects after 30 days via S3 Lifecycle to Amazon S3 Glacier Instant Retrieval.',
      },
      {
        id: 'b',
        text: 'Transition objects after 30 days to Amazon S3 Glacier Flexible Retrieval.',
      },
      {
        id: 'c',
        text: 'Transition objects after 30 days to Amazon S3 Glacier Deep Archive.',
      },
      {
        id: 'd',
        text: 'Keep all 400 TB in Amazon S3 Standard permanently.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Glacier Instant Retrieval delivers the lowest storage cost (~68% cheaper than S3 Standard-IA) for long-lived archive data accessed roughly once a quarter or year while still returning objects instantaneously in milliseconds without an async restore job.',
      optionBreakdown: {
        a: 'Correct. Glacier Instant Retrieval combines archive-level pricing with millisecond synchronous access.',
        b: 'Incorrect. Glacier Flexible Retrieval takes 1–5 minutes (Expedited) up to 12 hours to restore, failing millisecond access.',
        c: 'Incorrect. Glacier Deep Archive takes 12–48 hours to restore.',
        d: 'Incorrect. S3 Standard costs several times more per GB-month for 400 TB of cold scans.',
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
        text: 'Store the easily recreatable thumbnails in Amazon S3 One Zone-Infrequent Access (One Zone-IA).',
      },
      {
        id: 'b',
        text: 'Enable S3 Cross-Region Replication on the thumbnails into three additional Regions.',
      },
      {
        id: 'c',
        text: 'Store thumbnails in Amazon S3 Express One Zone.',
      },
      {
        id: 'd',
        text: 'Move thumbnails into S3 Glacier Deep Archive while still requiring millisecond reads.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 One Zone-IA costs 20% less than Standard-IA because data resides in a single Availability Zone—making it the canonical cost-optimized answer whenever objects are infrequently accessed AND easily recreatable from primary sources.',
      optionBreakdown: {
        a: 'Correct. One Zone-IA cuts infrequent storage cost by 20% for easily recreatable secondary derivatives with millisecond access.',
        b: 'Incorrect. Replicating recreatable thumbnails across 3 Regions quadruples storage and replication bills unnecessarily.',
        c: 'Incorrect. S3 Express One Zone is a high-performance premium tier costing far more than One Zone-IA.',
        d: 'Incorrect. Glacier Deep Archive requires 12–48 hour restores and fails millisecond retrieval.',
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
        text: 'Enable EFS Lifecycle Management to automatically transition files not accessed for 30 days to EFS Infrequent Access (IA) and older cold files after 90 days to EFS Archive.',
      },
      {
        id: 'b',
        text: 'Keep all 80 TB in EFS Standard storage permanently.',
      },
      {
        id: 'c',
        text: 'Delete files after 30 days and violate the 3-year retention mandate.',
      },
      {
        id: 'd',
        text: 'Copy files manually onto unbacked EC2 Instance Store volumes.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EFS Lifecycle Management transparently tiers inactive files from EFS Standard to EFS Infrequent Access (up to 92% cheaper) and EFS Archive (even lower cost for cold POSIX data) while keeping every file visible under the exact same POSIX directory path.',
      optionBreakdown: {
        a: 'Correct. EFS Lifecycle Management tiers cold files to EFS IA / EFS Archive transparently with zero code or mount changes.',
        b: 'Incorrect. Keeping 80 TB in EFS Standard wastes significant storage spend when 85% is cold.',
        c: 'Incorrect. Deleting files breaks the 3-year POSIX retention requirement.',
        d: 'Incorrect. Instance Store is ephemeral and not a shared 3-year POSIX file system.',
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
        text: 'Migrate gp2 volumes online to gp3 using Elastic Volumes (~20% lower base GB cost plus 3,000 free baseline IOPS).',
      },
      {
        id: 'b',
        text: 'Identify unattached ("available") EBS volumes and expired snapshots via Trusted Advisor / Compute Optimizer, snapshot needed data once, and delete unattached volumes and stale snapshots.',
      },
      {
        id: 'c',
        text: 'Convert all gp2 volumes to io2 Block Express with 64,000 provisioned IOPS.',
      },
      {
        id: 'd',
        text: 'Disable EBS encryption to halve per-GB volume pricing.',
      },
      {
        id: 'e',
        text: 'Increase gp2 sizes from 500 GB to 2 TB to boost burst credits.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Migrating `gp2` to `gp3` immediately drops per-GB pricing by ~20% while granting 3,000 IOPS and 125 MB/s free baseline with zero downtime. Unattached ("available") EBS volumes continue billing full GB-month rates forever after EC2 termination until deleted.',
      optionBreakdown: {
        a: 'Correct. Converting gp2 -> gp3 online cuts base storage cost ~20% and includes 3,000 free IOPS.',
        b: 'Correct. Purging orphaned unattached EBS volumes and obsolete snapshots eliminates pure idle waste.',
        c: 'Incorrect. io2 Block Express charges significantly more per GB plus high per-IOPS fees.',
        d: 'Incorrect. EBS encryption is free; disabling it saves $0 and breaks security.',
        e: 'Incorrect. Increasing volume sizes quadruples EBS billing.',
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
        text: 'Switch the Aurora cluster storage configuration from Aurora Standard to Aurora I/O-Optimized (zero I/O request charges).',
      },
      {
        id: 'b',
        text: 'Migrate Aurora to an RDS Single-AZ db.t3.micro instance.',
      },
      {
        id: 'c',
        text: 'Disable Aurora automatic storage scaling.',
      },
      {
        id: 'd',
        text: 'Add three more Aurora Read Replicas to eliminate storage I/O billing.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora I/O-Optimized charges a slightly higher flat rate for compute and storage while reducing I/O request fees to $0—saving up to 40% whenever I/O charges exceed ~25% of total Aurora spend.',
      optionBreakdown: {
        a: 'Correct. Switching to Aurora I/O-Optimized saves money and eliminates variable I/O fees whenever I/O exceeds ~25% of Aurora cost.',
        b: 'Incorrect. Shrinking to a Single-AZ db.t3.micro destroys performance and high availability for a heavy production cluster.',
        c: 'Incorrect. Aurora storage auto-scales on demand and cannot be turned off to stop query I/O fees.',
        d: 'Incorrect. Adding read replicas adds compute charges without removing Aurora Standard I/O request charges.',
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
        text: 'Use Amazon Redshift Serverless, paying per-second RPU capacity only when queries execute and zero compute when idle.',
      },
      {
        id: 'b',
        text: 'Provision a 4-node Redshift RA3.4xlarge cluster running On-Demand 24/7.',
      },
      {
        id: 'c',
        text: 'Purchase 3-year All Upfront Reserved Nodes for a 4-hour/week workload.',
      },
      {
        id: 'd',
        text: 'Run the 4 TB OLAP SQL aggregations inside Amazon DynamoDB On-Demand.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Redshift Serverless automatically provisions and scales Redshift Processing Units (RPUs) when queries arrive and stops compute billing when idle—paying only per-second for active query execution plus managed storage.',
      optionBreakdown: {
        a: 'Correct. Redshift Serverless eliminates 164 hours/week of idle cluster billing automatically.',
        b: 'Incorrect. 24/7 On-Demand RA3 nodes charge for 164 idle hours every week.',
        c: 'Incorrect. 3-year reservations make sense for steady 24/7 utilization, not 4 hours/week.',
        d: 'Incorrect. DynamoDB is a key-value NoSQL store, unsuitable and costly for 4 TB OLAP SQL warehouse joins.',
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
        text: 'Configure the ECS service capacity provider strategy to run tasks on AWS Fargate Spot.',
      },
      {
        id: 'b',
        text: 'Switch ECS tasks to EC2 Dedicated Hosts.',
      },
      {
        id: 'c',
        text: 'Double Fargate vCPU and memory allocations per task.',
      },
      {
        id: 'd',
        text: 'Keep 100% On-Demand Fargate capacity running continuously at idle.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Fargate Spot runs interruptible ECS tasks on spare serverless Fargate capacity at up to a 70% discount over standard On-Demand Fargate, issuing a 2-minute SIGTERM warning prior to reclamation—with zero EC2 hosts to manage.',
      optionBreakdown: {
        a: 'Correct. Fargate Spot cuts serverless container compute costs by up to 70% for fault-tolerant checkpointed tasks.',
        b: 'Incorrect. Dedicated Hosts are expensive EC2 servers and violate the no-EC2-management preference.',
        c: 'Incorrect. Over-allocating vCPU/RAM increases Fargate billing.',
        d: 'Incorrect. Idle On-Demand Fargate capacity wastes compute spend.',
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
        text: 'Change the CloudFront distribution Price Class from Price Class All to Price Class 100 (North America and Europe edge locations only).',
      },
      {
        id: 'b',
        text: 'Disable CloudFront and serve all assets directly from EC2 over an Internet Gateway.',
      },
      {
        id: 'c',
        text: 'Enable S3 Transfer Acceleration for all static image GET requests.',
      },
      {
        id: 'd',
        text: 'Enable CloudFront Real-Time Logs to S3 on every edge request.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon CloudFront Price Class 100 restricts edge delivery to the lowest-cost North America and Europe edge locations (routing distant requests there instead of expensive South America/Australia/Asia edges), cutting CloudFront delivery bills for regional US/EU audiences.',
      optionBreakdown: {
        a: 'Correct. Price Class 100 uses only North America and Europe edges, matching the regional audience at lowest CloudFront cost.',
        b: 'Incorrect. Serving directly from EC2 incurs higher EC2 internet egress charges and removes edge caching.',
        c: 'Incorrect. Transfer Acceleration adds per-GB fees on top of S3 transfers.',
        d: 'Incorrect. Real-Time Logs add extra per-million-log-line charges.',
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
        text: 'Place all 40 transient batch compute nodes inside a single Availability Zone (using a Cluster Placement Group) while keeping final checkpoints durable in Amazon S3.',
      },
      {
        id: 'b',
        text: 'Route all inter-node shuffle traffic through a NAT Gateway inside each AZ.',
      },
      {
        id: 'c',
        text: 'Assign public Elastic IPs to every node and communicate over public DNS names.',
      },
      {
        id: 'd',
        text: 'Replicate the shuffle nodes across three different AWS Regions.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Private-IP EC2-to-EC2 data transfer within the same Availability Zone is free ($0/GB), whereas cross-AZ traffic inside the same Region costs $0.01/GB out + $0.01/GB in. Running transient S3-checkpointed batch clusters in one AZ eliminates 150 TB/day of cross-AZ transfer bills.',
      optionBreakdown: {
        a: 'Correct. Same-AZ private-IP EC2 traffic is free ($0/GB), eliminating cross-AZ shuffle fees.',
        b: 'Incorrect. Routing through NAT Gateways adds $0.045/GB processing fees on top of cross-AZ charges.',
        c: 'Incorrect. Public IP communication charges regional/public data transfer fees even within the same AZ!',
        d: 'Incorrect. Inter-Region transfer costs even more ($0.02+/GB) and increases shuffle latency.',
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
        text: 'Enable AWS Cost Anomaly Detection with an SNS alert subscription linked to email or AWS Chatbot (Slack).',
      },
      {
        id: 'b',
        text: 'Wait for the end-of-month PDF invoice in AWS Billing Console.',
      },
      {
        id: 'c',
        text: 'Configure Amazon Macie to detect unexpected AWS billing anomalies.',
      },
      {
        id: 'd',
        text: 'Set a single annual AWS Budget across the whole organization.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Cost Anomaly Detection is a free ML-powered service that continuously evaluates daily spend patterns per AWS service, linked account, or cost category and sends immediate alerts (including root-cause service/account attribution) when abnormal spikes occur.',
      optionBreakdown: {
        a: 'Correct. Cost Anomaly Detection uses ML baselines at zero extra cost to catch unexpected spend spikes early with root-cause attribution.',
        b: 'Incorrect. Monthly invoices arrive weeks after runaway spend occurs.',
        c: 'Incorrect. Macie inspects S3 objects for PII, not AWS billing spend spikes.',
        d: 'Incorrect. A single annual budget alert triggers way too late to catch a Friday-night $14k runaway loop.',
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
        text: 'Use AWS Billing Conductor to create billing groups with custom pricing rules, credits, and pro forma Cost and Usage Reports.',
      },
      {
        id: 'b',
        text: 'Split all 30 client accounts out of AWS Organizations so volume discounts are lost.',
      },
      {
        id: 'c',
        text: 'Use AWS Compute Optimizer to apply custom client contract markups.',
      },
      {
        id: 'd',
        text: 'Enable S3 Requester Pays on the management account CUR bucket.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Billing Conductor lets organizations and MSPs group member accounts into billing groups and apply custom pricing rules (markups, discounts, custom rates, and credit distribution) to produce accurate pro forma customer/department chargeback views while preserving consolidated billing discounts.',
      optionBreakdown: {
        a: 'Correct. AWS Billing Conductor generates custom pro forma rate cards and chargeback views per billing group.',
        b: 'Incorrect. Leaving AWS Organizations destroys enterprise volume-tier discounts and centralized governance.',
        c: 'Incorrect. Compute Optimizer handles resource rightsizing, not custom MSP billing markups.',
        d: 'Incorrect. S3 Requester Pays charges S3 API callers for bucket requests; it does not compute pro forma cloud billing rates.',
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
        text: 'Combine all four accounts into a single AWS Organization with Consolidated Billing enabled (and RIs/Savings Plans sharing turned on).',
      },
      {
        id: 'b',
        text: 'Migrate all four business units’ workloads manually into one single shared AWS account.',
      },
      {
        id: 'c',
        text: 'Use AWS Direct Connect to share EC2 Reserved Instances across unlinked accounts.',
      },
      {
        id: 'd',
        text: 'Enable AWS Budgets across four independent unlinked accounts.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Organizations Consolidated Billing aggregates usage across all member accounts to unlock lower volume pricing tiers (S3 storage, data transfer) and automatically shares eligible Reserved Instances and Savings Plans discounts across accounts at zero extra cost.',
      optionBreakdown: {
        a: 'Correct. Consolidated Billing pools usage tiers and shares RI/Savings Plan discounts across member accounts automatically.',
        b: 'Incorrect. Merging four business units into one account destroys security isolation and blast-radius boundaries.',
        c: 'Incorrect. Direct Connect is network fiber and has no effect on billing commitment sharing.',
        d: 'Incorrect. Budgets monitors spend; it does not pool volume discounts or share RIs across unlinked accounts.',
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
        text: 'Use Amazon EventBridge Scheduler (calling RDS StopDBInstance / StartDBInstance APIs) to stop the dev/QA RDS instances at 19:00 and start them at 08:45 weekdays.',
      },
      {
        id: 'b',
        text: 'Evaluate migrating intermittent dev/QA PostgreSQL databases to Amazon Aurora Serverless v2 with 0 ACU scale-to-zero.',
      },
      {
        id: 'c',
        text: 'Purchase 3-year All Upfront Reserved Instances for databases that only run 50 hours/week.',
      },
      {
        id: 'd',
        text: 'Enable Multi-AZ DB Clusters on all 15 idle QA databases.',
      },
      {
        id: 'e',
        text: 'Delete the RDS instances every Friday night and recreate empty schemas on Monday.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Stopping idle non-production RDS instances nights and weekends via EventBridge Scheduler eliminates ~70% of hourly DB instance compute charges (note: stopped RDS instances auto-start after 7 days, so scheduled weekday start/stop handles that cleanly). Alternatively, Aurora Serverless v2 with 0 ACU minimum pauses automatically whenever idle.',
      optionBreakdown: {
        a: 'Correct. Automated EventBridge Scheduler stop/start eliminates ~70% of idle night/weekend RDS compute hours.',
        b: 'Correct. Aurora Serverless v2 scale-to-zero handles irregular idle times automatically with zero cron schedules.',
        c: 'Incorrect. Reserved Instances make sense for 24/7 utilization; paying 24/7 RI rates for a 30%-utilized dev DB costs more than stopping it.',
        d: 'Incorrect. Multi-AZ DB Clusters triple instance count and cost on QA databases.',
        e: 'Incorrect. Deleting databases loses QA test data and adds manual recreation overhead.',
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
        text: 'AWS Trusted Advisor Cost Optimization checks.',
      },
      {
        id: 'b',
        text: 'Amazon GuardDuty findings.',
      },
      {
        id: 'c',
        text: 'AWS Artifact compliance reports.',
      },
      {
        id: 'd',
        text: 'AWS CloudTrail event history.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Trusted Advisor (full Cost Optimization checks unlocked on Business/Enterprise Support plans) specifically flags idle load balancers, unassociated Elastic IPs (which incur hourly charges!), low-utilization EC2/EBS/RDS resources, and underutilized Redshift clusters.',
      optionBreakdown: {
        a: 'Correct. Trusted Advisor Cost Optimization directly flags idle ELBs, unassociated EIPs, and low-utilization EC2/RDS.',
        b: 'Incorrect. GuardDuty detects security threats, not idle load balancers or unassociated EIPs.',
        c: 'Incorrect. AWS Artifact hosts compliance audit documents (SOC/ISO/PCI).',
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
        text: 'Create the log groups using the CloudWatch Logs Infrequent Access (IA) log class.',
      },
      {
        id: 'b',
        text: 'Keep the Standard log class and shorten retention to 1 day.',
      },
      {
        id: 'c',
        text: 'Stop sending VPC Flow Logs and compliance logs entirely.',
      },
      {
        id: 'd',
        text: 'Write logs onto EBS io2 Block Express volumes attached to every EC2 node.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon CloudWatch Logs Infrequent Access (IA) reduces log ingestion pricing by 50% compared to Standard log groups while retaining managed encryption, retention policies, and ad-hoc Logs Insights SQL/querying—omitting real-time metric filters, Live Tail, and subscriptions.',
      optionBreakdown: {
        a: 'Correct. CloudWatch Logs Infrequent Access cuts log ingestion costs by 50% for audit/compliance logs queried only ad hoc.',
        b: 'Incorrect. 1-day retention violates the 1-year compliance requirement.',
        c: 'Incorrect. Dropping audit logs violates security compliance.',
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
        text: 'Switch the Lambda functions’ instruction set architecture from x86_64 to arm64 (AWS Graviton2).',
      },
      {
        id: 'b',
        text: 'Enable Provisioned Concurrency at 500 warm containers 24/7.',
      },
      {
        id: 'c',
        text: 'Deploy all Lambda functions inside a VPC with two NAT Gateways when no VPC access is needed.',
      },
      {
        id: 'd',
        text: 'Store function code inside Amazon EFS instead of Lambda deployment packages.',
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
        text: 'Move the Iceberg datasets into Amazon S3 Tables so automated snapshot expiration and unreferenced-file cleanup remove orphaned Parquet bytes.',
      },
      {
        id: 'b',
        text: 'Move the low-QPS vector embeddings into Amazon S3 Vectors to pay only for S3 vector storage and queries instead of 24/7 RAM nodes.',
      },
      {
        id: 'c',
        text: 'Store the orphan Parquet files inside Amazon EBS io2 Block Express.',
      },
      {
        id: 'd',
        text: 'Double the OpenSearch memory nodes and disable S3 Lifecycle.',
      },
      {
        id: 'e',
        text: 'Move the live vector index to S3 Glacier Deep Archive.',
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
        text: 'Enable DynamoDB Time to Live (TTL) on a numeric epoch-timestamp expiration attribute so DynamoDB deletes expired items automatically in the background for free.',
      },
      {
        id: 'b',
        text: 'Increase provisioned WCUs to absorb the nightly 5 million BatchWriteItem deletes faster.',
      },
      {
        id: 'c',
        text: 'Enable DynamoDB Global Tables to spread the deletes across three Regions.',
      },
      {
        id: 'd',
        text: 'Move session items to RDS Multi-AZ and run DELETE * nightly.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon DynamoDB Time to Live (TTL) automatically deletes expired items in the background (typically within 48 hours of expiration) using zero Write Capacity Units (WCUs) and zero Lambda code—and note that expired items can be filtered out in application queries immediately.',
      optionBreakdown: {
        a: 'Correct. DynamoDB TTL purges expired items automatically at zero WCU cost with zero maintenance scripts.',
        b: 'Incorrect. BatchWriteItem deletes consume full WCUs and cost extra money.',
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

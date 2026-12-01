import type { Question } from '../../types/question';

export const DOMAIN_4_QUESTIONS: Question[] = [
  {
    id: 'd4-01',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Aurora Serverless v2'],
    scenario:
      'A SaaS team maintains 20 staging and QA relational databases on Amazon Aurora PostgreSQL. Developers use them during business hours, leaving them completely idle overnight and on weekends, yet the minimum 0.5 ACU floor still incurs continuous compute charges. How can the team eliminate idle compute billing while automatically waking the database on first connection?',
    options: [
      {
        id: 'a',
        text: 'Configure Amazon Aurora Serverless v2 with minimum capacity set to 0 ACUs (scale-to-zero) and an automatic pause timeout.',
      },
      {
        id: 'b',
        text: 'Switch to an Amazon RDS Multi-AZ DB Cluster running all night.',
      },
      {
        id: 'c',
        text: 'Migrate all relational schemas to Amazon Redshift RA3 nodes.',
      },
      {
        id: 'd',
        text: 'Convert the Aurora clusters to fixed db.r6g.large On-Demand instances.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora Serverless v2 supports scaling all the way down to 0 ACUs (automatic pause after configurable inactivity) and automatically resuming in seconds on incoming connections—eliminating compute charges during idle nights and weekends.',
      optionBreakdown: {
        a: 'Correct. Aurora Serverless v2 with 0 ACU minimum pauses compute billing when idle and resumes automatically on demand.',
        b: 'Incorrect. RDS Multi-AZ DB Clusters run 3 provisioned instances continuously and do not scale compute to zero.',
        c: 'Incorrect. Redshift RA3 is an analytical warehouse, not an OLTP staging database.',
        d: 'Incorrect. Provisioned db.r6g.large instances charge hourly 24/7 unless stopped manually (and remain stopped until manually started).',
      },
      examClues: [
        'Staging and QA Aurora databases idle overnight and weekends',
        'Eliminate idle compute billing',
        'Automatically wake on first connection',
      ],
      serviceTakeaway:
        'Aurora Serverless v2 supports 0 ACU scale-to-zero auto-pause and fast auto-resume, making it ideal for intermittent dev/test, internal tools, and spiky SaaS tenants.',
    },
    source: 'verified',
  },
  {
    id: 'd4-02',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon S3 Vectors', 'Amazon OpenSearch Service'],
    scenario:
      'A document search platform indexes 300 million embeddings that are queried only a few thousand times per day for internal research. Maintaining a cluster of always-on memory-optimized vector database nodes costs thousands of dollars per month. Which storage option cuts vector storage and query costs by up to 90% while still delivering ~100 ms queries?',
    options: [
      {
        id: 'a',
        text: 'Migrate the embeddings to Amazon S3 Vectors using pay-per-use S3 vector buckets and indexes.',
      },
      {
        id: 'b',
        text: 'Scale up Amazon OpenSearch Service to multi-AZ r7g.8xlarge dedicated memory nodes.',
      },
      {
        id: 'c',
        text: 'Store the embeddings in Amazon ElastiCache for Redis Enterprise across 16 shards.',
      },
      {
        id: 'd',
        text: 'Store the vectors in Amazon EBS io2 Block Express volumes attached to always-on EC2 instances.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Vectors eliminates always-on compute/RAM cluster billing by storing vector indexes natively on S3 at object-storage economics—cutting total cost by up to 90% for low-to-moderate QPS billion-scale embedding workloads.',
      optionBreakdown: {
        a: 'Correct. S3 Vectors removes idle RAM/compute cluster fees and bills only for S3 vector storage and queries.',
        b: 'Incorrect. Large always-on r7g.8xlarge OpenSearch nodes increase monthly fixed cost even further.',
        c: 'Incorrect. Storing 300M vectors in Redis RAM is far more expensive than S3 Vectors.',
        d: 'Incorrect. Provisioned io2 Block Express + EC2 adds continuous compute and high-IOPS volume charges.',
      },
      examClues: [
        '300 million embeddings queried only a few thousand times per day',
        'Cut always-on vector database cost by up to 90%',
      ],
      serviceTakeaway:
        'Choose Amazon S3 Vectors over always-on OpenSearch/in-memory vector clusters whenever vector collections are massive and query rates don’t justify 24/7 dedicated RAM.',
    },
    source: 'verified',
  },
  {
    id: 'd4-03',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Lambda Managed Instances', 'EC2 Savings Plans'],
    scenario:
      'A data processing team runs high-volume, steady-state AWS Lambda workloads 24/7 that already account for 40% of their AWS bill. The company already holds unused 1-year EC2 Instance Savings Plans and wants to apply EC2 Savings Plans or Spot pricing to those Lambda functions without rewriting them away from the Lambda runtime model. What option enables this?',
    options: [
      {
        id: 'a',
        text: 'Run the functions on AWS Lambda Managed Instances backed by eligible EC2 compute covered by Savings Plans or Spot capacity.',
      },
      {
        id: 'b',
        text: 'Switch the functions to standard Lambda Provisioned Concurrency with no compute commitments.',
      },
      {
        id: 'c',
        text: 'Attach an EC2 Reserved Instance directly to an S3 bucket.',
      },
      {
        id: 'd',
        text: 'Set Lambda timeout to 15 minutes and allocate 10 GB memory per request.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda Managed Instances combine the Lambda developer and invocation model with AWS-managed EC2 compute, enabling teams with steady-state high-volume workloads to take advantage of EC2 Savings Plans and Spot Instance cost savings.',
      optionBreakdown: {
        a: 'Correct. Lambda Managed Instances allow Lambda functions to leverage EC2 pricing models (Savings Plans / Spot) while keeping the Lambda runtime model.',
        b: 'Incorrect. Provisioned Concurrency keeps standard Lambda billing and costs more at steady 24/7 scale without EC2 Savings Plan rates.',
        c: 'Incorrect. EC2 Reserved Instances apply to EC2 compute, not S3 buckets.',
        d: 'Incorrect. Increasing timeout and memory raises per-GB-second Lambda charges without unlocking EC2 commitments.',
      },
      examClues: [
        'High-volume steady-state 24/7 Lambda workloads',
        'Apply EC2 Savings Plans or Spot pricing without rewriting away from Lambda',
      ],
      serviceTakeaway:
        'Standard Lambda is covered by Compute Savings Plans, while AWS Lambda Managed Instances additionally unlock EC2 Instance Savings Plans, specialized EC2 hardware, and Spot pricing for steady high-volume functions.',
    },
    source: 'verified',
  },
  {
    id: 'd4-04',
    domain: 4,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon ElastiCache for Valkey', 'Amazon ElastiCache'],
    scenario:
      'An application uses an Amazon ElastiCache for Redis OSS cluster (30 cache.r6g.xlarge nodes) strictly for key-value caching and pub/sub, with full wire-protocol compatibility with Redis OSS 7.2 clients. Management wants to reduce monthly ElastiCache spend by at least 20–30% with minimal application code changes. What is the simplest migration?',
    options: [
      {
        id: 'a',
        text: 'Migrate the cluster engine in-place/via snapshot to Amazon ElastiCache for Valkey on Graviton nodes.',
      },
      {
        id: 'b',
        text: 'Replace ElastiCache with Amazon RDS Multi-AZ PostgreSQL.',
      },
      {
        id: 'c',
        text: 'Upgrade to larger x86-based cache.r6i.4xlarge nodes with On-Demand pricing.',
      },
      {
        id: 'd',
        text: 'Rewrite all caching calls to store individual JSON files in Amazon S3 Glacier Instant Retrieval.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon ElastiCache for Valkey is an open-source, Redis-compatible drop-in engine priced 20–30%+ lower than ElastiCache for Redis OSS (including Valkey Serverless pricing savings), requiring zero application client rewrites.',
      optionBreakdown: {
        a: 'Correct. ElastiCache for Valkey preserves Redis OSS client compatibility while offering significantly lower pricing on AWS.',
        b: 'Incorrect. RDS PostgreSQL is a disk-backed relational DB, lacking in-memory sub-ms cache/pub-sub semantics and costing more for high QPS.',
        c: 'Incorrect. Moving to larger x86 On-Demand nodes increases rather than reduces monthly spend.',
        d: 'Incorrect. S3 Glacier is far too slow (hundreds of ms) and lacks pub/sub or atomic cache primitives.',
      },
      examClues: [
        'ElastiCache for Redis OSS cluster',
        'Reduce ElastiCache spend by 20–30% with minimal code changes',
      ],
      serviceTakeaway:
        'Amazon ElastiCache for Valkey is AWS’s recommended drop-in, lower-cost open-source successor to ElastiCache for Redis OSS.',
    },
    source: 'verified',
  },
  {
    id: 'd4-05',
    domain: 4,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon Bedrock', 'Prompt Caching', 'Batch Inference'],
    scenario:
      'A legal-tech startup calls Amazon Bedrock foundation models for two workloads: (1) an interactive chat over a static 40,000-token compliance handbook prepended to every user turn, and (2) an overnight contract summarization job processing 500,000 documents where 24-hour turnaround is acceptable. Which TWO Bedrock cost-optimization features minimize token spend?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon Bedrock Prompt Caching for the repeated 40,000-token handbook prefix in the interactive chat.',
      },
      {
        id: 'b',
        text: 'Use Amazon Bedrock Batch Inference for the overnight 500,000-document summarization job (at ~50% lower cost than on-demand).',
      },
      {
        id: 'c',
        text: 'Purchase Provisioned Throughput with 100 Model Units for the overnight job even though it stays idle 16 hours a day.',
      },
      {
        id: 'd',
        text: 'Send the 40,000-token handbook repeatedly via standard On-Demand inference without caching.',
      },
      {
        id: 'e',
        text: 'Store prompts in AWS Secrets Manager to reduce Bedrock input token billing.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon Bedrock Prompt Caching discounts repeated static prompt prefixes (such as long system instructions or reference handbooks) by up to 90% and speeds latency. Bedrock Batch Inference processes large non-urgent asynchronous datasets in bulk at ~50% of on-demand token pricing.',
      optionBreakdown: {
        a: 'Correct. Prompt Caching avoids paying full input-token pricing repeatedly for the identical 40k-token prefix.',
        b: 'Correct. Batch Inference cuts costs roughly in half when 24-hour asynchronous turnaround is acceptable.',
        c: 'Incorrect. Provisioned Throughput charges continuously per hour and is wasteful for an overnight batch job.',
        d: 'Incorrect. Repeated uncached 40k-token prefixes maximize input token costs.',
        e: 'Incorrect. Secrets Manager stores secrets, not prompt KV cache states, and has no impact on Bedrock token pricing.',
      },
      examClues: [
        'Static 40,000-token prefix repeated on every chat turn',
        'Overnight 500,000-document job where 24-hour turnaround is acceptable',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Optimize Amazon Bedrock costs with three levers: Prompt Caching for repeated long prefixes, Batch Inference (~50% discount) for asynchronous jobs, and Intelligent Prompt Routing / smaller models for simple queries.',
    },
    source: 'verified',
  },
  {
    id: 'd4-06',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3 Intelligent-Tiering', 'Amazon S3'],
    scenario:
      'A biotech company stores 150 TB of clinical trial imagery in Amazon S3. Access patterns are completely unpredictable: an old study might remain untouched for 18 months and then suddenly be downloaded heavily for two weeks by researchers who cannot wait hours for Glacier restores. Which S3 storage class minimizes cost automatically with zero retrieval fees?',
    options: [
      {
        id: 'a',
        text: 'Amazon S3 Intelligent-Tiering (without enabling optional async Archive tiers).',
      },
      {
        id: 'b',
        text: 'Amazon S3 Glacier Flexible Retrieval after 30 days.',
      },
      {
        id: 'c',
        text: 'Amazon S3 Standard-Infrequent Access with a 180-day lifecycle transition.',
      },
      {
        id: 'd',
        text: 'Amazon S3 Glacier Deep Archive.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Intelligent-Tiering monitors object access patterns and automatically moves objects between Frequent, Infrequent (30 days), and Archive Instant Access (90 days) tiers—with millisecond access and zero retrieval fees.',
      optionBreakdown: {
        a: 'Correct. S3 Intelligent-Tiering handles unpredictable access automatically with instant retrieval and zero retrieval charges.',
        b: 'Incorrect. Glacier Flexible Retrieval requires minutes-to-hours restore jobs and charges retrieval fees, violating the instant-access requirement.',
        c: 'Incorrect. Standard-IA charges per-GB retrieval fees, which become costly when old studies are suddenly downloaded heavily.',
        d: 'Incorrect. Glacier Deep Archive takes 12–48 hours to restore.',
      },
      examClues: [
        'Access patterns are completely unpredictable',
        'Cannot wait hours for restores',
        'Zero retrieval fees',
      ],
      serviceTakeaway:
        'When SAA-C03 says "unpredictable" or "unknown access patterns" in S3, the answer is almost always S3 Intelligent-Tiering (remember: objects < 128 KB are not monitored/tiered and remain at Frequent Access rates).',
    },
    source: 'verified',
  },
  {
    id: 'd4-07',
    domain: 4,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['AWS Compute Savings Plans', 'Amazon EC2 Spot Instances', 'AWS Graviton'],
    scenario:
      'A company runs two workloads: (1) a steady 24/7 baseline of microservices that may migrate freely between EC2, AWS Fargate, and AWS Lambda over the next year, and (2) fault-tolerant stateless image-rendering batch workers that can checkpoint every 60 seconds and tolerate 2-minute interruption notices. Which TWO purchasing strategies minimize total compute cost?',
    options: [
      {
        id: 'a',
        text: 'Purchase a Compute Savings Plan for the steady 24/7 baseline across EC2, Fargate, and Lambda.',
      },
      {
        id: 'b',
        text: 'Run the fault-tolerant stateless rendering workers on Amazon EC2 Spot Instances across diversified instance families and AZs (using Graviton where supported).',
      },
      {
        id: 'c',
        text: 'Purchase Standard EC2 Instance Savings Plans locked to one instance family in one Region, and use them for Fargate and Lambda.',
      },
      {
        id: 'd',
        text: 'Run the batch rendering workers on Dedicated Hosts with On-Demand billing.',
      },
      {
        id: 'e',
        text: 'Purchase Zonal Convertible Reserved Instances for AWS Lambda functions.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Compute Savings Plans discount EC2, Fargate, and Lambda automatically across instance families, OSs, and Regions (ideal when workloads may shift between EC2/Fargate/Lambda). EC2 Spot Instances deliver up to 90% savings for stateless, checkpointed batch workers that tolerate 2-minute interruptions.',
      optionBreakdown: {
        a: 'Correct. Compute Savings Plans cover EC2, Fargate, and Lambda flexibly for steady-state commitments.',
        b: 'Correct. Diversified Spot Instances maximize savings (up to 90% off On-Demand) for fault-tolerant batch rendering.',
        c: 'Incorrect. EC2 Instance Savings Plans apply only to EC2 within a chosen Region/family and do NOT cover Fargate or Lambda.',
        d: 'Incorrect. Dedicated Hosts are the most expensive EC2 option, meant for per-socket/BYOL licensing compliance.',
        e: 'Incorrect. Reserved Instances apply to EC2/RDS/etc., not AWS Lambda.',
      },
      examClues: [
        'Baseline may migrate between EC2, Fargate, and Lambda',
        'Fault-tolerant batch workers tolerate 2-minute interruptions',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Compute Savings Plans cover EC2 + Fargate + Lambda across Regions/families; EC2 Instance Savings Plans give slightly deeper discounts but lock to EC2 family + Region; Spot gives up to 90% off for interruptible/stateless jobs.',
    },
    source: 'verified',
  },
  {
    id: 'd4-08',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon VPC Gateway Endpoint', 'NAT Gateway'],
    scenario:
      'A Spark cluster in private VPC subnets reads and writes 80 TB per day from Amazon S3 and Amazon DynamoDB. The monthly AWS bill shows thousands of dollars in NAT Gateway hourly and per-GB data processing charges solely from that private-subnet traffic. How can the architect eliminate those NAT Gateway charges immediately without sacrificing security?',
    options: [
      {
        id: 'a',
        text: 'Create Amazon S3 and Amazon DynamoDB VPC Gateway Endpoints and associate them with the private subnet route tables.',
      },
      {
        id: 'b',
        text: 'Create Interface VPC Endpoints (PrivateLink) for S3 and DynamoDB instead of Gateway Endpoints.',
      },
      {
        id: 'c',
        text: 'Assign public IP addresses to all Spark nodes and route S3 traffic through an Internet Gateway.',
      },
      {
        id: 'd',
        text: 'Replace the NAT Gateway with a larger t3.2xlarge NAT EC2 instance.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'VPC Gateway Endpoints for Amazon S3 and Amazon DynamoDB are completely free (zero hourly and zero per-GB data processing fees) and route traffic privately over the AWS backbone directly via VPC route tables—eliminating NAT Gateway data processing charges.',
      optionBreakdown: {
        a: 'Correct. S3 and DynamoDB Gateway Endpoints are free and keep all traffic private on the AWS network.',
        b: 'Incorrect. Interface Endpoints for S3 cost hourly + per-GB charges (whereas Gateway Endpoints are free), and DynamoDB uses Gateway Endpoints.',
        c: 'Incorrect. Moving Spark nodes to public subnets with public IPs degrades security posture unnecessarily.',
        d: 'Incorrect. An EC2 NAT instance still introduces management/bandwidth bottlenecks rather than bypassing NAT cleanly with a free Gateway Endpoint.',
      },
      examClues: [
        'Private VPC subnets transferring 80 TB/day to S3 and DynamoDB',
        'High NAT Gateway per-GB data processing charges',
      ],
      serviceTakeaway:
        'Only TWO AWS services use free VPC Gateway Endpoints: Amazon S3 and Amazon DynamoDB. Always check if NAT Gateway data-processing bills to S3/DynamoDB can be zeroed out with Gateway Endpoints.',
    },
    source: 'verified',
  },
  {
    id: 'd4-09',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Compute Optimizer', 'AWS Budgets'],
    scenario:
      'A finance lead wants two things across an AWS Organization: automated ML-based rightsizing recommendations for overprovisioned EC2 instances, EBS volumes, ECS Fargate tasks, and Lambda memory settings, PLUS proactive email/Slack alerts whenever forecasted monthly spend exceeds 85% of budget. Which services address these needs?',
    options: [
      {
        id: 'a',
        text: 'Use AWS Compute Optimizer for ML-based rightsizing recommendations and AWS Budgets for forecasted spend alerts.',
      },
      {
        id: 'b',
        text: 'Use AWS Config for CPU rightsizing and AWS CloudTrail for monthly billing forecasts.',
      },
      {
        id: 'c',
        text: 'Use Amazon Inspector for EC2 memory rightsizing and AWS Trusted Advisor Basic alone for Slack budget webhooks.',
      },
      {
        id: 'd',
        text: 'Use AWS Cost and Usage Report (CUR) raw CSV files without setting any budgets or analyzers.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Compute Optimizer analyzes CloudWatch utilization metrics across EC2, EBS, ECS on Fargate, and Lambda to deliver concrete rightsizing recommendations. AWS Budgets tracks actual and forecasted spend/usage and triggers SNS/email/Chatbot Slack alerts when thresholds (e.g., 85%) are projected to breach.',
      optionBreakdown: {
        a: 'Correct. Compute Optimizer handles rightsizing across compute/storage, and AWS Budgets triggers forecasted threshold alerts.',
        b: 'Incorrect. AWS Config tracks configuration compliance and CloudTrail logs API calls; neither provides rightsizing or billing forecasts.',
        c: 'Incorrect. Inspector scans for CVEs/network exposure, not EC2 rightsizing or budget forecasting.',
        d: 'Incorrect. Raw CUR files provide detailed billing line items but do not natively generate ML rightsizing recommendations or real-time budget alerts.',
      },
      examClues: [
        'Rightsizing recommendations across EC2, EBS, ECS Fargate, and Lambda',
        'Proactive alerts when forecasted monthly spend exceeds 85%',
      ],
      serviceTakeaway:
        'Compute Optimizer = ML rightsizing (EC2, ASG, EBS, ECS Fargate, Lambda, RDS); Cost Explorer = visualizing/forecasting historical & future spend; AWS Budgets = automated alerts and budget actions.',
    },
    source: 'verified',
  },
  {
    id: 'd4-10',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon CloudFront', 'Amazon S3'],
    scenario:
      'A software distribution company serves 400 TB per month of installer binaries from an Amazon S3 bucket directly to global end users, incurring steep S3 internet data-transfer-out charges. How can the company cut monthly data transfer costs with zero changes to the underlying binary files?',
    options: [
      {
        id: 'a',
        text: 'Front the S3 bucket with Amazon CloudFront (using OAC) so edge caches serve repeat downloads and benefit from CloudFront’s free S3-to-CloudFront origin fetch and lower egress rates.',
      },
      {
        id: 'b',
        text: 'Enable S3 Transfer Acceleration on the bucket for all outbound user downloads.',
      },
      {
        id: 'c',
        text: 'Copy the binaries into an EBS gp3 volume and serve them from a t3.medium EC2 instance.',
      },
      {
        id: 'd',
        text: 'Enable S3 Requester Pays on the public consumer download website without changing clients.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Data transfer from Amazon S3 to Amazon CloudFront is free ($0/GB), and CloudFront data transfer out to the internet (including 1 TB/month free tier and lower regional per-GB tiers) is cheaper than direct S3 internet egress—plus edge caching dramatically cuts origin load.',
      optionBreakdown: {
        a: 'Correct. Serving S3 downloads through CloudFront eliminates S3-to-CloudFront transfer fees and lowers internet egress cost.',
        b: 'Incorrect. S3 Transfer Acceleration adds an extra per-GB fee on top of standard transfer rates.',
        c: 'Incorrect. Serving 400 TB/month from EC2 still pays full EC2 internet egress rates and creates massive bandwidth bottlenecks.',
        d: 'Incorrect. S3 Requester Pays requires authenticated AWS callers to sign requests with their own AWS credentials, breaking anonymous/browser user downloads.',
      },
      examClues: [
        '400 TB/month served directly from S3 to global users',
        'Cut monthly internet data-transfer-out charges',
      ],
      serviceTakeaway:
        'Data transfer from AWS origins (S3, ALB, EC2) into CloudFront is free, and CloudFront egress pricing is lower than direct S3/EC2 internet egress—making CloudFront both a performance and cost-optimization win.',
    },
    source: 'verified',
  },
  {
    id: 'd4-11',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon DynamoDB', 'DynamoDB Standard-IA'],
    scenario:
      'An IoT telemetry platform stores 60 TB of historical sensor logs in Amazon DynamoDB. New records are written once and queried occasionally, while storage costs dominate over 85% of the monthly DynamoDB bill. How can the team cut total DynamoDB costs by up to 60% with zero application or query changes?',
    options: [
      {
        id: 'a',
        text: 'Switch the DynamoDB table class from DynamoDB Standard to DynamoDB Standard-Infrequent Access (Standard-IA).',
      },
      {
        id: 'b',
        text: 'Enable DynamoDB Accelerator (DAX) across all 60 TB of historical items.',
      },
      {
        id: 'c',
        text: 'Enable DynamoDB Global Tables across three additional Regions.',
      },
      {
        id: 'd',
        text: 'Disable DynamoDB Time to Live (TTL) so old items never expire.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'DynamoDB Standard-Infrequent Access (Standard-IA) reduces table storage cost by up to 60% compared to DynamoDB Standard while charging slightly higher read/write throughput rates—ideal when storage makes up >50% of the monthly DynamoDB bill and zero code changes are desired.',
      optionBreakdown: {
        a: 'Correct. Switching to DynamoDB Standard-IA immediately slashes storage cost by ~60% with identical latency and API compatibility.',
        b: 'Incorrect. DAX caches hot keys in expensive RAM; caching 60 TB of cold logs skyrockets cost.',
        c: 'Incorrect. Global Tables replicate all 60 TB into 3 more Regions, quadrupling storage charges.',
        d: 'Incorrect. Disabling TTL keeps unneeded data longer and increases storage costs.',
      },
      examClues: [
        '60 TB in DynamoDB queried occasionally',
        'Storage costs dominate over 85% of the DynamoDB bill',
        'Zero application or query changes',
      ],
      serviceTakeaway:
        'When storage dominates >50% of a DynamoDB table’s bill and access is infrequent, switch the table class to DynamoDB Standard-IA; also use DynamoDB TTL (free!) to auto-expire stale items.',
    },
    source: 'verified',
  },
  {
    id: 'd4-12',
    domain: 4,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3 Storage Lens', 'Amazon S3 Lifecycle'],
    scenario:
      'An organization with 40 AWS accounts stores petabytes in S3 and suspects substantial waste from incomplete multipart uploads and forgotten noncurrent object versions piling up across hundreds of buckets. Which tool gives an organization-wide visibility dashboard of incomplete multipart uploads and noncurrent-version bytes so they can target S3 Lifecycle cleanup rules?',
    options: [
      {
        id: 'a',
        text: 'Amazon S3 Storage Lens (organization-level dashboard) combined with S3 Lifecycle rules to abort incomplete multipart uploads and expire old noncurrent versions.',
      },
      {
        id: 'b',
        text: 'Amazon Macie sensitive data discovery jobs across all 40 accounts.',
      },
      {
        id: 'c',
        text: 'Enable S3 Access Control Lists (ACLs) on every bucket to count multipart chunks.',
      },
      {
        id: 'd',
        text: 'Run AWS Trusted Advisor free checks in a single member account only.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Storage Lens aggregates organization-wide S3 storage metrics—explicitly highlighting incomplete multipart upload bytes, noncurrent version bytes, unencrypted objects, and cold prefixes—which pairs directly with S3 Lifecycle rules (`AbortIncompleteMultipartUpload` and `NoncurrentVersionExpiration`).',
      optionBreakdown: {
        a: 'Correct. S3 Storage Lens pinpoints multipart and noncurrent-version waste across the org, and Lifecycle rules clean them up automatically.',
        b: 'Incorrect. Macie inspects objects for PII/sensitive content, not incomplete multipart uploads or version storage waste.',
        c: 'Incorrect. S3 ACLs control object access permissions and provide no storage analytics.',
        d: 'Incorrect. Running basic checks in one account misses the other 39 accounts and does not break down S3 multipart/noncurrent metrics.',
      },
      examClues: [
        '40 AWS accounts across hundreds of S3 buckets',
        'Incomplete multipart uploads and noncurrent object versions waste',
      ],
      serviceTakeaway:
        'Use Amazon S3 Storage Lens for org-wide S3 cost/usage visibility (especially incomplete multipart uploads and noncurrent versions), and S3 Lifecycle rules (`AbortIncompleteMultipartUpload`, `NoncurrentVersionExpiration`) to eliminate the waste automatically.',
    },
    source: 'verified',
  },
];

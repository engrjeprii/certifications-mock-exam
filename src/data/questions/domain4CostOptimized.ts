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
        text: 'Configure Amazon Aurora Serverless v2 with a 0 ACU minimum capacity and an automatic pause inactivity timeout.',
      },
      {
        id: 'b',
        text: 'Migrate the 20 databases to Amazon RDS Multi-AZ DB Clusters using db.r6g.large instances with automated backups.',
      },
      {
        id: 'c',
        text: 'Schedule AWS Lambda via Amazon EventBridge to stop provisioned Aurora clusters at night and restart them at fixed hours.',
      },
      {
        id: 'd',
        text: 'Place Amazon RDS Proxy in front of provisioned db.t4g.medium Aurora instances and enable connection pooling.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora Serverless v2 supports scaling all the way down to 0 ACUs (automatic pause after configurable inactivity) and automatically resuming in seconds on incoming connections—eliminating compute charges during idle nights and weekends.',
      optionBreakdown: {
        a: 'Correct. Aurora Serverless v2 with 0 ACU minimum pauses compute billing when idle and resumes automatically on demand.',
        b: 'Incorrect. RDS Multi-AZ DB Clusters run 3 provisioned instances continuously and do not scale compute to zero.',
        c: 'Incorrect. Stopping clusters on a fixed schedule breaks ad-hoc connections overnight or on weekends instead of waking automatically on first connection.',
        d: 'Incorrect. RDS Proxy pools connections on always-on provisioned instances, which still bill continuously overnight and on weekends.',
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
        text: 'Store the embeddings in Amazon S3 Vectors using S3 vector buckets and vector indexes.',
      },
      {
        id: 'b',
        text: 'Consolidate the embeddings onto an Amazon OpenSearch Service cluster using r7g.2xlarge.search instances.',
      },
      {
        id: 'c',
        text: 'Index the 300 million embeddings in an Amazon ElastiCache for Valkey cluster with data tiering enabled.',
      },
      {
        id: 'd',
        text: 'Deploy Amazon OpenSearch Serverless vector search collections with continuous OCU capacity for indexing and search.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Vectors eliminates always-on compute/RAM cluster billing by storing vector indexes natively on S3 at object-storage economics—cutting total cost by up to 90% for low-to-moderate QPS billion-scale embedding workloads.',
      optionBreakdown: {
        a: 'Correct. S3 Vectors removes idle RAM/compute cluster fees and bills only for S3 vector storage and queries.',
        b: 'Incorrect. Provisioned r7g.2xlarge.search OpenSearch nodes incur continuous 24/7 memory and compute charges regardless of low query volume.',
        c: 'Incorrect. Storing 300 million vector embeddings in an always-on ElastiCache cluster costs significantly more than object-based S3 Vectors.',
        d: 'Incorrect. OpenSearch Serverless still bills continuous minimum OCU compute capacity 24/7, which is unnecessary for a few thousand queries per day.',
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
        text: 'Configure the functions to use AWS Lambda Managed Instances backed by eligible EC2 instance types.',
      },
      {
        id: 'b',
        text: 'Keep standard AWS Lambda execution and apply the existing EC2 Instance Savings Plans to Lambda GB-seconds.',
      },
      {
        id: 'c',
        text: 'Containerize the Lambda functions as Amazon ECS tasks on AWS Fargate using the Fargate Spot capacity provider.',
      },
      {
        id: 'd',
        text: 'Increase Lambda memory to 10,240 MB and attach Amazon EFS file systems to cache function dependencies.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda Managed Instances combine the Lambda developer and invocation model with AWS-managed EC2 compute, enabling teams with steady-state high-volume workloads to take advantage of EC2 Savings Plans and Spot Instance cost savings.',
      optionBreakdown: {
        a: 'Correct. Lambda Managed Instances allow Lambda functions to leverage EC2 pricing models (Savings Plans / Spot) while keeping the Lambda runtime model.',
        b: 'Incorrect. EC2 Instance Savings Plans apply only to EC2 compute (including Lambda Managed Instances), not standard Lambda GB-second invocations.',
        c: 'Incorrect. Moving functions to ECS on Fargate leaves the AWS Lambda runtime model and cannot apply existing EC2 Instance Savings Plans.',
        d: 'Incorrect. Increasing memory and attaching EFS raises Lambda execution costs and does not enable EC2 Instance Savings Plans or Spot pricing.',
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
        text: 'Modify the cluster engine via in-place upgrade or snapshot restore to Amazon ElastiCache for Valkey.',
      },
      {
        id: 'b',
        text: 'Migrate the key-value caching and pub/sub workloads to Amazon DynamoDB with DynamoDB Accelerator (DAX) clusters.',
      },
      {
        id: 'c',
        text: 'Replace the 30 cache.r6g.xlarge nodes with larger x86-based cache.r6i.4xlarge nodes in a single shard.',
      },
      {
        id: 'd',
        text: 'Move all cached session keys and pub/sub streams to Amazon MemoryDB for Redis with Multi-AZ durability.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon ElastiCache for Valkey is an open-source, Redis-compatible drop-in engine priced 20–30%+ lower than ElastiCache for Redis OSS (including Valkey Serverless pricing savings), requiring zero application client rewrites.',
      optionBreakdown: {
        a: 'Correct. ElastiCache for Valkey preserves Redis OSS client compatibility while offering significantly lower pricing on AWS.',
        b: 'Incorrect. DynamoDB with DAX uses a different API rather than Redis OSS wire protocol and lacks native Redis pub/sub channels.',
        c: 'Incorrect. Consolidating onto x86-based r6i nodes loses Graviton price-performance and stays on higher-priced Redis OSS pricing.',
        d: 'Incorrect. MemoryDB provides durable transaction-logged storage and costs more per node than ElastiCache for Valkey when durability is unnecessary.',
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
        text: 'Enable Amazon Bedrock Prompt Caching for the static 40,000-token compliance handbook prefix.',
      },
      {
        id: 'b',
        text: 'Submit the overnight 500,000-document summarization workload using Amazon Bedrock Batch Inference.',
      },
      {
        id: 'c',
        text: 'Purchase Amazon Bedrock Provisioned Throughput with Model Units sized for peak overnight summarization throughput.',
      },
      {
        id: 'd',
        text: 'Use standard Amazon Bedrock On-Demand Converse API calls for both the interactive chat and the overnight 500k job.',
      },
      {
        id: 'e',
        text: 'Use Amazon Bedrock Agents with AWS Lambda action groups to fetch the 40,000-token handbook on each turn.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon Bedrock Prompt Caching discounts repeated static prompt prefixes (such as long system instructions or reference handbooks) by up to 90% and speeds latency. Bedrock Batch Inference processes large non-urgent asynchronous datasets in bulk at ~50% of on-demand token pricing.',
      optionBreakdown: {
        a: 'Correct. Prompt Caching avoids paying full input-token pricing repeatedly for the identical 40k-token prefix.',
        b: 'Correct. Batch Inference cuts costs roughly in half when 24-hour asynchronous turnaround is acceptable.',
        c: 'Incorrect. Provisioned Throughput charges continuously per hour and is wasteful for an overnight batch job that sits idle most of the day.',
        d: 'Incorrect. Standard On-Demand calls charge full input-token rates on every chat turn and miss batch inference discounts.',
        e: 'Incorrect. Fetching the handbook via an Agent action group still passes the uncached tokens into the model on each turn and adds orchestration latency.',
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
        text: 'Move the bucket objects to the Amazon S3 Intelligent-Tiering storage class without async archive tiers.',
      },
      {
        id: 'b',
        text: 'Configure an S3 Lifecycle rule to transition objects to S3 Glacier Flexible Retrieval after 30 days.',
      },
      {
        id: 'c',
        text: 'Configure an S3 Lifecycle rule to transition objects to S3 Standard-Infrequent Access after 30 days.',
      },
      {
        id: 'd',
        text: 'Store all clinical trial imagery in Amazon S3 Glacier Deep Archive with Bulk retrieval enabled.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Intelligent-Tiering monitors object access patterns and automatically moves objects between Frequent, Infrequent (30 days), and Archive Instant Access (90 days) tiers—with millisecond access and zero retrieval fees.',
      optionBreakdown: {
        a: 'Correct. S3 Intelligent-Tiering handles unpredictable access automatically with instant retrieval and zero retrieval charges.',
        b: 'Incorrect. Glacier Flexible Retrieval requires minutes-to-hours asynchronous restore jobs and charges per-GB retrieval fees.',
        c: 'Incorrect. Standard-IA charges per-GB retrieval fees, which become costly when old studies are suddenly downloaded heavily.',
        d: 'Incorrect. Glacier Deep Archive takes 12–48 hours to restore and charges retrieval fees.',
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
        text: 'Purchase a Compute Savings Plan covering the steady 24/7 baseline across EC2, Fargate, and Lambda.',
      },
      {
        id: 'b',
        text: 'Run the rendering workers on Amazon EC2 Spot Instances across diversified instance families and AZs.',
      },
      {
        id: 'c',
        text: 'Purchase 3-year EC2 Instance Savings Plans locked to a single instance family in one Region for all workloads.',
      },
      {
        id: 'd',
        text: 'Provision Amazon EC2 Dedicated Hosts with On-Demand capacity reservations for the batch rendering workers.',
      },
      {
        id: 'e',
        text: 'Purchase Zonal Standard Reserved Instances for the microservices and On-Demand instances for rendering.',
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
        d: 'Incorrect. Dedicated Hosts with On-Demand capacity reservations are far costlier than Spot Instances and unnecessary for stateless batch jobs.',
        e: 'Incorrect. Zonal EC2 Reserved Instances do not apply to Fargate or Lambda migrations, and On-Demand misses Spot discounts for batch rendering.',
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
        text: 'Create S3 and DynamoDB Gateway VPC Endpoints and associate them with the private subnet route tables.',
      },
      {
        id: 'b',
        text: 'Deploy Interface VPC Endpoints powered by AWS PrivateLink for both Amazon S3 and Amazon DynamoDB.',
      },
      {
        id: 'c',
        text: 'Move the Spark cluster nodes into public subnets with Elastic IP addresses and route traffic via an Internet Gateway.',
      },
      {
        id: 'd',
        text: 'Replace the managed NAT Gateways with a fleet of c6gn.2xlarge EC2 NAT instances in public subnets.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'VPC Gateway Endpoints for Amazon S3 and Amazon DynamoDB are completely free (zero hourly and zero per-GB data processing fees) and route traffic privately over the AWS backbone directly via VPC route tables—eliminating NAT Gateway data processing charges.',
      optionBreakdown: {
        a: 'Correct. S3 and DynamoDB Gateway Endpoints are free and keep all traffic private on the AWS network.',
        b: 'Incorrect. Interface Endpoints incur hourly per-AZ charges and per-GB data processing fees, whereas Gateway Endpoints for S3 and DynamoDB are free.',
        c: 'Incorrect. Moving Spark nodes to public subnets with public IPs degrades security posture unnecessarily.',
        d: 'Incorrect. Self-managed EC2 NAT instances still introduce operational overhead, bandwidth bottlenecks, and compute costs instead of bypassing NAT cleanly.',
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
        text: 'Enable AWS Compute Optimizer for rightsizing and configure AWS Budgets for forecasted spend alerts.',
      },
      {
        id: 'b',
        text: 'Enable AWS Trusted Advisor Basic checks for EC2 rightsizing and AWS CloudTrail Insights for budget forecasting.',
      },
      {
        id: 'c',
        text: 'Configure AWS Config managed rules for CPU sizing and Amazon GuardDuty for monthly budget threshold alerts.',
      },
      {
        id: 'd',
        text: 'Deliver AWS Cost and Usage Reports to Amazon S3 and inspect raw CSV files manually in Amazon Athena.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Compute Optimizer analyzes CloudWatch utilization metrics across EC2, EBS, ECS on Fargate, and Lambda to deliver concrete rightsizing recommendations. AWS Budgets tracks actual and forecasted spend/usage and triggers SNS/email/Chatbot Slack alerts when thresholds (e.g., 85%) are projected to breach.',
      optionBreakdown: {
        a: 'Correct. Compute Optimizer handles rightsizing across compute/storage, and AWS Budgets triggers forecasted threshold alerts.',
        b: 'Incorrect. Trusted Advisor Basic lacks full Compute Optimizer ML rightsizing across Lambda/Fargate, and CloudTrail Insights tracks API anomalies rather than billing budgets.',
        c: 'Incorrect. AWS Config evaluates configuration compliance and GuardDuty detects security threats; neither provides ML rightsizing or budget forecasting.',
        d: 'Incorrect. Querying CUR in Athena provides historical billing analysis rather than automated ML rightsizing across compute/storage or proactive budget notifications.',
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
        text: 'Place an Amazon CloudFront distribution with Origin Access Control in front of the Amazon S3 bucket.',
      },
      {
        id: 'b',
        text: 'Enable Amazon S3 Transfer Acceleration on the bucket for global user download links.',
      },
      {
        id: 'c',
        text: 'Enable Amazon S3 Requester Pays on the bucket for unauthenticated web browser downloads.',
      },
      {
        id: 'd',
        text: 'Replicate the S3 bucket to five regional buckets with Cross-Region Replication and Route 53.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Data transfer from Amazon S3 to Amazon CloudFront is free ($0/GB), and CloudFront data transfer out to the internet (including 1 TB/month free tier and lower regional per-GB tiers) is cheaper than direct S3 internet egress—plus edge caching dramatically cuts origin load.',
      optionBreakdown: {
        a: 'Correct. Serving S3 downloads through CloudFront eliminates S3-to-CloudFront transfer fees and lowers internet egress cost.',
        b: 'Incorrect. S3 Transfer Acceleration adds an extra per-GB fee on top of standard transfer rates instead of reducing egress cost.',
        c: 'Incorrect. S3 Requester Pays requires authenticated AWS callers to sign requests with their own AWS credentials, breaking anonymous/browser user downloads.',
        d: 'Incorrect. Cross-Region Replication adds inter-Region transfer and multiplied storage charges while still paying full S3 internet egress rates.',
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
        text: 'Change the DynamoDB table class from DynamoDB Standard to DynamoDB Standard-Infrequent Access.',
      },
      {
        id: 'b',
        text: 'Deploy a DynamoDB Accelerator (DAX) cluster in front of the table to offload occasional historical reads.',
      },
      {
        id: 'c',
        text: 'Switch the DynamoDB table capacity mode between Provisioned and On-Demand with Auto Scaling enabled.',
      },
      {
        id: 'd',
        text: 'Enable DynamoDB Global Tables across two additional AWS Regions for distributed regional read access.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'DynamoDB Standard-Infrequent Access (Standard-IA) reduces table storage cost by up to 60% compared to DynamoDB Standard while charging slightly higher read/write throughput rates—ideal when storage makes up >50% of the monthly DynamoDB bill and zero code changes are desired.',
      optionBreakdown: {
        a: 'Correct. Switching to DynamoDB Standard-IA immediately slashes storage cost by ~60% with identical latency and API compatibility.',
        b: 'Incorrect. DAX adds continuous in-memory cache node charges without reducing DynamoDB table storage costs.',
        c: 'Incorrect. Changing capacity mode adjusts read/write throughput billing and does not lower storage costs, which represent 85% of the bill.',
        d: 'Incorrect. Global Tables replicate all 60 TB into two additional Regions, tripling storage charges instead of reducing them.',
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
        text: 'Enable an organization-level Amazon S3 Storage Lens dashboard and apply S3 Lifecycle expiration rules.',
      },
      {
        id: 'b',
        text: 'Schedule Amazon Macie automated sensitive data discovery jobs across every S3 bucket in the 40 AWS accounts.',
      },
      {
        id: 'c',
        text: 'Configure Amazon S3 Server Access Logging on all buckets and analyze the raw logs with Amazon Athena SQL.',
      },
      {
        id: 'd',
        text: 'Enable AWS Trusted Advisor Basic tier checks independently inside each of the 40 member accounts.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Storage Lens aggregates organization-wide S3 storage metrics—explicitly highlighting incomplete multipart upload bytes, noncurrent version bytes, unencrypted objects, and cold prefixes—which pairs directly with S3 Lifecycle rules (`AbortIncompleteMultipartUpload` and `NoncurrentVersionExpiration`).',
      optionBreakdown: {
        a: 'Correct. S3 Storage Lens pinpoints multipart and noncurrent-version waste across the org, and Lifecycle rules clean them up automatically.',
        b: 'Incorrect. Macie inspects object contents for PII/sensitive data rather than tracking incomplete multipart uploads or noncurrent version storage bytes.',
        c: 'Incorrect. Server Access Logging records individual API requests and does not provide an org-wide dashboard of multipart or version storage waste.',
        d: 'Incorrect. Trusted Advisor Basic lacks org-wide S3 multipart upload and noncurrent-version byte breakdowns across hundreds of buckets.',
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

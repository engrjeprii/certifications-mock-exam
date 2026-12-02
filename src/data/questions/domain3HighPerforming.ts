import type { Question } from '../../types/question';

export const DOMAIN_3_QUESTIONS: Question[] = [
  {
    id: 'd3-01',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon S3 Tables', 'Amazon Athena', 'Apache Iceberg'],
    scenario:
      'A data engineering team runs a multi-petabyte transactional data lake on Amazon S3 queried by Amazon Athena and Amazon EMR Spark. Because streaming writers produce thousands of small files daily, query performance has degraded and engineers spend hours maintaining custom Spark jobs for file compaction and snapshot expiration. Which S3 storage capability solves this natively?',
    options: [
      {
        id: 'a',
        text: 'Migrate the Iceberg datasets into Amazon S3 Tables buckets with managed table maintenance enabled.',
      },
      {
        id: 'b',
        text: 'Transition the daily Parquet partitions to Amazon S3 Glacier Instant Retrieval using S3 Lifecycle rules.',
      },
      {
        id: 'c',
        text: 'Configure an Amazon S3 Express One Zone directory bucket as the Spark warehouse with S3 Versioning.',
      },
      {
        id: 'd',
        text: 'Enable S3 Intelligent-Tiering and S3 Inventory reports on the existing general-purpose S3 bucket.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Tables is purpose-built cloud storage natively optimized for Apache Iceberg tabular data. It automates continuous small-file compaction, snapshot expiration, and unreferenced file cleanup—delivering up to 3x faster query performance and 10x higher transactions per second with zero custom maintenance pipelines.',
      optionBreakdown: {
        a: 'Correct. Amazon S3 Tables natively stores Apache Iceberg tables and automates compaction, snapshot expiration, and unreferenced file cleanup.',
        b: 'Incorrect. S3 Glacier Instant Retrieval changes storage tier pricing but does not compact small Parquet files or expire Iceberg snapshots.',
        c: 'Incorrect. S3 Express One Zone lowers object request latency in one AZ but does not perform automated Iceberg compaction or snapshot expiration.',
        d: 'Incorrect. S3 Intelligent-Tiering optimizes storage cost and S3 Inventory lists objects daily, but neither compacts Iceberg files or expires snapshots.',
      },
      examClues: [
        'Transactional data lake queried by Athena and Spark',
        'Small-file compaction and snapshot expiration overhead',
        'Native Apache Iceberg performance',
      ],
      serviceTakeaway:
        'Whenever an SAA-C03 scenario highlights Apache Iceberg data lakes suffering from small-file compaction and snapshot management overhead on S3, Amazon S3 Tables is the target architecture.',
    },
    source: 'verified',
  },
  {
    id: 'd3-02',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon S3 Vectors', 'Amazon Bedrock Knowledge Bases'],
    scenario:
      'An AI team is building a RAG application that indexes 500 million document embeddings for semantic similarity search with ~100 ms query latency. They want to avoid provisioning and tuning an always-on cluster of specialized vector databases and instead store and query vector indexes natively inside object storage. Which AWS service provides this?',
    options: [
      {
        id: 'a',
        text: 'Store embeddings in Amazon S3 Vectors using S3 vector buckets and native vector indexes.',
      },
      {
        id: 'b',
        text: 'Store normalized embedding arrays in Amazon DynamoDB tables with Global Secondary Indexes.',
      },
      {
        id: 'c',
        text: 'Index the embedding documents in a provisioned Amazon OpenSearch Service cluster with dedicated master nodes.',
      },
      {
        id: 'd',
        text: 'Write Parquet embedding files to standard S3 buckets and run full-scan cosine similarity in Amazon Athena.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Vectors brings native vector storage and similarity search directly to S3, supporting up to 2 billion vectors per index with sub-second (~100 ms) query latencies and seamless integration with Amazon Bedrock Knowledge Bases and OpenSearch—without managing always-on vector DB clusters.',
      optionBreakdown: {
        a: 'Correct. S3 Vectors natively stores and queries billions of AI embeddings at ~100 ms latency inside S3.',
        b: 'Incorrect. DynamoDB GSIs support exact key lookups and range queries, not native high-dimensional approximate nearest-neighbor vector similarity search.',
        c: 'Incorrect. Provisioned OpenSearch Service requires managing an always-on cluster of data and master nodes rather than querying vector indexes natively in object storage.',
        d: 'Incorrect. Scanning 500 million vector rows in Amazon Athena takes seconds to minutes rather than achieving ~100 ms similarity search latency.',
      },
      examClues: [
        '500 million document embeddings with ~100 ms similarity search',
        'Avoid always-on specialized vector database clusters',
        'Native object storage vector index',
      ],
      serviceTakeaway:
        'Amazon S3 Vectors provides native vector buckets and vector indexes (up to 2B vectors/index, ~100 ms queries) directly on S3, cutting cost and cluster ops for large-scale RAG and semantic search.',
    },
    source: 'verified',
  },
  {
    id: 'd3-03',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon S3 Express One Zone', 'Amazon S3 Metadata'],
    scenario:
      'A distributed machine learning training job reads and writes millions of small checkpoint objects per minute from an EC2 P5 cluster inside a single Availability Zone, requiring consistent single-digit millisecond request latency. Which S3 storage class is built for this workload?',
    options: [
      {
        id: 'a',
        text: 'Store the checkpoints in an Amazon S3 Express One Zone directory bucket in that Availability Zone.',
      },
      {
        id: 'b',
        text: 'Use an Amazon S3 general-purpose bucket in S3 Standard with S3 Transfer Acceleration enabled.',
      },
      {
        id: 'c',
        text: 'Store checkpoints in Amazon S3 One Zone-IA inside a general-purpose bucket in the same Region.',
      },
      {
        id: 'd',
        text: 'Configure Amazon S3 Intelligent-Tiering with the Archive Instant Access tier on a general-purpose bucket.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Express One Zone uses S3 directory buckets pinned to a single Availability Zone to deliver consistent single-digit millisecond data access—up to 10x faster than S3 Standard—ideal for ML training, financial modeling, and HPC co-located with compute in that AZ.',
      optionBreakdown: {
        a: 'Correct. S3 Express One Zone delivers single-digit millisecond latency by storing directory buckets in the same AZ as compute.',
        b: 'Incorrect. S3 Standard averages tens of milliseconds, and Transfer Acceleration only speeds WAN internet uploads via CloudFront edge locations.',
        c: 'Incorrect. S3 One Zone-IA is an infrequent-access cold tier with higher retrieval fees and tens-of-milliseconds latency, not S3 Express One Zone.',
        d: 'Incorrect. S3 Intelligent-Tiering in a general-purpose bucket delivers S3 Standard latency (tens of milliseconds) rather than consistent single-digit millisecond access.',
      },
      examClues: [
        'EC2 cluster inside a single Availability Zone',
        'Millions of small objects per minute',
        'Consistent single-digit millisecond latency',
      ],
      serviceTakeaway:
        'Don’t confuse S3 One Zone-IA (cheap infrequent storage) with S3 Express One Zone (directory buckets pinned to one AZ for single-digit millisecond latency and 10x faster throughput).',
    },
    source: 'verified',
  },
  {
    id: 'd3-04',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Lambda SnapStart'],
    scenario:
      'A latency-sensitive customer API built on AWS Lambda using Python 3.12 loads large ML/validation libraries at module import time, causing 4-second p99 cold starts whenever traffic scales up. The team wants sub-second cold starts with minimal code refactoring and cannot keep dozens of Provisioned Concurrency containers running idle 24/7. What should they enable?',
    options: [
      {
        id: 'a',
        text: 'Configure AWS Lambda SnapStart for PublishedVersions on the Python 3.12 Lambda function.',
      },
      {
        id: 'b',
        text: 'Increase Lambda function memory to 10,240 MB and configure 10 GB of ephemeral /tmp storage.',
      },
      {
        id: 'c',
        text: 'Place the Lambda function in a private VPC subnet and attach an Amazon EFS access point for imports.',
      },
      {
        id: 'd',
        text: 'Configure an Application Load Balancer with target health checks calling the Lambda alias every minute.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda SnapStart (supporting Java, Python, and .NET runtimes) takes a Firecracker microVM memory and disk snapshot after the init phase when a version is published, restoring subsequent cold-start invocations from the cached snapshot in sub-second time without paying for idle Provisioned Concurrency.',
      optionBreakdown: {
        a: 'Correct. Lambda SnapStart supports Python, .NET, and Java to cut init-heavy cold starts from seconds to sub-second without idle compute cost.',
        b: 'Incorrect. Increasing memory and /tmp storage adds CPU and disk space, but heavy Python library initialization still triggers multi-second cold starts without SnapStart.',
        c: 'Incorrect. Loading large Python packages dynamically over EFS at runtime increases cold-start I/O latency and adds VPC ENI setup complexity.',
        d: 'Incorrect. Periodic ALB health checks only keep one execution environment warm and do not prevent 4-second cold starts when traffic scales out.',
      },
      examClues: [
        'Python Lambda loading large libraries during initialization',
        '4-second cold starts',
        'Sub-second cold starts without idle 24/7 Provisioned Concurrency',
      ],
      serviceTakeaway:
        'AWS Lambda SnapStart now supports Python and .NET in addition to Java—remember it snapshots the initialized microVM on published versions to slash cold starts without keeping warm containers idle.',
    },
    source: 'verified',
  },
  {
    id: 'd3-05',
    domain: 3,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon DynamoDB', 'DynamoDB Warm Throughput', 'DynamoDB Accelerator (DAX)'],
    scenario:
      'A ticketing platform uses Amazon DynamoDB On-Demand tables. Ahead of a stadium concert drop, traffic will surge instantaneously from 100 RPS to 120,000 read RPS—most of it repeatedly fetching the same 500 hot event/seat-map items where microsecond read latency is desired. Which TWO actions prevent cold-partition throttling at drop time and deliver microsecond reads?',
    options: [
      {
        id: 'a',
        text: 'Pre-configure DynamoDB Warm Throughput on the table for 120,000 read requests per second.',
      },
      {
        id: 'b',
        text: 'Deploy Amazon DynamoDB Accelerator (DAX) in front of the table for hot item reads.',
      },
      {
        id: 'c',
        text: 'Switch the table to Provisioned mode with 120,000 RCU configured on a Global Secondary Index only.',
      },
      {
        id: 'd',
        text: 'Enable DynamoDB Auto Scaling with a 70% target utilization policy on a 100 RCU Provisioned table.',
      },
      {
        id: 'e',
        text: 'Replicate the DynamoDB table into two additional Regions using DynamoDB Global Tables.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'DynamoDB Warm Throughput lets you pre-warm an On-Demand or Provisioned table to a declared RPS baseline before a massive instantaneous spike, avoiding partition-splitting delays. DynamoDB Accelerator (DAX) provides an API-compatible in-memory write-through cache delivering microsecond read latency for hot keys.',
      optionBreakdown: {
        a: 'Correct. Pre-setting Warm Throughput pre-scales DynamoDB partitions before an instant 100x+ surge.',
        b: 'Correct. DAX absorbs repeated hot-key reads in memory at microsecond latency with zero application API rewrite.',
        c: 'Incorrect. Scaling a GSI alone does not pre-warm the base table partitions, and neither provides microsecond in-memory caching.',
        d: 'Incorrect. Target-tracking auto scaling reacts over several minutes and cannot scale from 100 RCU to 120,000 RPS for an instantaneous surge.',
        e: 'Incorrect. Global Tables replicate writes across Regions for disaster recovery or geo-locality, not microsecond caching or single-Region burst pre-warming.',
      },
      examClues: [
        'Instantaneous surge from 100 to 120,000 RPS',
        'Repeatedly reading 500 hot items at microsecond latency',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Use DynamoDB Warm Throughput to pre-warm partitions ahead of massive sudden traffic spikes, and DynamoDB Accelerator (DAX) when read-heavy workloads need microsecond latency without rewriting DynamoDB SDK calls.',
    },
    source: 'verified',
  },
  {
    id: 'd3-06',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Zero-ETL', 'Amazon Aurora', 'Amazon Redshift'],
    scenario:
      'A retail analytics team needs near-real-time SQL reporting in Amazon Redshift on transactional order data written to Amazon Aurora MySQL—with changes available in Redshift within seconds and zero Spark, Glue ETL jobs, or S3 staging pipelines to build or maintain. What AWS capability should they configure?',
    options: [
      {
        id: 'a',
        text: 'Create an Amazon Aurora MySQL zero-ETL integration with Amazon Redshift.',
      },
      {
        id: 'b',
        text: 'Schedule an hourly AWS Glue PySpark job exporting Aurora snapshots to S3 and running Redshift COPY.',
      },
      {
        id: 'c',
        text: 'Query the Aurora writer endpoint directly from Redshift using federated queries on each dashboard load.',
      },
      {
        id: 'd',
        text: 'Configure AWS DMS with continuous CDC tasks writing Parquet files to Amazon S3 for Redshift Spectrum.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Zero-ETL integrations (supporting Aurora, RDS, and DynamoDB into Amazon Redshift or SageMaker Lakehouse) automatically replicate transactional inserts/updates/deletes into Redshift within seconds with no custom ETL code or intermediate S3 pipelines.',
      optionBreakdown: {
        a: 'Correct. Aurora zero-ETL with Redshift streams transactional changes continuously within seconds and requires zero ETL pipelines.',
        b: 'Incorrect. Hourly Glue jobs have 1-hour latency and add pipeline maintenance overhead.',
        c: 'Incorrect. Federated queries hit the live OLTP Aurora writer for every dashboard query, risking production database contention.',
        d: 'Incorrect. Using AWS DMS with S3 staging requires managing replication instances and S3 ingestion pipelines, violating the zero-pipeline requirement.',
      },
      examClues: [
        'Near-real-time reporting in Redshift on Aurora data within seconds',
        'Zero Spark, Glue ETL jobs, or S3 staging pipelines',
      ],
      serviceTakeaway:
        'When an exam question asks to replicate Aurora, RDS, or DynamoDB data into Redshift within seconds with zero ETL code or operational pipelines, pick Zero-ETL integration.',
    },
    source: 'verified',
  },
  {
    id: 'd3-07',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon EBS io2 Block Express', 'Amazon EBS'],
    scenario:
      'A mission-critical SAP HANA / high-frequency trading database runs on a Nitro-based EC2 instance and requires a single persistent block volume delivering 200,000 sustained IOPS, 4,000 MB/s throughput, and sub-millisecond latency with 99.999% volume durability. Which storage option meets these numbers?',
    options: [
      {
        id: 'a',
        text: 'Attach an Amazon EBS io2 Block Express volume provisioned for 200,000 IOPS.',
      },
      {
        id: 'b',
        text: 'Attach an Amazon EBS gp3 volume configured at its maximum provisioned IOPS and throughput.',
      },
      {
        id: 'c',
        text: 'Mount an Amazon EC2 local NVMe Instance Store volume directly on the Nitro host.',
      },
      {
        id: 'd',
        text: 'Attach an Amazon EBS gp2 volume sized to 16 TiB to maximize baseline IOPS performance.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EBS io2 Block Express delivers up to 256,000 IOPS, 4,000 MB/s throughput, sub-millisecond latency, and 99.999% durability—making it the only persistent EBS volume capable of 200,000 IOPS on a single volume.',
      optionBreakdown: {
        a: 'Correct. io2 Block Express scales up to 256,000 IOPS and 4,000 MB/s with 99.999% persistent durability.',
        b: 'Incorrect. EBS gp3 caps at 16,000 IOPS and 1,000 MB/s per volume with 99.8%–99.9% durability, well short of 200,000 IOPS and 99.999%.',
        c: 'Incorrect. Instance Store is ephemeral (data is lost on instance stop/hardware failure) and violates the persistent volume requirement.',
        d: 'Incorrect. Even a 16 TiB gp2 volume is capped at 16,000 IOPS and 250 MB/s throughput, far below 200,000 IOPS and 4,000 MB/s.',
      },
      examClues: [
        'Persistent block volume',
        '200,000 sustained IOPS and 4,000 MB/s throughput',
        '99.999% durability',
      ],
      serviceTakeaway:
        'Know EBS caps: gp3 maxes at 16,000 IOPS / 1,000 MB/s (99.8–99.9% durability); io2 Block Express scales to 256,000 IOPS / 4,000 MB/s with 99.999% durability; Instance Store is ultra-fast but ephemeral.',
    },
    source: 'verified',
  },
  {
    id: 'd3-08',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon FSx for Lustre', 'Amazon S3'],
    scenario:
      'A genomics research team stores 200 TB of sequencing files in Amazon S3. A Linux HPC cluster running on hundreds of EC2 instances needs to process this dataset over a POSIX-compliant shared file system capable of hundreds of GB/s throughput and sub-millisecond latencies, with results written seamlessly back to S3. Which storage service should they deploy?',
    options: [
      {
        id: 'a',
        text: 'Deploy Amazon FSx for Lustre linked to the S3 bucket using a data repository association.',
      },
      {
        id: 'b',
        text: 'Mount an Amazon EFS file system across all EC2 instances using Elastic Throughput mode.',
      },
      {
        id: 'c',
        text: 'Deploy Amazon FSx for Windows File Server in Multi-AZ mode and mount shares on the Linux nodes.',
      },
      {
        id: 'd',
        text: 'Attach an Amazon EBS io2 Multi-Attach volume across all EC2 compute instances in the cluster.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon FSx for Lustre is built for high-performance computing (HPC) and ML workloads needing sub-millisecond POSIX access at hundreds of GB/s, and natively integrates with Amazon S3 via bidirectional data repository associations.',
      optionBreakdown: {
        a: 'Correct. FSx for Lustre provides HPC-grade POSIX throughput and native S3 synchronization.',
        b: 'Incorrect. Amazon EFS does not natively sync datasets from/to S3 via data repository associations and delivers lower peak throughput than Lustre for HPC.',
        c: 'Incorrect. FSx for Windows File Server targets SMB Windows workloads and lacks native S3 data repository sync and Lustre-scale parallel HPC throughput.',
        d: 'Incorrect. EBS Multi-Attach supports at most 16 Nitro instances in one AZ, lacks a cluster-aware POSIX file system, and does not sync natively with S3.',
      },
      examClues: [
        '200 TB in Amazon S3',
        'Linux HPC cluster needing POSIX shared file system at hundreds of GB/s',
        'Results written seamlessly back to S3',
      ],
      serviceTakeaway:
        'Linux HPC + POSIX + hundreds of GB/s + native S3 integration = Amazon FSx for Lustre.',
    },
    source: 'verified',
  },
  {
    id: 'd3-09',
    domain: 3,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon ElastiCache for Redis / Valkey', 'Amazon CloudFront'],
    scenario:
      'A news portal experiences massive spikes during breaking stories. Its home page serves mostly static HTML/images globally, while personalized user feeds compute expensive SQL joins against an Amazon Aurora PostgreSQL database—pushing Aurora CPU to 95%. Which TWO caching layers should be added to offload both static global traffic and hot database query results?',
    options: [
      {
        id: 'a',
        text: 'Place Amazon CloudFront in front of the origin to cache static assets and home-page responses.',
      },
      {
        id: 'b',
        text: 'Deploy Amazon ElastiCache for Valkey as a cache-aside layer for personalized feed query results.',
      },
      {
        id: 'c',
        text: 'Deploy Amazon DynamoDB Accelerator (DAX) in front of the Aurora PostgreSQL cluster endpoints.',
      },
      {
        id: 'd',
        text: 'Enable Amazon S3 Transfer Acceleration and HTTP caching on the Aurora PostgreSQL writer instance.',
      },
      {
        id: 'e',
        text: 'Create an Amazon API Gateway HTTP API stage cache in front of the Aurora PostgreSQL read replicas.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'CloudFront absorbs global static/edge-cacheable HTTP requests before they ever reach the origin VPC, while ElastiCache (Valkey/Redis) sits inside the VPC to cache expensive relational SQL join outputs at sub-millisecond speed.',
      optionBreakdown: {
        a: 'Correct. CloudFront offloads global static/edge traffic right at AWS edge locations.',
        b: 'Correct. ElastiCache (Valkey/Redis) caches SQL query results, cutting Aurora CPU load dramatically.',
        c: 'Incorrect. DAX only caches Amazon DynamoDB API calls and cannot cache Aurora PostgreSQL SQL queries.',
        d: 'Incorrect. S3 Transfer Acceleration accelerates uploads to S3 buckets and cannot cache Aurora SQL queries.',
        e: 'Incorrect. API Gateway HTTP APIs do not support built-in stage response caching and cannot front raw PostgreSQL connections.',
      },
      examClues: [
        'Static HTML/images served globally',
        'Expensive SQL joins pushing Aurora PostgreSQL CPU to 95%',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Use a two-tier caching mental model on SAA-C03: CloudFront for HTTP/static/edge caching; ElastiCache (Valkey/Redis) for in-VPC database query/session caching; DAX strictly for DynamoDB.',
    },
    source: 'verified',
  },
  {
    id: 'd3-10',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['EC2 Placement Groups', 'Elastic Fabric Adapter (EFA)'],
    scenario:
      'A computational fluid dynamics simulation runs tightly coupled MPI workloads across 32 compute-optimized EC2 instances. Inter-node network latency and packet jitter between instances are bottlenecks, so instances need single-hop 10-gigabit+ non-blocking connectivity and OS-bypass networking. Which EC2 configuration provides the highest inter-node network performance?',
    options: [
      {
        id: 'a',
        text: 'Launch instances in a Cluster Placement Group in one AZ with Elastic Fabric Adapter (EFA) enabled.',
      },
      {
        id: 'b',
        text: 'Launch instances in a Spread Placement Group spanning three Availability Zones with Enhanced Networking.',
      },
      {
        id: 'c',
        text: 'Launch instances in a Partition Placement Group across multiple racks with standard ENA interfaces.',
      },
      {
        id: 'd',
        text: 'Connect instances across two Regions using an AWS Transit Gateway inter-Region peering attachment.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'A Cluster Placement Group packs EC2 instances close together inside a single AZ for low-latency, high-throughput 100+ Gbps networking, and Elastic Fabric Adapter (EFA) provides OS-bypass capabilities tailored for tightly coupled MPI/HPC workloads.',
      optionBreakdown: {
        a: 'Correct. Cluster Placement Group + EFA delivers the lowest latency and highest throughput for tightly coupled MPI jobs.',
        b: 'Incorrect. Spread Placement Groups isolate instances across distinct hardware for availability rather than low-latency packing, and multi-AZ adds latency.',
        c: 'Incorrect. Partition Placement Groups isolate large distributed analytics fleets across racks rather than providing tightly coupled single-hop EFA networking.',
        d: 'Incorrect. Cross-Region Transit Gateway peering introduces tens of milliseconds of WAN latency and does not support OS-bypass EFA.',
      },
      examClues: [
        'Tightly coupled MPI workloads across 32 EC2 instances',
        'Lowest inter-node latency and OS-bypass networking',
      ],
      serviceTakeaway:
        'Know the 3 EC2 Placement Groups: Cluster (single AZ, lowest latency/highest throughput for HPC/MPI + EFA), Partition (rack isolation for large distributed DBs/analytics), Spread (distinct hardware for small critical HA fleets).',
    },
    source: 'verified',
  },
  {
    id: 'd3-11',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Direct Connect', 'AWS Transit Gateway'],
    scenario:
      'A media studio must transfer 60 TB of raw 8K footage daily from an on-premises datacenter to 15 AWS VPCs across two Regions. Their current 1 Gbps internet VPN saturates continuously and introduces unpredictable jitter. They need dedicated, consistent 10 Gbps+ network bandwidth and centralized hub routing across all VPCs. Which network architecture fits best?',
    options: [
      {
        id: 'a',
        text: 'Provision a 10 Gbps+ AWS Direct Connect link with a Direct Connect Gateway and Transit Gateways.',
      },
      {
        id: 'b',
        text: 'Configure 15 parallel AWS Site-to-Site VPN connections with ECMP routing over the public internet.',
      },
      {
        id: 'c',
        text: 'Order daily AWS Snowball Edge Storage Optimized appliances shipped via carrier to the studio.',
      },
      {
        id: 'd',
        text: 'Create full-mesh VPC peering across all 15 VPCs and terminate a 1 Gbps internet VPN on one hub VPC.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Direct Connect provides dedicated private fiber connectivity (10 Gbps / 100 Gbps) bypassing public internet congestion and jitter. Pairing a Direct Connect Gateway with AWS Transit Gateways provides centralized multi-VPC, multi-Region hub routing.',
      optionBreakdown: {
        a: 'Correct. Direct Connect + Direct Connect Gateway + Transit Gateway gives dedicated high bandwidth and clean multi-VPC routing.',
        b: 'Incorrect. Site-to-Site VPN still traverses the congested 1 Gbps public internet link with unpredictable jitter and lacks dedicated 10 Gbps+ private bandwidth.',
        c: 'Incorrect. Physical Snowball shipping takes days per round-trip and cannot meet daily continuous network transfer needs.',
        d: 'Incorrect. VPC peering is non-transitive so on-premises traffic cannot traverse it to other VPCs, and the 1 Gbps internet VPN remains congested.',
      },
      examClues: [
        'Dedicated, consistent 10 Gbps+ bandwidth from on-premises',
        '15 AWS VPCs across two Regions',
      ],
      serviceTakeaway:
        'Use AWS Direct Connect for consistent dedicated private bandwidth (versus VPN over public internet) and pair Direct Connect Gateway with Transit Gateway to reach many VPCs across Regions cleanly.',
    },
    source: 'verified',
  },
  {
    id: 'd3-12',
    domain: 3,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['AWS Lambda Managed Instances', 'Amazon S3'],
    scenario:
      'A video-frame inference service is authored as AWS Lambda functions so developers never manage autoscaling groups or container orchestration. However, each invocation needs high-memory GPU/accelerated compute or specialized EC2 hardware profiles unavailable in standard Lambda, plus predictable warm execution throughput. Which TWO architectural statements apply to AWS Lambda Managed Instances?',
    options: [
      {
        id: 'a',
        text: 'Functions run on AWS-managed EC2 compute while keeping the Lambda programming and invocation model.',
      },
      {
        id: 'b',
        text: 'Teams select specialized EC2 instance families while AWS manages OS patching and capacity scaling.',
      },
      {
        id: 'c',
        text: 'Developers SSH into each underlying EC2 instance to configure systemd workers and poll Amazon SQS manually.',
      },
      {
        id: 'd',
        text: 'Lambda Managed Instances limit function memory strictly to the standard 10 GB single-sandbox allocation.',
      },
      {
        id: 'e',
        text: 'Functions on Lambda Managed Instances can only be triggered by Amazon RDS stored procedures and triggers.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'AWS Lambda Managed Instances bridge serverless simplicity and EC2 hardware flexibility: AWS manages the underlying EC2 capacity, OS, and scaling while allowing functions to leverage specialized EC2 compute profiles and EC2 pricing commitments.',
      optionBreakdown: {
        a: 'Correct. It preserves the serverless Lambda invocation model while running on AWS-managed EC2 compute.',
        b: 'Correct. It unlocks specialized EC2 instance configurations without forcing teams to manage EC2 infrastructure.',
        c: 'Incorrect. AWS manages the EC2 hosts, OS lifecycle, and event-source polling automatically without SSH administration.',
        d: 'Incorrect. Running on specialized EC2 compute overcomes standard single-container resource ceilings.',
        e: 'Incorrect. Standard Lambda event sources and invocation APIs continue to work normally.',
      },
      examClues: [
        'Keep the Lambda programming model without managing ASGs or clusters',
        'Specialized EC2 compute/memory profiles',
        'Choose TWO',
      ],
      serviceTakeaway:
        'AWS Lambda Managed Instances give serverless teams access to specialized EC2 instance types and EC2 Savings Plans/Spot economics while AWS still handles capacity provisioning and OS management.',
    },
    source: 'verified',
  },
  {
    id: 'd3-13',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon EFS Elastic Throughput'],
    scenario:
      'A web content management system runs across ECS Fargate tasks in three Availability Zones and needs a shared POSIX file system. Traffic is highly unpredictable—quiet at night and spiking 30x during product launches—so pre-provisioning fixed MiB/s throughput wastes money or causes throttling. Which EFS mode adapts instantaneously with zero capacity planning?',
    options: [
      {
        id: 'a',
        text: 'Configure the Amazon EFS file system to use Elastic Throughput mode across mount targets.',
      },
      {
        id: 'b',
        text: 'Configure Amazon EFS with Provisioned Throughput fixed at 10 MiB/s across all mount targets.',
      },
      {
        id: 'c',
        text: 'Configure Amazon EFS with Bursting Throughput mode and store 10 GB of active CMS files.',
      },
      {
        id: 'd',
        text: 'Mount an Amazon S3 bucket inside each Fargate task using s3fs-fuse with POSIX file locking.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EFS Elastic Throughput automatically scales throughput up and down instantaneously to match spiky workloads—charging strictly for data read/written without requiring storage-size burst credits or manual Provisioned Throughput tuning.',
      optionBreakdown: {
        a: 'Correct. EFS Elastic Throughput is built for spiky, unpredictable multi-AZ POSIX workloads with zero capacity planning.',
        b: 'Incorrect. Fixed 10 MiB/s Provisioned Throughput will throttle during 30x traffic spikes.',
        c: 'Incorrect. Bursting Throughput ties baseline and burst credits to stored data size, exhausting credits quickly on a small 10 GB file system during 30x spikes.',
        d: 'Incorrect. FUSE wrappers over S3 lack true POSIX locking semantics, degrade under concurrent writes, and are not an EFS throughput mode.',
      },
      examClues: [
        'Shared POSIX file system across 3 AZs on ECS Fargate',
        'Unpredictable 30x traffic spikes',
        'Zero capacity planning',
      ],
      serviceTakeaway:
        'For Amazon EFS throughput modes: Elastic Throughput = spiky/unpredictable workloads (pay per GB transferred); Provisioned Throughput = steady, known high throughput independent of storage size.',
    },
    source: 'verified',
  },
  {
    id: 'd3-14',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Aurora Read Replicas', 'Auto Scaling'],
    scenario:
      'An analytics dashboard issues heavy read queries against an Amazon Aurora PostgreSQL database. During end-of-month close, read latency triples while write transactions remain light. The team wants read capacity to scale out automatically as CPU rises and scale back in when load drops, using a single reader connection string. What should they configure?',
    options: [
      {
        id: 'a',
        text: 'Enable Aurora Auto Scaling for Aurora Replicas and connect the dashboard to the Reader Endpoint.',
      },
      {
        id: 'b',
        text: 'Connect the dashboard to the Aurora Cluster Endpoint and enable Multi-AZ automatic instance failover.',
      },
      {
        id: 'c',
        text: 'Configure an Application Load Balancer in front of Aurora Replicas listening on TCP port 5432.',
      },
      {
        id: 'd',
        text: 'Enable Aurora Storage Auto-Scaling up to 128 TiB and point dashboards to a single fixed replica.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Aurora Auto Scaling automatically adds up to 15 Aurora Replicas based on CPU or connection thresholds and removes them after load drops. The built-in Aurora Reader Endpoint load-balances connections across all available replicas automatically.',
      optionBreakdown: {
        a: 'Correct. Aurora Auto Scaling + Reader Endpoint scales read capacity elastically behind one static DNS name.',
        b: 'Incorrect. The Cluster Endpoint routes solely to the single writer instance, and Multi-AZ failover does not scale out concurrent read capacity.',
        c: 'Incorrect. Application Load Balancers only handle HTTP/HTTPS traffic and cannot load-balance PostgreSQL TCP port 5432 connections.',
        d: 'Incorrect. Aurora cluster storage already auto-scales automatically up to 128 TiB and does not add CPU read capacity or load-balance across dynamically added replicas.',
      },
      examClues: [
        'Heavy read queries while writes remain light',
        'Scale read capacity automatically up and down',
        'Single reader connection string',
      ],
      serviceTakeaway:
        'Use the Aurora Reader Endpoint paired with Aurora Auto Scaling for elastic read scaling (up to 15 replicas), and keep the Cluster Endpoint strictly for writes.',
    },
    source: 'verified',
  },
];

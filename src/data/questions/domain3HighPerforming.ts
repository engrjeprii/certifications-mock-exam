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
        text: 'Store the datasets in Amazon S3 Tables (table buckets) using native Apache Iceberg support with automated table compaction and snapshot management.',
      },
      {
        id: 'b',
        text: 'Move the small Parquet files into S3 Glacier Instant Retrieval with S3 Transfer Acceleration.',
      },
      {
        id: 'c',
        text: 'Attach Amazon EFS in Max I/O mode to Athena to avoid small-file S3 listing overhead.',
      },
      {
        id: 'd',
        text: 'Enable S3 Versioning and S3 Intelligent-Tiering on a standard general-purpose bucket.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Tables is purpose-built cloud storage natively optimized for Apache Iceberg tabular data. It automates continuous small-file compaction, snapshot expiration, and unreferenced file cleanup—delivering up to 3x faster query performance and 10x higher transactions per second with zero custom maintenance pipelines.',
      optionBreakdown: {
        a: 'Correct. S3 Tables natively stores Apache Iceberg tables and automates compaction, snapshot expiration, and cleanup.',
        b: 'Incorrect. Glacier Instant Retrieval does not compact small files or optimize Iceberg metadata; it only changes storage pricing.',
        c: 'Incorrect. Amazon Athena queries object stores via connectors and does not mount EFS as a data lake store.',
        d: 'Incorrect. Standard buckets with Versioning and Intelligent-Tiering do not perform Iceberg small-file compaction.',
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
        text: 'Amazon S3 Vectors using S3 vector buckets and native vector indexes.',
      },
      {
        id: 'b',
        text: 'Amazon S3 Glacier Flexible Retrieval with S3 Select.',
      },
      {
        id: 'c',
        text: 'Amazon ElastiCache for Memcached storing flat JSON embedding files.',
      },
      {
        id: 'd',
        text: 'Amazon RDS for MySQL performing full-table cosine similarity scans.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Vectors brings native vector storage and similarity search directly to S3, supporting up to 2 billion vectors per index with sub-second (~100 ms) query latencies and seamless integration with Amazon Bedrock Knowledge Bases and OpenSearch—without managing always-on vector DB clusters.',
      optionBreakdown: {
        a: 'Correct. S3 Vectors natively stores and queries billions of AI embeddings at ~100 ms latency inside S3.',
        b: 'Incorrect. Glacier Flexible Retrieval requires asynchronous hours-long restores and cannot serve 100 ms vector queries.',
        c: 'Incorrect. Memcached has no native k-NN/ANN vector similarity search indexing and loses data on node failure.',
        d: 'Incorrect. Full-table scans over 500M vectors in RDS MySQL take minutes, not 100 ms.',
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
        text: 'Amazon S3 Express One Zone using an S3 directory bucket co-located in the same Availability Zone.',
      },
      {
        id: 'b',
        text: 'Amazon S3 Standard with S3 Transfer Acceleration enabled.',
      },
      {
        id: 'c',
        text: 'Amazon S3 Standard-Infrequent Access (Standard-IA) with multi-part uploads.',
      },
      {
        id: 'd',
        text: 'Amazon S3 One Zone-IA in a general-purpose bucket.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Express One Zone uses S3 directory buckets pinned to a single Availability Zone to deliver consistent single-digit millisecond data access—up to 10x faster than S3 Standard—ideal for ML training, financial modeling, and HPC co-located with compute in that AZ.',
      optionBreakdown: {
        a: 'Correct. S3 Express One Zone delivers single-digit millisecond latency by storing directory buckets in the same AZ as compute.',
        b: 'Incorrect. S3 Standard averages tens of milliseconds, and Transfer Acceleration only speeds WAN internet uploads via CloudFront edge locations.',
        c: 'Incorrect. Standard-IA has the same latency profile as Standard plus minimum storage duration/retrieval fees, unsuitable for frequent ML checkpoints.',
        d: 'Incorrect. S3 One Zone-IA is an infrequent-access cold tier, not the high-speed S3 Express One Zone directory bucket class.',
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
        text: 'Enable AWS Lambda SnapStart on the published Python function versions.',
      },
      {
        id: 'b',
        text: 'Increase Lambda ephemeral /tmp storage to 10 GB.',
      },
      {
        id: 'c',
        text: 'Move the Lambda function inside a private VPC subnet without NAT.',
      },
      {
        id: 'd',
        text: 'Configure an Amazon SQS queue in front of the synchronous API Gateway call.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda SnapStart (supporting Java, Python, and .NET runtimes) takes a Firecracker microVM memory and disk snapshot after the init phase when a version is published, restoring subsequent cold-start invocations from the cached snapshot in sub-second time without paying for idle Provisioned Concurrency.',
      optionBreakdown: {
        a: 'Correct. Lambda SnapStart supports Python, .NET, and Java to cut init-heavy cold starts from seconds to sub-second without idle compute cost.',
        b: 'Incorrect. Ephemeral /tmp size does not speed up Python module import initialization.',
        c: 'Incorrect. VPC placement has no benefit to cold-start import latency and without NAT/endpoints can break outbound dependencies.',
        d: 'Incorrect. SQS turns a synchronous API into asynchronous messaging rather than fixing Lambda cold-start latency.',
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
        text: 'Pre-configure DynamoDB Warm Throughput on the table ahead of the sale to pre-warm partitions for 120,000 RPS.',
      },
      {
        id: 'b',
        text: 'Deploy Amazon DynamoDB Accelerator (DAX) in front of the table to cache the hot read items in memory with microsecond latency.',
      },
      {
        id: 'c',
        text: 'Switch DynamoDB from On-Demand to Provisioned capacity set to 100 RCU with auto scaling disabled.',
      },
      {
        id: 'd',
        text: 'Place Amazon CloudFront directly in front of the DynamoDB endpoint URL.',
      },
      {
        id: 'e',
        text: 'Convert all GetItem calls into full-table Scan operations with parallel segments.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'DynamoDB Warm Throughput lets you pre-warm an On-Demand or Provisioned table to a declared RPS baseline before a massive instantaneous spike, avoiding partition-splitting delays. DynamoDB Accelerator (DAX) provides an API-compatible in-memory write-through cache delivering microsecond read latency for hot keys.',
      optionBreakdown: {
        a: 'Correct. Pre-setting Warm Throughput pre-scales DynamoDB partitions before an instant 100x+ surge.',
        b: 'Correct. DAX absorbs repeated hot-key reads in memory at microsecond latency with zero application API rewrite.',
        c: 'Incorrect. Fixed 100 RCU guarantees immediate throttling at 120,000 RPS.',
        d: 'Incorrect. CloudFront cannot front DynamoDB AWS SDK APIs with SigV4 per-item caching directly like DAX.',
        e: 'Incorrect. Parallel Scans consume massive RCUs across the whole table instead of efficiently caching 500 hot items.',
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
        text: 'Configure an Amazon Aurora zero-ETL integration with Amazon Redshift.',
      },
      {
        id: 'b',
        text: 'Schedule an hourly AWS Glue PySpark job exporting Aurora snapshots to S3 and running Redshift COPY.',
      },
      {
        id: 'c',
        text: 'Point Amazon Redshift directly at the Aurora writer endpoint using federated queries for every dashboard refresh.',
      },
      {
        id: 'd',
        text: 'Use Amazon DMS with full-load-only mode triggered once per night.',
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
        d: 'Incorrect. Nightly full loads have 24-hour latency and still require managing DMS replication instances.',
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
        text: 'Amazon EBS io2 Block Express volume.',
      },
      {
        id: 'b',
        text: 'Amazon EBS gp3 volume scaled to maximum provisioned IOPS.',
      },
      {
        id: 'c',
        text: 'Amazon EC2 NVMe Instance Store volume.',
      },
      {
        id: 'd',
        text: 'Amazon EBS st1 (Throughput Optimized HDD) volume.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EBS io2 Block Express delivers up to 256,000 IOPS, 4,000 MB/s throughput, sub-millisecond latency, and 99.999% durability—making it the only persistent EBS volume capable of 200,000 IOPS on a single volume.',
      optionBreakdown: {
        a: 'Correct. io2 Block Express scales up to 256,000 IOPS and 4,000 MB/s with 99.999% persistent durability.',
        b: 'Incorrect. EBS gp3 caps at 16,000 IOPS and 1,000 MB/s per volume.',
        c: 'Incorrect. Instance Store is ephemeral (data is lost on instance stop/hardware failure) and violates the persistent volume requirement.',
        d: 'Incorrect. st1 is a magnetic HDD volume capped at ~500 IOPS/500 MB/s for sequential throughput, not sub-ms 200k IOPS.',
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
        text: 'Amazon FSx for Lustre linked directly to the Amazon S3 bucket via a data repository association.',
      },
      {
        id: 'b',
        text: 'Amazon EFS Standard with Bursting Throughput mode.',
      },
      {
        id: 'c',
        text: 'Amazon FSx for Windows File Server mounted over SMB.',
      },
      {
        id: 'd',
        text: 'Amazon EBS Multi-Attach gp3 volumes mounted concurrently on all 200 Linux nodes.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon FSx for Lustre is built for high-performance computing (HPC) and ML workloads needing sub-millisecond POSIX access at hundreds of GB/s, and natively integrates with Amazon S3 via bidirectional data repository associations.',
      optionBreakdown: {
        a: 'Correct. FSx for Lustre provides HPC-grade POSIX throughput and native S3 synchronization.',
        b: 'Incorrect. EFS Bursting scales much lower than Lustre for extreme HPC throughput and does not natively sync datasets from/to S3.',
        c: 'Incorrect. FSx for Windows is built for Windows SMB workloads, not Linux HPC POSIX clusters.',
        d: 'Incorrect. EBS Multi-Attach supports only io1/io2 (not gp3), caps at 16 Nitro instances in one AZ, and lacks a cluster-aware filesystem without extra software.',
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
        text: 'Place Amazon CloudFront in front of the origin to cache static assets and cacheable home-page responses at global edge locations.',
      },
      {
        id: 'b',
        text: 'Add Amazon ElastiCache (Valkey or Redis OSS) as a lazy-loading/cache-aside layer in front of Aurora for personalized feed query results.',
      },
      {
        id: 'c',
        text: 'Add Amazon DynamoDB Accelerator (DAX) directly in front of Aurora PostgreSQL.',
      },
      {
        id: 'd',
        text: 'Enable S3 Transfer Acceleration on the Aurora cluster endpoint.',
      },
      {
        id: 'e',
        text: 'Replace the ALB with a Network Load Balancer to cache SQL query outputs.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'CloudFront absorbs global static/edge-cacheable HTTP requests before they ever reach the origin VPC, while ElastiCache (Valkey/Redis) sits inside the VPC to cache expensive relational SQL join outputs at sub-millisecond speed.',
      optionBreakdown: {
        a: 'Correct. CloudFront offloads global static/edge traffic right at AWS edge locations.',
        b: 'Correct. ElastiCache (Valkey/Redis) caches SQL query results, cutting Aurora CPU load dramatically.',
        c: 'Incorrect. DAX only caches Amazon DynamoDB API calls, not Aurora PostgreSQL SQL queries.',
        d: 'Incorrect. S3 Transfer Acceleration only applies to S3 buckets, not Aurora endpoints.',
        e: 'Incorrect. Network Load Balancers forward TCP/UDP packets and perform no response caching.',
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
        text: 'Launch the instances in a Cluster Placement Group inside a single Availability Zone with Elastic Fabric Adapter (EFA) enabled.',
      },
      {
        id: 'b',
        text: 'Launch the instances in a Spread Placement Group spanning three Availability Zones.',
      },
      {
        id: 'c',
        text: 'Launch the instances in a Partition Placement Group with Enhanced Networking disabled.',
      },
      {
        id: 'd',
        text: 'Connect the instances across two VPCs via AWS Site-to-Site VPN.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'A Cluster Placement Group packs EC2 instances close together inside a single AZ for low-latency, high-throughput 100+ Gbps networking, and Elastic Fabric Adapter (EFA) provides OS-bypass capabilities tailored for tightly coupled MPI/HPC workloads.',
      optionBreakdown: {
        a: 'Correct. Cluster Placement Group + EFA delivers the lowest latency and highest throughput for tightly coupled MPI jobs.',
        b: 'Incorrect. Spread Placement Groups isolate instances across distinct hardware racks (max 7 per AZ) for high availability, increasing network distance.',
        c: 'Incorrect. Partition Placement Groups isolate large distributed Hadoop/Cassandra/Kafka topologies across racks, not tightly coupled single-hop MPI.',
        d: 'Incorrect. Site-to-Site VPN adds IPsec encryption overhead and much higher latency.',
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
        text: 'Provision an AWS Direct Connect 10 Gbps+ dedicated connection with a Direct Connect Gateway connected to AWS Transit Gateways.',
      },
      {
        id: 'b',
        text: 'Create 15 parallel AWS Site-to-Site VPN connections over the public internet.',
      },
      {
        id: 'c',
        text: 'Order an AWS Snowball Edge appliance every morning for daily 60 TB transfers.',
      },
      {
        id: 'd',
        text: 'Deploy an S3 VPC Gateway Endpoint inside the on-premises router.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Direct Connect provides dedicated private fiber connectivity (10 Gbps / 100 Gbps) bypassing public internet congestion and jitter. Pairing a Direct Connect Gateway with AWS Transit Gateways provides centralized multi-VPC, multi-Region hub routing.',
      optionBreakdown: {
        a: 'Correct. Direct Connect + Direct Connect Gateway + Transit Gateway gives dedicated high bandwidth and clean multi-VPC routing.',
        b: 'Incorrect. Site-to-Site VPN still traverses the congested 1 Gbps public internet link with unpredictable jitter.',
        c: 'Incorrect. Physical Snowball shipping takes days per round-trip and cannot meet daily continuous network transfer needs.',
        d: 'Incorrect. S3 VPC Gateway Endpoints exist only inside an AWS VPC, not on-premises routers.',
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
        text: 'Lambda Managed Instances run Lambda functions on AWS-managed EC2 compute infrastructure while retaining the Lambda programming and invocation model.',
      },
      {
        id: 'b',
        text: 'Teams can choose specialized EC2 instance families (such as memory-optimized or accelerator-backed compute) without managing OS patching or cluster scaling.',
      },
      {
        id: 'c',
        text: 'Developers must manually SSH into each EC2 host to install systemd daemons and poll SQS.',
      },
      {
        id: 'd',
        text: 'Lambda Managed Instances restricts memory strictly to the legacy 10 GB standard Lambda ceiling.',
      },
      {
        id: 'e',
        text: 'Lambda Managed Instances can only be invoked via Amazon RDS stored procedures.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'AWS Lambda Managed Instances bridge serverless simplicity and EC2 hardware flexibility: AWS manages the underlying EC2 capacity, OS, and scaling while allowing functions to leverage specialized EC2 compute profiles and EC2 pricing commitments.',
      optionBreakdown: {
        a: 'Correct. It preserves the serverless Lambda invocation model while running on AWS-managed EC2 compute.',
        b: 'Correct. It unlocks specialized EC2 instance configurations without forcing teams to manage EC2 infrastructure.',
        c: 'Incorrect. AWS manages the EC2 hosts, OS lifecycle, and scaling automatically.',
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
        text: 'Amazon EFS with Elastic Throughput mode.',
      },
      {
        id: 'b',
        text: 'Amazon EFS with Provisioned Throughput fixed at 10 MiB/s.',
      },
      {
        id: 'c',
        text: 'Amazon EBS gp3 attached via EFS mount targets.',
      },
      {
        id: 'd',
        text: 'Amazon S3 mounted via s3fs-fuse for concurrent POSIX file locking.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EFS Elastic Throughput automatically scales throughput up and down instantaneously to match spiky workloads—charging strictly for data read/written without requiring storage-size burst credits or manual Provisioned Throughput tuning.',
      optionBreakdown: {
        a: 'Correct. EFS Elastic Throughput is built for spiky, unpredictable multi-AZ POSIX workloads with zero capacity planning.',
        b: 'Incorrect. Fixed 10 MiB/s Provisioned Throughput will throttle during 30x traffic spikes.',
        c: 'Incorrect. EBS volumes cannot be attached via EFS mount targets or shared across 3 AZs simultaneously.',
        d: 'Incorrect. FUSE wrappers over S3 lack true POSIX locking semantics and degrade under concurrent writes.',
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
        text: 'Enable Aurora Auto Scaling to dynamically add/remove Aurora Replicas and point the dashboard to the Aurora Reader Endpoint.',
      },
      {
        id: 'b',
        text: 'Point the dashboard to the Aurora Cluster (Writer) Endpoint and enable Multi-AZ failover.',
      },
      {
        id: 'c',
        text: 'Increase the storage size of the Aurora cluster volume manually before month-end.',
      },
      {
        id: 'd',
        text: 'Deploy an Application Load Balancer in front of Aurora Replicas on port 5432.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Aurora Auto Scaling automatically adds up to 15 Aurora Replicas based on CPU or connection thresholds and removes them after load drops. The built-in Aurora Reader Endpoint load-balances connections across all available replicas automatically.',
      optionBreakdown: {
        a: 'Correct. Aurora Auto Scaling + Reader Endpoint scales read capacity elastically behind one static DNS name.',
        b: 'Incorrect. The Cluster Endpoint always points solely to the single writer instance.',
        c: 'Incorrect. Aurora cluster storage already auto-scales automatically up to 128 TiB and does not add read CPU capacity.',
        d: 'Incorrect. ALBs only handle HTTP/HTTPS traffic and cannot load-balance PostgreSQL port 5432 traffic.',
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

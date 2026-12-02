import type { Question } from '../../types/question';

export const DOMAIN_3_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'd3-15',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon S3 Metadata', 'Amazon S3 Tables'],
    scenario:
      'A media analytics team manages 8 billion objects inside a general-purpose S3 bucket and needs analysts to discover specific video clips by resolution, codec tags, and upload date within seconds using SQL—without waiting 24 hours for S3 Inventory reports or maintaining custom Lambda-to-OpenSearch indexing pipelines. Which S3 capability enables fast SQL discovery?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon S3 Metadata on the bucket and query the Iceberg metadata table using Amazon Athena.',
      },
      {
        id: 'b',
        text: 'Schedule daily Amazon S3 Inventory exports in Parquet format and query them using Amazon Athena.',
      },
      {
        id: 'c',
        text: 'Invoke recursive s3:ListObjectsV2 and HeadObject API loops across all 8 billion keys per query.',
      },
      {
        id: 'd',
        text: 'Enable S3 Event Notifications to trigger AWS Lambda functions writing object tags to Amazon OpenSearch.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Metadata continuously records object metadata and custom user tags in near-real time into a queryable Apache Iceberg table stored in S3 Tables, letting Athena and Spark locate specific objects across billions of keys in seconds.',
      optionBreakdown: {
        a: 'Correct. S3 Metadata delivers near-real-time SQL queryability over billions of S3 objects via an Iceberg table.',
        b: 'Incorrect. S3 Inventory generates reports on a daily or weekly schedule (up to 24-hour lag), failing the near-real-time SQL discovery requirement.',
        c: 'Incorrect. Scanning 8 billion keys via ListObjectsV2 and HeadObject takes hours or days and incurs massive API request costs.',
        d: 'Incorrect. Building and operating a custom Lambda-to-OpenSearch indexing pipeline violates the requirement to avoid custom indexing pipelines.',
      },
      examClues: [
        '8 billion objects in S3 queried by tags and upload date in seconds via SQL',
        'Without 24-hour S3 Inventory lag or custom Lambda indexing pipelines',
      ],
      serviceTakeaway:
        'Amazon S3 Metadata turns S3 object properties and custom tags into a near-real-time Apache Iceberg metadata table for instant SQL discovery.',
    },
    source: 'verified',
  },
  {
    id: 'd3-16',
    domain: 3,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'S3 Transfer Acceleration', 'Multipart Upload'],
    scenario:
      'Field engineers in Sydney, Tokyo, and São Paulo upload 10 GB drone-mapping video archives over unreliable internet links to a central Amazon S3 bucket in us-east-1. Uploads currently crawl and fail near 8 GB, forcing full restarts from byte zero. Which TWO S3 features maximize upload speed and resiliency?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon S3 Transfer Acceleration and upload using the s3-accelerate endpoint.',
      },
      {
        id: 'b',
        text: 'Configure S3 Multipart Upload with parallel part uploads and per-part failure retries.',
      },
      {
        id: 'c',
        text: 'Send a single unchunked 10 GB PUT Object request over the standard us-east-1 regional endpoint.',
      },
      {
        id: 'd',
        text: 'Route all field uploads through a single regional NAT Gateway deployed inside the us-east-1 VPC.',
      },
      {
        id: 'e',
        text: 'Run Amazon S3 Batch Operations jobs to pull the 10 GB video files from remote field laptops.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'S3 Transfer Acceleration routes long-distance WAN uploads through the nearest CloudFront edge location over the optimized AWS backbone to us-east-1. S3 Multipart Upload is required for objects >5 GB and parallelizes parts while allowing isolated retries of failed chunks.',
      optionBreakdown: {
        a: 'Correct. S3 Transfer Acceleration speeds up long-distance cross-continent uploads via CloudFront edge PoPs.',
        b: 'Correct. Multipart Upload parallelizes large transfers and retries only failed parts (required past 5 GB).',
        c: 'Incorrect. Single-PUT S3 uploads are strictly capped at 5 GB and fail completely on a 10 GB file.',
        d: 'Incorrect. A regional NAT Gateway handles outbound VPC traffic and does not accelerate or resume remote internet uploads from field laptops.',
        e: 'Incorrect. S3 Batch Operations performs bulk actions on objects already stored inside S3, not client-side ingestion from field laptops.',
      },
      examClues: [
        '10 GB files uploaded globally from Sydney, Tokyo, and São Paulo to us-east-1',
        'Unreliable internet links failing near 8 GB',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Remember S3 upload rules: max single PUT = 5 GB (max object = 5 TB); AWS recommends Multipart Upload past 100 MB (required >5 GB); pair with S3 Transfer Acceleration for global long-haul uploads.',
    },
    source: 'verified',
  },
  {
    id: 'd3-17',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'Byte-Range Fetches'],
    scenario:
      'A high-throughput analytics worker running on a C7g EC2 instance needs to download a 50 GB uncompressed genomics archive from Amazon S3 as quickly as possible—or read just a 50 MB footer slice inside the file—without waiting for a single sequential TCP stream. What S3 technique maximizes download speed?',
    options: [
      {
        id: 'a',
        text: 'Use Amazon S3 Byte-Range Fetches with parallel HTTP Range requests across concurrent threads.',
      },
      {
        id: 'b',
        text: 'Enable Amazon S3 Transfer Acceleration and download the 50 GB object over a single TCP stream.',
      },
      {
        id: 'c',
        text: 'Enable S3 Multipart Upload on download requests so Amazon S3 splits the 50 GB object into 1 GB files.',
      },
      {
        id: 'd',
        text: 'Transition the archive to S3 Glacier Instant Retrieval and read the 50 MB slice with S3 Select.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'S3 Byte-Range Fetches use standard HTTP `Range` headers so clients can download independent byte ranges of a single large S3 object concurrently across many threads (multiplying aggregate throughput) or retrieve only a specific header/footer slice.',
      optionBreakdown: {
        a: 'Correct. Byte-Range Fetches parallelize large object downloads and enable partial range reads.',
        b: 'Incorrect. A single sequential TCP stream hits single-stream throughput limits, and Transfer Acceleration targets WAN internet transfers rather than in-Region EC2.',
        c: 'Incorrect. Multipart Upload applies to uploading objects into S3, not splitting an existing object into parallel downloads.',
        d: 'Incorrect. S3 Glacier Instant Retrieval does not improve parallel single-object download throughput, and S3 Select targets structured CSV/JSON/Parquet records.',
      },
      examClues: [
        'Download 50 GB file quickly or read a 50 MB slice',
        'Avoid waiting for a single sequential TCP stream',
      ],
      serviceTakeaway:
        'Multipart Upload parallelizes large S3 uploads; Byte-Range Fetches (HTTP Range header) parallelize large S3 downloads and read partial object slices.',
    },
    source: 'verified',
  },
  {
    id: 'd3-18',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon ElastiCache Serverless', 'Amazon ElastiCache for Valkey'],
    scenario:
      'A viral mobile app experiences sudden 50x spikes in session-store reads whenever push notifications fire. Previously, provisioning fixed ElastiCache shard counts forced engineers to guess memory/CPU headroom and manually reshard under load. They need a Valkey/Redis-compatible cache that scales memory and request throughput instantaneously with zero node or shard management. What fits?',
    options: [
      {
        id: 'a',
        text: 'Provision an Amazon ElastiCache Serverless cache configured with the Valkey or Redis OSS engine.',
      },
      {
        id: 'b',
        text: 'Deploy a self-managed Valkey cluster on Amazon EC2 instances behind a Network Load Balancer.',
      },
      {
        id: 'c',
        text: 'Provision a multi-shard Amazon ElastiCache for Memcached cluster with fixed cache node types.',
      },
      {
        id: 'd',
        text: 'Use an Amazon RDS for PostgreSQL Single-AZ instance scaled to a larger memory-optimized class.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon ElastiCache Serverless (supporting Valkey and Redis OSS) removes node/shard capacity planning and scales data storage and compute instantaneously across AZs in seconds to absorb sudden 50x traffic spikes.',
      optionBreakdown: {
        a: 'Correct. ElastiCache Serverless automatically scales memory and throughput with zero shard or node sizing.',
        b: 'Incorrect. Self-managed Valkey on EC2 requires manual shard sizing, OS patching, and resharding rather than zero node management.',
        c: 'Incorrect. Provisioned Memcached clusters require manual node sizing and lack Valkey/Redis compatibility and serverless auto-scaling.',
        d: 'Incorrect. Disk-backed Single-AZ RDS cannot deliver sub-millisecond in-memory caching or instantaneous serverless scaling at 50x spike speed.',
      },
      examClues: [
        'Sudden 50x spikes in session-store reads',
        'Zero node or shard management with Valkey/Redis compatibility',
      ],
      serviceTakeaway:
        'Choose Amazon ElastiCache Serverless (for Valkey) when workloads have unpredictable spikes and teams want sub-millisecond caching with zero shard/node planning.',
    },
    source: 'verified',
  },
  {
    id: 'd3-19',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon MemoryDB'],
    scenario:
      'A trading platform wants an in-memory primary database compatible with Redis/Valkey clients that delivers microsecond reads and single-digit millisecond writes—but unlike a traditional cache, every committed write must be durably persisted to a Multi-AZ transactional log so zero committed data is lost even if an entire node or AZ fails. Which database fits?',
    options: [
      {
        id: 'a',
        text: 'Deploy a Multi-AZ Amazon MemoryDB cluster configured with Redis or Valkey compatibility.',
      },
      {
        id: 'b',
        text: 'Deploy Amazon ElastiCache for Memcached across multiple Availability Zones.',
      },
      {
        id: 'c',
        text: 'Deploy Amazon ElastiCache for Redis OSS with Multi-AZ enabled and daily RDB snapshots only.',
      },
      {
        id: 'd',
        text: 'Store trading state in an Amazon S3 Express One Zone directory bucket using Redis client adapters.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon MemoryDB is a Redis/Valkey-compatible durable in-memory primary database that persists every write synchronously to a Multi-AZ distributed transactional log before acknowledging—combining microsecond in-memory speed with primary-database durability.',
      optionBreakdown: {
        a: 'Correct. MemoryDB pairs Redis/Valkey in-memory speed with Multi-AZ transactional-log durability.',
        b: 'Incorrect. Memcached is an ephemeral cache with no persistence or Multi-AZ transactional durability.',
        c: 'Incorrect. Asynchronous replication and daily RDB snapshots in ElastiCache can still lose recent writes on node or AZ failure, unlike MemoryDB’s transactional log.',
        d: 'Incorrect. S3 Express One Zone is single-AZ object storage speaking S3 HTTP APIs, not a Multi-AZ Redis/Valkey-compatible primary database.',
      },
      examClues: [
        'Redis/Valkey-compatible primary database with microsecond reads',
        'Zero committed data loss via Multi-AZ transactional log',
      ],
      serviceTakeaway:
        'ElastiCache = high-speed cache (can lose unbacked cache entries); Amazon MemoryDB = durable Redis/Valkey-compatible primary database backed by a Multi-AZ transactional log.',
    },
    source: 'verified',
  },
  {
    id: 'd3-20',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Neptune'],
    scenario:
      'A fintech fraud-detection team analyzes deeply connected networks of bank accounts, shared devices, IP addresses, and transfers—running real-time 5-hop relationship traversals in milliseconds to flag ring fraud. Relational SQL JOINs across 5 hops time out under load. Which purpose-built AWS database should they adopt?',
    options: [
      {
        id: 'a',
        text: 'Deploy an Amazon Neptune graph database queried with Apache TinkerPop Gremlin or openCypher.',
      },
      {
        id: 'b',
        text: 'Use Amazon Redshift RA3 performing 5-way relational self-joins for each live transaction.',
      },
      {
        id: 'c',
        text: 'Query Apache Iceberg tables in Amazon S3 Tables using Amazon Athena federated SQL joins.',
      },
      {
        id: 'd',
        text: 'Store account adjacency lists as unindexed JSON attributes inside an Amazon DynamoDB table.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Neptune is a fully managed graph database optimized for storing billions of relationships and traversing multi-hop graphs (social networks, fraud rings, knowledge graphs, recommendation engines) in milliseconds using Gremlin, openCypher, or SPARQL.',
      optionBreakdown: {
        a: 'Correct. Neptune is purpose-built for fast multi-hop relationship traversals such as fraud rings.',
        b: 'Incorrect. Redshift OLAP self-joins take seconds/minutes and are not built for real-time millisecond 5-hop graph traversals.',
        c: 'Incorrect. S3 Tables and Athena are built for analytical batch SQL scans, not real-time millisecond 5-hop graph traversals.',
        d: 'Incorrect. Traversing 5 hops across unindexed JSON items in DynamoDB requires multiple sequential round trips rather than single-query graph traversal.',
      },
      examClues: [
        'Deeply connected networks of accounts, devices, and transfers',
        'Real-time 5-hop relationship traversals for fraud detection',
      ],
      serviceTakeaway:
        'Match AWS purpose-built databases: Neptune = graph/multi-hop relationships (fraud, social, recommendations); DocumentDB = MongoDB JSON documents; DynamoDB = key-value/wide-column.',
    },
    source: 'verified',
  },
  {
    id: 'd3-21',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon DocumentDB'],
    scenario:
      'A retail company is migrating an existing product-catalog application running on self-managed MongoDB clusters into AWS. Developers rely on nested flexible JSON documents, MongoDB aggregation pipelines, and existing Mongoose/MongoDB drivers without rewriting application queries, while wanting Multi-AZ storage separation and read replicas. Which service fits?',
    options: [
      {
        id: 'a',
        text: 'Migrate the MongoDB collections to an Amazon DocumentDB cluster with read replicas.',
      },
      {
        id: 'b',
        text: 'Migrate to Amazon Aurora PostgreSQL with normalized relational tables and JSONB columns.',
      },
      {
        id: 'c',
        text: 'Migrate the JSON documents to Amazon DynamoDB and rewrite queries using PartiQL.',
      },
      {
        id: 'd',
        text: 'Deploy Amazon Neptune using SPARQL RDF triples to store nested catalog product documents.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon DocumentDB is a managed, MongoDB-compatible JSON document database built on a distributed Aurora-style storage architecture supporting read replicas, Multi-AZ durability, and existing MongoDB drivers and aggregation pipelines.',
      optionBreakdown: {
        a: 'Correct. Amazon DocumentDB provides managed MongoDB driver and query compatibility with high availability.',
        b: 'Incorrect. Aurora PostgreSQL does not speak the MongoDB wire protocol and requires rewriting Mongoose/MongoDB queries and aggregation pipelines.',
        c: 'Incorrect. DynamoDB lacks MongoDB wire-protocol driver compatibility and MongoDB aggregation pipelines, requiring full query rewrites.',
        d: 'Incorrect. Neptune is a graph database speaking Gremlin/openCypher/SPARQL, not MongoDB.',
      },
      examClues: [
        'Migrating existing MongoDB clusters preserving Mongoose/MongoDB drivers',
        'Nested flexible JSON documents and aggregation pipelines',
      ],
      serviceTakeaway:
        'Amazon DocumentDB is the managed drop-in target for existing MongoDB workloads requiring Multi-AZ scaling without rewriting drivers.',
    },
    source: 'verified',
  },
  {
    id: 'd3-22',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon DynamoDB'],
    scenario:
      'An order table in Amazon DynamoDB uses orderId as its partition key, already holds 500 GB of data, and is already live in production. Customer support now needs a fast query pattern to look up all orders by customerEmail sorted by createdAt—without scanning the whole table or recreating the live production table. What DynamoDB index should be added?',
    options: [
      {
        id: 'a',
        text: 'Add a Global Secondary Index with customerEmail as partition key and createdAt as sort key.',
      },
      {
        id: 'b',
        text: 'Add a Local Secondary Index with customerEmail as partition key on the live production table.',
      },
      {
        id: 'c',
        text: 'Run a parallel DynamoDB Scan operation with a FilterExpression matching customerEmail.',
      },
      {
        id: 'd',
        text: 'Deploy Amazon DynamoDB Accelerator (DAX) to automatically index customerEmail queries.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'A DynamoDB Global Secondary Index (GSI) can be created or deleted on an existing live table at any time, uses a completely different partition key (`customerEmail`) and sort key (`createdAt`), and avoids full-table Scans.',
      optionBreakdown: {
        a: 'Correct. GSIs can be added online to existing tables and allow an alternate partition key (`customerEmail`).',
        b: 'Incorrect. Local Secondary Indexes (LSIs) MUST share the base table’s partition key (`orderId`), can ONLY be defined at table creation time, and limit item collections to 10 GB.',
        c: 'Incorrect. Scan + FilterExpression still reads every single item across 500 GB, making queries slow and RCU-expensive.',
        d: 'Incorrect. DAX caches GetItem/Query results; it does not create alternate query indexes.',
      },
      examClues: [
        'Existing live 500 GB DynamoDB table (orderId partition key)',
        'Fast query by alternate attribute customerEmail without recreating table',
      ],
      serviceTakeaway:
        'DynamoDB GSI vs LSI: GSI = alternate partition key, add/delete anytime, eventual consistency; LSI = same partition key as base table, creation-time only, 10 GB per partition limit, supports strong consistency.',
    },
    source: 'verified',
  },
  {
    id: 'd3-23',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon OpenSearch Serverless', 'Amazon OpenSearch Service'],
    scenario:
      'A log-search and analytics team has bursty engineering traffic: heavy query bursts during incidents and almost zero queries overnight. Managing shard sizing, JVM heap tuning, and dedicated master nodes on self-managed OpenSearch clusters causes frequent bottlenecks. Which OpenSearch option eliminates cluster/shard management and scales compute automatically for bursts?',
    options: [
      {
        id: 'a',
        text: 'Deploy an Amazon OpenSearch Serverless collection with separate indexing and search OCUs.',
      },
      {
        id: 'b',
        text: 'Deploy provisioned Amazon OpenSearch Service with three dedicated c6i.large master nodes.',
      },
      {
        id: 'c',
        text: 'Enable UltraWarm and cold storage tiers on an existing provisioned OpenSearch Service domain.',
      },
      {
        id: 'd',
        text: 'Store uncompressed logs in Amazon RDS for PostgreSQL Multi-AZ and run wildcard LIKE queries.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon OpenSearch Serverless decouples compute from S3-backed storage and scales OpenSearch Compute Units (OCUs) automatically for ingestion and search—eliminating shard planning, JVM tuning, and manual cluster sizing.',
      optionBreakdown: {
        a: 'Correct. OpenSearch Serverless handles shard sizing and auto-scaling OCUs automatically for spiky search/vector workloads.',
        b: 'Incorrect. Provisioned clusters require manual shard counts, master nodes, and capacity planning.',
        c: 'Incorrect. UltraWarm and cold storage optimize historical log cost on provisioned domains, which still require manual shard sizing, JVM tuning, and master nodes.',
        d: 'Incorrect. Leading-wildcard LIKE scans in RDS perform terribly on large log volumes, and RDS is not an OpenSearch service option.',
      },
      examClues: [
        'Bursty incident query traffic with quiet nights',
        'Eliminate shard sizing, JVM tuning, and dedicated master node management',
      ],
      serviceTakeaway:
        'Choose Amazon OpenSearch Serverless when teams want full-text/vector search and log analytics without sizing shards or managing cluster nodes.',
    },
    source: 'verified',
  },
  {
    id: 'd3-24',
    domain: 3,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon API Gateway'],
    scenario:
      'A backend team exposes a public serverless API on Amazon API Gateway in front of AWS Lambda. They want to achieve the lowest possible API Gateway overhead latency and ~70% lower per-million-request pricing for standard JWT-authenticated Lambda endpoints, while keeping a separate legacy endpoint that caches repeated catalog GET responses inside API Gateway for 5 minutes. Which TWO API Gateway configurations apply?',
    options: [
      {
        id: 'a',
        text: 'Configure an API Gateway HTTP API with native JWT authorizers for the Lambda endpoints.',
      },
      {
        id: 'b',
        text: 'Use an API Gateway REST API with 300-second stage caching for the catalog GET endpoint.',
      },
      {
        id: 'c',
        text: 'Enable built-in API Gateway stage response caching directly inside the HTTP API stage settings.',
      },
      {
        id: 'd',
        text: 'Attach AWS WAF directly to the API Gateway HTTP API to cache repeated catalog GET responses.',
      },
      {
        id: 'e',
        text: 'Lower the Lambda memory allocation to 128 MB to reduce API Gateway TLS handshake overhead.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'API Gateway HTTP APIs provide lower latency and ~70% lower cost than REST APIs and natively include JWT/OIDC authorizers. However, built-in API stage caching (along with usage plans, WAF direct attachment, and request/response VTL mapping) is only supported in API Gateway REST APIs.',
      optionBreakdown: {
        a: 'Correct. HTTP APIs deliver lower latency and cost with built-in JWT authorizers for Lambda proxies.',
        b: 'Correct. Built-in stage response caching is a REST API feature (not available on HTTP APIs).',
        c: 'Incorrect. API Gateway HTTP APIs do not have built-in stage response caching.',
        d: 'Incorrect. AWS WAF filters malicious HTTP traffic and cannot be attached directly to HTTP APIs or cache backend GET responses.',
        e: 'Incorrect. Lambda memory does not speed up API Gateway edge TLS termination, and 128 MB gives minimal Lambda CPU.',
      },
      examClues: [
        'Lowest latency + ~70% lower price for JWT-authenticated Lambda endpoints',
        'Built-in API Gateway GET response caching for 5 minutes',
        'Choose TWO',
      ],
      serviceTakeaway:
        'API Gateway HTTP API = lower cost, lower latency, native JWT auth; REST API = full feature set (built-in stage caching, usage plans/API keys, AWS WAF direct integration, VTL transforms).',
    },
    source: 'verified',
  },
  {
    id: 'd3-25',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS AppSync', 'Amazon DynamoDB'],
    scenario:
      'A collaborative whiteboard and mobile chat app needs a single managed GraphQL endpoint that joins data across DynamoDB tables and Aurora PostgreSQL, pushes real-time updates over WebSockets to thousands of subscribed mobile clients, and supports offline mobile sync with conflict resolution. Which AWS service provides this?',
    options: [
      {
        id: 'a',
        text: 'Deploy AWS AppSync with DynamoDB and Aurora resolvers plus GraphQL subscriptions.',
      },
      {
        id: 'b',
        text: 'Configure an Amazon API Gateway WebSocket API backed by custom Lambda state resolvers.',
      },
      {
        id: 'c',
        text: 'Host a static client on Amazon S3 Static Website Hosting polling Aurora every 500 ms.',
      },
      {
        id: 'd',
        text: 'Run CloudFront Functions to push stateful WebSocket frames directly from Amazon DynamoDB.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS AppSync is AWS’s fully managed serverless GraphQL service offering direct resolvers for DynamoDB, Aurora, Lambda, and HTTP APIs alongside managed WebSocket real-time subscriptions and offline conflict resolution.',
      optionBreakdown: {
        a: 'Correct. AWS AppSync natively handles GraphQL queries, multi-source resolvers, real-time WebSocket subscriptions, and offline sync.',
        b: 'Incorrect. API Gateway WebSocket APIs do not provide managed GraphQL schemas, multi-source resolvers, or built-in offline mobile sync with conflict resolution.',
        c: 'Incorrect. S3 static websites cannot push real-time WebSocket updates or execute GraphQL resolvers.',
        d: 'Incorrect. CloudFront Functions cannot maintain stateful WebSocket connections or query DynamoDB.',
      },
      examClues: [
        'Managed GraphQL endpoint combining DynamoDB and Aurora',
        'Real-time WebSocket subscriptions and offline mobile sync',
      ],
      serviceTakeaway:
        'Managed GraphQL + real-time WebSocket subscriptions + offline client data sync = AWS AppSync.',
    },
    source: 'verified',
  },
  {
    id: 'd3-26',
    domain: 3,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon CloudFront', 'CloudFront Functions', 'AWS Lambda'],
    scenario:
      'A streaming platform uses Amazon CloudFront and wants to run two kinds of edge customization: (1) lightweight sub-millisecond HTTP header normalization and A/B cookie assignment on every single viewer request at 10 million RPS with minimal cost, and (2) heavier image resizing on cache misses calling external S3 assets taking up to 3 seconds inside Node.js. Which TWO edge runtimes match these two tasks?',
    options: [
      {
        id: 'a',
        text: 'Use CloudFront Functions for viewer-request header normalization and A/B cookie assignment.',
      },
      {
        id: 'b',
        text: 'Use Lambda@Edge on origin-request or origin-response events for the 3-second image resizing.',
      },
      {
        id: 'c',
        text: 'Use CloudFront Functions on the origin-response trigger for the 3-second S3 image resizing.',
      },
      {
        id: 'd',
        text: 'Use Lambda@Edge on every viewer request because CloudFront Functions cannot inspect HTTP headers.',
      },
      {
        id: 'e',
        text: 'Route all global viewer requests to a single-AZ EC2 image-processing fleet behind an ALB.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'CloudFront Functions execute in <1 ms at every CloudFront edge location (1/6th the cost of Lambda@Edge) for viewer-request/response header, URL, and cookie tweaks with no network/filesystem access. Lambda@Edge runs full Node.js/Python up to 5s–30s with AWS SDK/network access for origin-facing work like image processing.',
      optionBreakdown: {
        a: 'Correct. CloudFront Functions handle millions of lightweight viewer-request header/cookie operations at sub-ms latency and minimal cost.',
        b: 'Correct. Lambda@Edge supports full Node.js/Python runtime, network/S3 calls, and multi-second origin-event execution.',
        c: 'Incorrect. CloudFront Functions only support viewer triggers, cap under 1 ms execution time, and have zero network/S3 access.',
        d: 'Incorrect. CloudFront Functions inspect and rewrite viewer HTTP headers/URLs/cookies natively at much lower cost than Lambda@Edge.',
        e: 'Incorrect. Single-AZ EC2 removes global edge execution and adds high cross-continent latency.',
      },
      examClues: [
        'Sub-ms header/cookie tweaks at 10M RPS on every viewer request',
        '3-second Node.js image resizing calling S3 on cache miss',
        'Choose TWO',
      ],
      serviceTakeaway:
        'CloudFront Functions = <1 ms, viewer request/response only, no network/filesystem, cheapest; Lambda@Edge = full Node/Python, network/AWS SDK calls, all 4 CloudFront triggers.',
    },
    source: 'verified',
  },
  {
    id: 'd3-27',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Local Zones', 'Amazon EC2'],
    scenario:
      'A real-time cloud video editing and VFX rendering studio has artists in Los Angeles who require under 10 ms round-trip latency to GPU-accelerated EC2 workstations and FSx storage—closer than the nearest standard AWS Region in Oregon (us-west-2)—while keeping the same VPC, IAM, and AWS APIs without buying on-premises hardware racks. What AWS edge infrastructure fits?',
    options: [
      {
        id: 'a',
        text: 'Deploy the GPU workstations in a Los Angeles AWS Local Zone subnet of the us-west-2 VPC.',
      },
      {
        id: 'b',
        text: 'Install an AWS Outposts 42U hardware rack on-premises inside the Los Angeles studio datacenter.',
      },
      {
        id: 'c',
        text: 'Configure Amazon CloudFront edge locations to stream interactive GPU desktop workstation sessions.',
      },
      {
        id: 'd',
        text: 'Deploy the workstations in an AWS Wavelength Zone inside a 5G carrier network for studio fiber users.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Local Zones place AWS compute, storage, and database services inside major metro areas as seamless VPC subnet extensions of a parent Region, delivering single-digit millisecond latency to metro desktop/gaming/VFX users with zero on-premises hardware purchases.',
      optionBreakdown: {
        a: 'Correct. AWS Local Zones extend your parent Region VPC directly into metro cities like Los Angeles for <10 ms latency.',
        b: 'Incorrect. AWS Outposts requires purchasing and physically hosting AWS hardware racks inside your own datacenter.',
        c: 'Incorrect. CloudFront caches HTTP objects; it does not run interactive GPU EC2 workstations.',
        d: 'Incorrect. AWS Wavelength embeds compute inside telecom 5G mobile carrier towers specifically for 5G cellular devices, not office fiber studios.',
      },
      examClues: [
        'Metro users in Los Angeles needing <10 ms latency to GPU EC2 workstations',
        'Same VPC/IAM without buying on-premises hardware racks',
      ],
      serviceTakeaway:
        'AWS Edge placement options: Local Zones = metro city single-digit ms latency (VFX, gaming, trading); Wavelength = inside 5G carrier networks for mobile devices; Outposts = physical AWS racks in your own datacenter.',
    },
    source: 'verified',
  },
  {
    id: 'd3-28',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon FSx for OpenZFS'],
    scenario:
      'A semiconductor design team needs a Linux NFS file system capable of up to 1,000,000+ IOPS and sub-millisecond latency for EDA build artifacts, plus instantaneous zero-copy snapshots and point-in-time ZFS clones for parallel CI feature branches—without needing Windows SMB or S3 Lustre associations. Which FSx engine matches?',
    options: [
      {
        id: 'a',
        text: 'Provision an Amazon FSx for OpenZFS file system with Linux NFS exports and snapshots.',
      },
      {
        id: 'b',
        text: 'Deploy an Amazon FSx for Windows File Server in Single-AZ mode with shadow copies.',
      },
      {
        id: 'c',
        text: 'Deploy an Amazon EFS One Zone file system configured with Bursting Throughput mode.',
      },
      {
        id: 'd',
        text: 'Mount an Amazon S3 Express One Zone directory bucket over an NFS gateway appliance.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon FSx for OpenZFS is built for extreme Linux NFS performance (sub-millisecond latency, over 1M IOPS, 10+ GB/s) and supports instant ZFS copy-on-write snapshots and clones for fast CI/EDA branching.',
      optionBreakdown: {
        a: 'Correct. FSx for OpenZFS delivers sub-millisecond Linux NFS IOPS plus instant copy-on-write ZFS snapshots and clones.',
        b: 'Incorrect. FSx for Windows uses SMB for Windows clients, not high-IOPS Linux NFS with ZFS clones.',
        c: 'Incorrect. EFS lacks OpenZFS instant copy-on-write clones and does not reach FSx for OpenZFS’s sub-millisecond 1M+ IOPS profile.',
        d: 'Incorrect. S3 Express One Zone is object storage and does not provide native ZFS snapshots or zero-copy CI clones over NFS.',
      },
      examClues: [
        'Linux NFS file system needing >1M IOPS and sub-ms latency',
        'Instantaneous zero-copy snapshots and clones for CI/EDA',
      ],
      serviceTakeaway:
        'Pick the right FSx: Lustre (HPC + S3 sync), OpenZFS (extreme Linux NFS IOPS + instant ZFS clones), Windows File Server (SMB + AD), NetApp ONTAP (multiprotocol NFS+SMB+iSCSI + SnapMirror).',
    },
    source: 'verified',
  },
  {
    id: 'd3-29',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon EBS', 'Amazon EC2'],
    scenario:
      'A PostgreSQL server on EC2 only holds 200 GB of data, yet during peak reporting it needs 12,000 sustained IOPS and 500 MB/s throughput. With legacy gp2 volumes, engineers had to allocate a wasteful 4 TB volume just to get 12,000 IOPS. How can they get 12,000 IOPS and 500 MB/s on a 200 GB volume with no downtime?',
    options: [
      {
        id: 'a',
        text: 'Modify the EBS volume online to gp3 with 200 GB storage, 12,000 IOPS, and 500 MB/s.',
      },
      {
        id: 'b',
        text: 'Keep the existing EBS gp2 volume and resize capacity online from 200 GB to 4 TB.',
      },
      {
        id: 'c',
        text: 'Migrate the PostgreSQL data directory onto an Amazon EBS sc1 Cold HDD volume.',
      },
      {
        id: 'd',
        text: 'Create an Amazon EBS st1 Throughput Optimized HDD volume and attach it alongside gp2.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EBS `gp3` decouples IOPS (up to 16,000) and throughput (up to 1,000 MB/s) from volume size, letting you modify an existing `gp2` volume online with Elastic Volumes to 200 GB / 12,000 IOPS / 500 MB/s without over-provisioning terabytes of unused space.',
      optionBreakdown: {
        a: 'Correct. EBS gp3 provisions IOPS and throughput independently of storage capacity and converts live with Elastic Volumes.',
        b: 'Incorrect. Resizing gp2 to 4 TB wastes 3.8 TB of unnecessary storage charges and caps throughput at 250 MB/s instead of 500 MB/s.',
        c: 'Incorrect. sc1 is low-IOPS cold HDD capped around 250 IOPS, far below 12,000 IOPS.',
        d: 'Incorrect. EBS st1 is magnetic HDD designed for sequential throughput (~500 IOPS max), unsuitable for 12,000 random database IOPS.',
      },
      examClues: [
        '200 GB dataset needing 12,000 IOPS and 500 MB/s',
        'Avoid over-provisioning 4 TB gp2 storage just for IOPS',
      ],
      serviceTakeaway:
        'EBS gp3 includes 3,000 IOPS and 125 MB/s baseline for free and scales IOPS (up to 16,000) and throughput (up to 1,000 MB/s) independently of GB size.',
    },
    source: 'verified',
  },
  {
    id: 'd3-30',
    domain: 3,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon Redshift'],
    scenario:
      'At 09:00 AM every Monday, hundreds of business analysts open BI dashboards simultaneously against an Amazon Redshift cluster, causing read queries to queue up and repeatedly recompute the same multi-table daily revenue aggregations. Which TWO Redshift features eliminate query queuing and speed up recurring dashboard aggregations?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon Redshift Concurrency Scaling on the cluster workload management queue.',
      },
      {
        id: 'b',
        text: 'Create Amazon Redshift Materialized Views with automatic refresh for daily revenue totals.',
      },
      {
        id: 'c',
        text: 'Resize the Redshift cluster to a single dc2.large node with workload management disabled.',
      },
      {
        id: 'd',
        text: 'Disable Amazon Redshift result caching and route dashboard connections through Route 53.',
      },
      {
        id: 'e',
        text: 'Export all Redshift tables nightly to S3 Standard-IA and query them with Amazon S3 Select.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon Redshift Concurrency Scaling automatically spins up transient scaling clusters in seconds to handle hundreds of concurrent BI queries without queuing (and includes up to 1 free hour/day per cluster). Materialized Views store precomputed join/aggregation results and auto-rewrite incoming BI queries to hit them.',
      optionBreakdown: {
        a: 'Correct. Concurrency Scaling absorbs sudden concurrent BI dashboard bursts without query queuing.',
        b: 'Correct. Materialized Views precompute heavy aggregations and accelerate repeated dashboard queries.',
        c: 'Incorrect. Shrinking to one small node and disabling WLM worsens queuing and CPU bottlenecks.',
        d: 'Incorrect. Disabling result caching increases latency and compute load, and Route 53 DNS routing does not scale Redshift compute.',
        e: 'Incorrect. S3 Select filters single objects and cannot replace multi-table BI SQL aggregations or Redshift query concurrency.',
      },
      examClues: [
        'Hundreds of concurrent BI dashboards causing query queuing on Monday morning',
        'Repeatedly recomputing identical daily revenue aggregations',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Redshift performance duo: Concurrency Scaling handles sudden concurrent read bursts; Materialized Views accelerate repeated complex join/aggregation dashboards.',
    },
    source: 'verified',
  },
  {
    id: 'd3-31',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Lambda', 'AWS Graviton'],
    scenario:
      'A Python AWS Lambda image-compression service currently runs with 256 MB of memory on x86_64 and takes 4,800 ms per invocation. The team wants faster execution without rewriting the application to another language or splitting it across multiple functions. What tuning yields substantially faster CPU execution and often lowers total invocation cost?',
    options: [
      {
        id: 'a',
        text: 'Increase Lambda memory to 1,769 MB and switch the runtime architecture to arm64.',
      },
      {
        id: 'b',
        text: 'Decrease Lambda memory to 128 MB and increase the function timeout to 15 minutes.',
      },
      {
        id: 'c',
        text: 'Increase ephemeral /tmp storage to 10 GB while keeping 256 MB memory on x86_64.',
      },
      {
        id: 'd',
        text: 'Enable AWS Lambda SnapStart on the 256 MB x86_64 function without changing memory.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'In AWS Lambda, CPU power and network bandwidth scale linearly with configured memory (reaching 1 full vCPU at 1,769 MB). Doubling/quadrupling memory often cuts CPU-bound duration by 3–4x, making execution much faster at equal or lower GB-second cost—and `arm64` (Graviton2) gives another ~20% price-performance boost.',
      optionBreakdown: {
        a: 'Correct. Raising Lambda memory allocates proportionally more CPU, and arm64 Graviton2 improves performance and lowers per-ms rates.',
        b: 'Incorrect. 128 MB throttles CPU share further and stretches execution time, while timeout only changes the abort limit.',
        c: 'Incorrect. Ephemeral /tmp storage does not increase vCPU allocation.',
        d: 'Incorrect. Lambda SnapStart accelerates cold-start initialization only and does not speed up CPU-bound image compression.',
      },
      examClues: [
        'CPU-bound Python Lambda at 256 MB taking 4,800 ms',
        'Faster execution without rewriting code',
      ],
      serviceTakeaway:
        'Lambda CPU scales linearly with memory (1,769 MB = 1 vCPU). For CPU-bound functions, higher memory + arm64 Graviton2 reduces latency and often lowers total bill.',
    },
    source: 'verified',
  },
  {
    id: 'd3-32',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon EMR', 'Amazon S3'],
    scenario:
      'A data science team runs sporadic, bursty Apache Spark and Hive jobs over S3 datasets—sometimes submitting 15 parallel jobs per hour and sitting completely idle for the next 8 hours. Managing persistent EC2-backed EMR clusters causes 40-minute warm-up delays or wasted idle EC2 bills. Which EMR deployment option starts Spark jobs in seconds with automatic per-worker scaling?',
    options: [
      {
        id: 'a',
        text: 'Create an Amazon EMR Serverless application and submit the Apache Spark and Hive jobs.',
      },
      {
        id: 'b',
        text: 'Run long-lived Amazon EMR on EC2 clusters using fixed On-Demand Core and Task nodes.',
      },
      {
        id: 'c',
        text: 'Run Apache Spark SQL plugins directly inside an Amazon RDS Multi-AZ PostgreSQL instance.',
      },
      {
        id: 'd',
        text: 'Launch a new EMR on EC2 cluster manually per job and provision static Instance Fleets.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EMR Serverless lets teams run Spark and Hive jobs on S3 data without configuring, managing, or scaling clusters—automatically provisioning fine-grained workers in seconds and scaling back to zero when idle.',
      optionBreakdown: {
        a: 'Correct. EMR Serverless scales Spark/Hive workers automatically in seconds and bills zero when idle.',
        b: 'Incorrect. Fixed On-Demand EMR EC2 clusters either waste idle money or suffer slow boot delays.',
        c: 'Incorrect. Amazon RDS is an OLTP relational database, not a distributed Spark cluster.',
        d: 'Incorrect. Launching new EC2-backed EMR clusters per job still incurs multi-minute cluster bootstrap delays rather than starting workers in seconds.',
      },
      examClues: [
        'Sporadic bursty Apache Spark and Hive jobs over S3',
        'Start in seconds with zero cluster management or idle EC2 waste',
      ],
      serviceTakeaway:
        'Use Amazon EMR Serverless for bursty/intermittent Spark and Hive analytics without managing EC2 clusters or capacity.',
    },
    source: 'verified',
  },
  {
    id: 'd3-33',
    domain: 3,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Bedrock'],
    scenario:
      'A customer-support generative AI application invokes an Amazon Bedrock model heavily in us-east-1 during peak retail launches and intermittently hits regional model throughput limits (ThrottlingException). The team wants higher burst throughput and automatic resilient routing across multiple AWS Regions within the US without maintaining custom client-side multi-Region failover logic. What Bedrock feature provides this?',
    options: [
      {
        id: 'a',
        text: 'Invoke the foundation model using a US Amazon Bedrock Cross-Region Inference profile.',
      },
      {
        id: 'b',
        text: 'Deploy an EC2 Auto Scaling group in us-east-1 with Route 53 latency health checks.',
      },
      {
        id: 'c',
        text: 'Stage prompts in an S3 bucket with Transfer Acceleration before calling us-east-1.',
      },
      {
        id: 'd',
        text: 'Buffer Bedrock inference prompts in an Amazon SQS Standard queue in us-east-1.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Bedrock Cross-Region Inference profiles automatically route inference requests across multiple AWS Regions within a geography (such as US or EU) to absorb traffic spikes, double/multiply available on-demand throughput quotas, and avoid regional throttling with zero custom client failover.',
      optionBreakdown: {
        a: 'Correct. Bedrock Cross-Region Inference profiles dynamically distribute inference across Regions for higher throughput and resilience.',
        b: 'Incorrect. Custom EC2 proxies calling the same us-east-1 Bedrock quota do not unlock cross-Region inference throughput.',
        c: 'Incorrect. S3 Transfer Acceleration does not affect Bedrock model inference quotas.',
        d: 'Incorrect. SQS buffers requests asynchronously rather than multiplying live cross-Region Bedrock inference throughput.',
      },
      examClues: [
        'Intermittent Bedrock ThrottlingException during peak spikes in one Region',
        'Higher burst throughput across US Regions without custom failover code',
      ],
      serviceTakeaway:
        'Use Amazon Bedrock Cross-Region Inference profiles to pool capacity across Regions, handle traffic bursts smoothly, and reduce throttling.',
    },
    source: 'verified',
  },
  {
    id: 'd3-34',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon DynamoDB', 'AWS Lambda'],
    scenario:
      'An online marketplace stores millions of item orders in Amazon DynamoDB. Management wants a real-time materialized counter dashboard showing live hourly revenue totals by category within 1 second of each checkout—without running expensive full-table DynamoDB Scans every minute. What event-driven pattern provides this?',
    options: [
      {
        id: 'a',
        text: 'Enable DynamoDB Streams and trigger AWS Lambda to update an aggregates table.',
      },
      {
        id: 'b',
        text: 'Schedule an EventBridge rule every 60 seconds to run a parallel DynamoDB table Scan.',
      },
      {
        id: 'c',
        text: 'Enable DynamoDB Point-in-Time Recovery to stream hourly revenue aggregates continuously.',
      },
      {
        id: 'd',
        text: 'Add a Local Secondary Index on order total and query across all category partitions.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'DynamoDB Streams captures an ordered, near-real-time log of item-level inserts, updates, and deletes, triggering AWS Lambda within sub-second latency to maintain incremental real-time aggregations without scanning the base table.',
      optionBreakdown: {
        a: 'Correct. DynamoDB Streams + Lambda computes live incremental aggregations within 1 second without table Scans.',
        b: 'Incorrect. Minute-by-minute Scans across millions of orders waste huge RCUs and still lag up to 60 seconds.',
        c: 'Incorrect. PITR is for backup/restore, not real-time event streaming.',
        d: 'Incorrect. An LSI sorts items within one partition; it does not compute global cross-partition category revenue sums.',
      },
      examClues: [
        'Live hourly revenue totals within 1 second of checkout',
        'Without running full-table DynamoDB Scans',
      ],
      serviceTakeaway:
        'DynamoDB Streams + Lambda (or EventBridge Pipes) is the canonical serverless pattern for sub-second real-time aggregations, search indexing, and audit triggers on table changes.',
    },
    source: 'verified',
  },
  {
    id: 'd3-35',
    domain: 3,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon S3 Tables', 'Amazon Athena'],
    scenario:
      'A financial analytics team queries 50 TB of Apache Iceberg tables stored on Amazon S3 using Amazon Athena and EMR Spark. Queries scanning daily partitions are slowed by thousands of tiny Parquet files and stale Iceberg metadata snapshots. Which TWO benefits do Amazon S3 Tables provide automatically over standard S3 buckets?',
    options: [
      {
        id: 'a',
        text: 'Continuous automated compaction of small files into query-optimized Parquet files.',
      },
      {
        id: 'b',
        text: 'Automated snapshot expiration and unreferenced Iceberg orphan-file cleanup.',
      },
      {
        id: 'c',
        text: 'Automatic conversion of Iceberg tables onto single-AZ EC2 NVMe Instance Store volumes.',
      },
      {
        id: 'd',
        text: 'Mandatory asynchronous Glacier restore delays before Amazon Athena can scan partitions.',
      },
      {
        id: 'e',
        text: 'Automatic replication of Iceberg table partitions into Amazon DynamoDB Global Tables.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon S3 Tables provides managed Apache Iceberg table maintenance out of the box—continuously compacting small files for up to 3x faster analytical queries (and 10x higher TPS) while expiring old snapshots and deleting unreferenced orphan files.',
      optionBreakdown: {
        a: 'Correct. Automated compaction merges tiny streaming files into query-optimal Parquet files.',
        b: 'Correct. Automated snapshot and unreferenced-file cleanup removes metadata bloat and stale bytes.',
        c: 'Incorrect. S3 Tables persists durably in S3, not ephemeral EC2 Instance Store.',
        d: 'Incorrect. S3 Tables serves instant analytical reads via Athena and Spark, unlike Glacier Deep Archive.',
        e: 'Incorrect. S3 Tables stores Iceberg tabular data natively in S3 table buckets rather than replicating tables into DynamoDB.',
      },
      examClues: [
        '50 TB Apache Iceberg tables slowed by tiny Parquet files and stale snapshots',
        'Benefits of Amazon S3 Tables over standard buckets',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Amazon S3 Tables automates the two hardest parts of running Iceberg on S3: continuous small-file compaction and snapshot/orphan-file maintenance.',
    },
    source: 'verified',
  },
  {
    id: 'd3-36',
    domain: 3,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Wavelength', 'Amazon EC2'],
    scenario:
      'An autonomous drone-inspection company streams 4K video from drones over 5G cellular connections to an AI object-detection inference API. Network hops from the telecom cell tower out to the regional internet and back add 60 ms of latency, breaking real-time flight collision avoidance (< 15 ms required). Where should the inference EC2/EKS compute be placed?',
    options: [
      {
        id: 'a',
        text: 'Deploy the inference compute inside an AWS Wavelength Zone on the 5G carrier edge.',
      },
      {
        id: 'b',
        text: 'Deploy in a distant AWS Region connected to the carrier over AWS Site-to-Site VPN.',
      },
      {
        id: 'c',
        text: 'Deploy in an AWS Local Zone connected to a wired metro fiber internet exchange point.',
      },
      {
        id: 'd',
        text: 'Run the 4K CUDA neural network inference inside Amazon CloudFront Functions.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Wavelength embeds AWS compute and GPU instances directly inside telecom carriers’ 5G mobile edge data centers, allowing 5G devices to hit EC2/EKS endpoints in single-digit/low-teens milliseconds without traversing the public internet.',
      optionBreakdown: {
        a: 'Correct. AWS Wavelength brings EC2/EKS directly inside 5G carrier edge sites for ultra-low-latency mobile inference.',
        b: 'Incorrect. Routing over the public internet and VPN adds tens of milliseconds of latency.',
        c: 'Incorrect. Local Zones sit outside the 5G telecom carrier core, so 5G cellular traffic still traverses regional carrier routing and internet hops.',
        d: 'Incorrect. CloudFront Functions run lightweight <1 ms JavaScript header checks, not 4K CUDA models.',
      },
      examClues: [
        'Drones streaming over 5G cellular connections',
        'Eliminate hops from telecom tower to regional internet (< 15 ms)',
      ],
      serviceTakeaway:
        '5G mobile cellular ultra-low-latency edge apps (connected vehicles, drones, AR/VR on 5G) = AWS Wavelength.',
    },
    source: 'verified',
  },
];

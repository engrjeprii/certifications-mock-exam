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
        text: 'Enable Amazon S3 Metadata on the bucket and query the auto-updated Apache Iceberg metadata table in Amazon Athena.',
      },
      {
        id: 'b',
        text: 'Run recursive s3:ListObjectsV2 + HeadObject loops across all 8 billion keys per query.',
      },
      {
        id: 'c',
        text: 'Enable S3 Transfer Acceleration and S3 Lifecycle rules.',
      },
      {
        id: 'd',
        text: 'Use S3 Glacier Deep Archive Select for real-time metadata SQL.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Metadata continuously records object metadata and custom user tags in near-real time into a queryable Apache Iceberg table stored in S3 Tables, letting Athena and Spark locate specific objects across billions of keys in seconds.',
      optionBreakdown: {
        a: 'Correct. S3 Metadata delivers near-real-time SQL queryability over billions of S3 objects via an Iceberg table.',
        b: 'Incorrect. Calling ListObjectsV2 + 8 billion HeadObject APIs takes hours/days and incurs massive request fees.',
        c: 'Incorrect. Transfer Acceleration speeds uploads and Lifecycle ages objects; neither indexes tags for SQL search.',
        d: 'Incorrect. Glacier Deep Archive cannot serve real-time metadata queries.',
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
        text: 'Enable Amazon S3 Transfer Acceleration on the bucket and upload via the s3-accelerate endpoint through nearby CloudFront edge locations.',
      },
      {
        id: 'b',
        text: 'Use S3 Multipart Upload (mandatory over 5 GB) with parallel part uploads so failed chunks retry individually without restarting the 10 GB upload.',
      },
      {
        id: 'c',
        text: 'Send a single unchunked 10 GB PUT Object request over standard S3 regional endpoints.',
      },
      {
        id: 'd',
        text: 'Route uploads through a NAT Gateway inside us-east-1.',
      },
      {
        id: 'e',
        text: 'Use Amazon S3 Batch Operations to upload files from field laptops.',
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
        d: 'Incorrect. A regional NAT Gateway is for outbound VPC traffic, not remote field laptop uploads.',
        e: 'Incorrect. S3 Batch Operations performs bulk actions on objects already stored inside S3.',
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
        text: 'Use Amazon S3 Byte-Range Fetches (HTTP Range header) across parallel threads to download chunks concurrently or fetch only the 50 MB slice.',
      },
      {
        id: 'b',
        text: 'Enable S3 Transfer Acceleration and download sequentially on one single thread.',
      },
      {
        id: 'c',
        text: 'Enable S3 Versioning to split the 50 GB file across 50 versions automatically.',
      },
      {
        id: 'd',
        text: 'Move the archive into S3 Glacier Flexible Retrieval for parallel downloads.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'S3 Byte-Range Fetches use standard HTTP `Range` headers so clients can download independent byte ranges of a single large S3 object concurrently across many threads (multiplying aggregate throughput) or retrieve only a specific header/footer slice.',
      optionBreakdown: {
        a: 'Correct. Byte-Range Fetches parallelize large object downloads and enable partial range reads.',
        b: 'Incorrect. A single sequential TCP stream hits single-stream throughput ceilings inside a Region.',
        c: 'Incorrect. Versioning tracks historical copies of an object, not parallel chunked segments.',
        d: 'Incorrect. Glacier Flexible Retrieval adds hours of restore latency and slows reads.',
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
        text: 'Amazon ElastiCache Serverless (for Valkey or Redis OSS).',
      },
      {
        id: 'b',
        text: 'A single-node ElastiCache for Memcached cluster with manual shard rebalancing.',
      },
      {
        id: 'c',
        text: 'Amazon RDS for PostgreSQL Single-AZ instance.',
      },
      {
        id: 'd',
        text: 'Amazon S3 Standard-IA.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon ElastiCache Serverless (supporting Valkey and Redis OSS) removes node/shard capacity planning and scales data storage and compute instantaneously across AZs in seconds to absorb sudden 50x traffic spikes.',
      optionBreakdown: {
        a: 'Correct. ElastiCache Serverless automatically scales memory and throughput with zero shard or node sizing.',
        b: 'Incorrect. Memcached does not eliminate manual node scaling and lacks Valkey/Redis data structures and serverless elasticity.',
        c: 'Incorrect. Disk-backed Single-AZ RDS cannot deliver sub-millisecond in-memory session caching at 50x spike speed.',
        d: 'Incorrect. S3 Standard-IA has tens-of-milliseconds latency and is not an in-memory session cache.',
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
        text: 'Amazon MemoryDB (using its Multi-AZ transactional log for durable primary storage).',
      },
      {
        id: 'b',
        text: 'Amazon ElastiCache for Memcached.',
      },
      {
        id: 'c',
        text: 'Amazon S3 Express One Zone as a Redis key-value store.',
      },
      {
        id: 'd',
        text: 'Amazon Redshift Serverless.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon MemoryDB is a Redis/Valkey-compatible durable in-memory primary database that persists every write synchronously to a Multi-AZ distributed transactional log before acknowledging—combining microsecond in-memory speed with primary-database durability.',
      optionBreakdown: {
        a: 'Correct. MemoryDB pairs Redis/Valkey in-memory speed with Multi-AZ transactional-log durability.',
        b: 'Incorrect. Memcached is a volatile ephemeral cache with zero persistence or Multi-AZ durability.',
        c: 'Incorrect. S3 Express One Zone speaks S3 HTTP APIs, not Redis/Valkey protocol.',
        d: 'Incorrect. Redshift Serverless is an OLAP warehouse, not a microsecond Redis-compatible primary DB.',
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
        text: 'Amazon Neptune using Apache TinkerPop Gremlin or openCypher graph queries.',
      },
      {
        id: 'b',
        text: 'Amazon Redshift RA3 performing 5-way relational self-joins per transaction.',
      },
      {
        id: 'c',
        text: 'Amazon S3 Tables with Apache Iceberg.',
      },
      {
        id: 'd',
        text: 'Amazon DynamoDB storing unindexed JSON blobs.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Neptune is a fully managed graph database optimized for storing billions of relationships and traversing multi-hop graphs (social networks, fraud rings, knowledge graphs, recommendation engines) in milliseconds using Gremlin, openCypher, or SPARQL.',
      optionBreakdown: {
        a: 'Correct. Neptune is purpose-built for fast multi-hop relationship traversals such as fraud rings.',
        b: 'Incorrect. Redshift OLAP self-joins take seconds/minutes and are not built for real-time millisecond 5-hop graph traversals.',
        c: 'Incorrect. S3 Tables is an analytical Iceberg lake, not a low-latency graph traversal engine.',
        d: 'Incorrect. Multi-hop graph traversal over unindexed DynamoDB blobs requires multiple slow round trips.',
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
        text: 'Amazon DocumentDB (with MongoDB compatibility).',
      },
      {
        id: 'b',
        text: 'Amazon Aurora PostgreSQL with strict normalized third-normal-form tables.',
      },
      {
        id: 'c',
        text: 'Amazon Neptune using SPARQL RDF triples.',
      },
      {
        id: 'd',
        text: 'Amazon Redshift Serverless.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon DocumentDB is a managed, MongoDB-compatible JSON document database built on a distributed Aurora-style storage architecture supporting read replicas, Multi-AZ durability, and existing MongoDB drivers and aggregation pipelines.',
      optionBreakdown: {
        a: 'Correct. Amazon DocumentDB provides managed MongoDB driver and query compatibility with high availability.',
        b: 'Incorrect. Rewriting MongoDB queries into normalized relational PostgreSQL schemas requires heavy application refactoring.',
        c: 'Incorrect. Neptune is a graph database speaking Gremlin/openCypher/SPARQL, not MongoDB.',
        d: 'Incorrect. Redshift is an analytical warehouse, not an OLTP MongoDB-compatible document store.',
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
        text: 'Add a Global Secondary Index (GSI) with customerEmail as partition key and createdAt as sort key.',
      },
      {
        id: 'b',
        text: 'Add a Local Secondary Index (LSI) to the existing live production table.',
      },
      {
        id: 'c',
        text: 'Use DynamoDB Scan with a FilterExpression on customerEmail.',
      },
      {
        id: 'd',
        text: 'Enable DynamoDB DAX to automatically invent a new partition key on orderId.',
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
        text: 'Amazon OpenSearch Serverless using separate indexing and search OCUs that auto-scale with demand.',
      },
      {
        id: 'b',
        text: 'Provisioned OpenSearch Service with 3 dedicated c6i.large master nodes and fixed primary shards.',
      },
      {
        id: 'c',
        text: 'Amazon ElastiCache for Memcached running full-text Lucene indexing.',
      },
      {
        id: 'd',
        text: 'Amazon RDS Multi-AZ running LIKE "%error%" queries on unindexed logs.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon OpenSearch Serverless decouples compute from S3-backed storage and scales OpenSearch Compute Units (OCUs) automatically for ingestion and search—eliminating shard planning, JVM tuning, and manual cluster sizing.',
      optionBreakdown: {
        a: 'Correct. OpenSearch Serverless handles shard sizing and auto-scaling OCUs automatically for spiky search/vector workloads.',
        b: 'Incorrect. Provisioned clusters require manual shard counts, master nodes, and capacity planning.',
        c: 'Incorrect. Memcached does not perform Lucene full-text search.',
        d: 'Incorrect. Leading-wildcard LIKE scans in RDS perform terribly on large log volumes.',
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
        text: 'Use an API Gateway HTTP API with native JWT authorizers for the low-latency, lower-cost Lambda endpoints.',
      },
      {
        id: 'b',
        text: 'Use an API Gateway REST API with stage-level API caching enabled (300s TTL) for the cached catalog GET endpoint.',
      },
      {
        id: 'c',
        text: 'Enable API Gateway built-in stage response caching directly inside an HTTP API.',
      },
      {
        id: 'd',
        text: 'Replace API Gateway with an Amazon SQS FIFO queue for synchronous HTTP GET catalog calls.',
      },
      {
        id: 'e',
        text: 'Set Lambda memory to 128 MB to speed up API Gateway TLS handshakes.',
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
        d: 'Incorrect. SQS is an asynchronous message queue, not a synchronous HTTP GET API proxy.',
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
        text: 'AWS AppSync with GraphQL schemas, DynamoDB/RDS resolvers, and real-time GraphQL subscriptions.',
      },
      {
        id: 'b',
        text: 'Amazon S3 Static Website Hosting with polling every 500 ms.',
      },
      {
        id: 'c',
        text: 'Amazon CloudFront Functions pushing WebSocket frames from DynamoDB.',
      },
      {
        id: 'd',
        text: 'AWS Step Functions Express Workflows.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS AppSync is AWS’s fully managed serverless GraphQL service offering direct resolvers for DynamoDB, Aurora, Lambda, and HTTP APIs alongside managed WebSocket real-time subscriptions and offline conflict resolution.',
      optionBreakdown: {
        a: 'Correct. AWS AppSync natively handles GraphQL queries, multi-source resolvers, real-time WebSocket subscriptions, and offline sync.',
        b: 'Incorrect. S3 static websites cannot push real-time WebSocket updates or execute GraphQL resolvers.',
        c: 'Incorrect. CloudFront Functions cannot maintain stateful WebSocket connections or query DynamoDB.',
        d: 'Incorrect. Step Functions orchestrates backend workflows, not client GraphQL WebSocket subscriptions.',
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
        text: 'Use CloudFront Functions for the sub-millisecond viewer-request header normalization and A/B cookie assignment.',
      },
      {
        id: 'b',
        text: 'Use Lambda@Edge on the origin-response/origin-request event for the 3-second Node.js image resizing calling S3.',
      },
      {
        id: 'c',
        text: 'Use CloudFront Functions for the 3-second image resizing and S3 network calls.',
      },
      {
        id: 'd',
        text: 'Use Lambda@Edge on every viewer request because CloudFront Functions cannot inspect HTTP headers.',
      },
      {
        id: 'e',
        text: 'Replace both with EC2 instances inside one Availability Zone.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'CloudFront Functions execute in <1 ms at every CloudFront edge location (1/6th the cost of Lambda@Edge) for viewer-request/response header, URL, and cookie tweaks with no network/filesystem access. Lambda@Edge runs full Node.js/Python up to 5s–30s with AWS SDK/network access for origin-facing work like image processing.',
      optionBreakdown: {
        a: 'Correct. CloudFront Functions handle millions of lightweight viewer-request header/cookie operations at sub-ms latency and minimal cost.',
        b: 'Correct. Lambda@Edge supports full Node.js/Python runtime, network/S3 calls, and multi-second origin-event execution.',
        c: 'Incorrect. CloudFront Functions cap under 1 ms execution time, 10 KB size, and have zero network/S3 access.',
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
        text: 'Deploy the EC2 GPU workstations inside an AWS Local Zone in Los Angeles connected as a subnet extension of the us-west-2 VPC.',
      },
      {
        id: 'b',
        text: 'Order an AWS Outposts 42U hardware rack installed on-premises in the studio.',
      },
      {
        id: 'c',
        text: 'Use Amazon CloudFront edge caches to stream interactive GPU desktop sessions.',
      },
      {
        id: 'd',
        text: 'Deploy into AWS Wavelength inside a 5G mobile carrier network for fiber-connected desktop artists.',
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
        text: 'Amazon FSx for OpenZFS.',
      },
      {
        id: 'b',
        text: 'Amazon FSx for Windows File Server.',
      },
      {
        id: 'c',
        text: 'Amazon S3 Glacier Instant Retrieval.',
      },
      {
        id: 'd',
        text: 'Amazon EFS One Zone with Bursting mode.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon FSx for OpenZFS is built for extreme Linux NFS performance (sub-millisecond latency, over 1M IOPS, 10+ GB/s) and supports instant ZFS copy-on-write snapshots and clones for fast CI/EDA branching.',
      optionBreakdown: {
        a: 'Correct. FSx for OpenZFS delivers sub-millisecond Linux NFS IOPS plus instant copy-on-write ZFS snapshots and clones.',
        b: 'Incorrect. FSx for Windows uses SMB for Windows clients, not high-IOPS Linux NFS with ZFS clones.',
        c: 'Incorrect. S3 Glacier is object archive storage, not a sub-millisecond NFS POSIX file system.',
        d: 'Incorrect. EFS lacks OpenZFS instant copy-on-write clones and does not reach FSx for OpenZFS’s sub-millisecond 1M+ IOPS profile.',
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
        text: 'Modify the EBS volume online to gp3 and provision 200 GB storage, 12,000 IOPS, and 500 MB/s throughput independently.',
      },
      {
        id: 'b',
        text: 'Keep gp2 and resize it to 4 TB.',
      },
      {
        id: 'c',
        text: 'Switch to EBS sc1 (Cold HDD) volumes.',
      },
      {
        id: 'd',
        text: 'Copy the PostgreSQL data directory onto S3 Glacier Flexible Retrieval.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EBS `gp3` decouples IOPS (up to 16,000) and throughput (up to 1,000 MB/s) from volume size, letting you modify an existing `gp2` volume online with Elastic Volumes to 200 GB / 12,000 IOPS / 500 MB/s without over-provisioning terabytes of unused space.',
      optionBreakdown: {
        a: 'Correct. EBS gp3 provisions IOPS and throughput independently of storage capacity and converts live with Elastic Volumes.',
        b: 'Incorrect. Resizing gp2 to 4 TB wastes 3.8 TB of unnecessary storage charges.',
        c: 'Incorrect. sc1 is low-IOPS cold HDD capped around 250 IOPS, far below 12,000 IOPS.',
        d: 'Incorrect. S3 Glacier cannot serve live PostgreSQL random block I/O.',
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
        text: 'Enable Amazon Redshift Concurrency Scaling to automatically add transient cluster capacity during sudden concurrent query bursts.',
      },
      {
        id: 'b',
        text: 'Create Amazon Redshift Materialized Views to precompute and incrementally refresh the recurring daily revenue aggregations.',
      },
      {
        id: 'c',
        text: 'Switch the Redshift cluster to a single dc2.large node.',
      },
      {
        id: 'd',
        text: 'Route Redshift SQL queries through Amazon Route 53 latency routing.',
      },
      {
        id: 'e',
        text: 'Disable Redshift result caching so every query recomputes from scratch.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon Redshift Concurrency Scaling automatically spins up transient scaling clusters in seconds to handle hundreds of concurrent BI queries without queuing (and includes up to 1 free hour/day per cluster). Materialized Views store precomputed join/aggregation results and auto-rewrite incoming BI queries to hit them.',
      optionBreakdown: {
        a: 'Correct. Concurrency Scaling absorbs sudden concurrent BI dashboard bursts without query queuing.',
        b: 'Correct. Materialized Views precompute heavy aggregations and accelerate repeated dashboard queries.',
        c: 'Incorrect. Shrinking to one small node worsens queuing and CPU bottlenecks.',
        d: 'Incorrect. Route 53 resolves DNS; it does not scale Redshift compute concurrency.',
        e: 'Incorrect. Disabling result caching increases latency and compute load.',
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
        text: 'Increase Lambda memory allocation (e.g., to 1,024 MB or 1,769 MB for a full vCPU) and switch the architecture to arm64 (AWS Graviton2).',
      },
      {
        id: 'b',
        text: 'Decrease Lambda memory to 128 MB so invocations run faster.',
      },
      {
        id: 'c',
        text: 'Increase Lambda timeout to 15 minutes without changing memory.',
      },
      {
        id: 'd',
        text: 'Attach a 10 GB /tmp volume to double Lambda vCPU cores.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'In AWS Lambda, CPU power and network bandwidth scale linearly with configured memory (reaching 1 full vCPU at 1,769 MB). Doubling/quadrupling memory often cuts CPU-bound duration by 3–4x, making execution much faster at equal or lower GB-second cost—and `arm64` (Graviton2) gives another ~20% price-performance boost.',
      optionBreakdown: {
        a: 'Correct. Raising Lambda memory allocates proportionally more CPU, and arm64 Graviton2 improves performance and lowers per-ms rates.',
        b: 'Incorrect. 128 MB throttles CPU share further and stretches execution time.',
        c: 'Incorrect. Timeout sets the maximum allowed runtime before aborting; it adds zero CPU speed.',
        d: 'Incorrect. Ephemeral /tmp storage does not increase vCPU allocation.',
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
        text: 'Amazon EMR Serverless.',
      },
      {
        id: 'b',
        text: 'Long-running EMR on EC2 clusters with fixed On-Demand Task nodes.',
      },
      {
        id: 'c',
        text: 'Amazon RDS Multi-AZ running Spark SQL plugins.',
      },
      {
        id: 'd',
        text: 'Amazon API Gateway + CloudFront Functions.',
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
        d: 'Incorrect. API Gateway and CloudFront Functions cannot execute Apache Spark jobs.',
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
        text: 'Invoke the model using an Amazon Bedrock Cross-Region Inference profile (e.g., us.* inference profile ID).',
      },
      {
        id: 'b',
        text: 'Deploy an EC2 Auto Scaling group in us-east-1 running Route 53 latency checks against Bedrock.',
      },
      {
        id: 'c',
        text: 'Store prompts in S3 Transfer Acceleration before calling Bedrock in us-east-1.',
      },
      {
        id: 'd',
        text: 'Switch the Bedrock calls to Amazon SQS Standard without changing the regional endpoint.',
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
        text: 'Enable DynamoDB Streams on the orders table and trigger an AWS Lambda function to incrementally update summary totals in an aggregates table/ElastiCache.',
      },
      {
        id: 'b',
        text: 'Schedule an EventBridge rule every 60 seconds running a parallel DynamoDB Scan across the entire orders table.',
      },
      {
        id: 'c',
        text: 'Enable DynamoDB Point-in-Time Recovery to stream live SQL aggregates.',
      },
      {
        id: 'd',
        text: 'Add a Local Secondary Index on order total.',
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
        text: 'Continuous automated small-file compaction into optimal Parquet file sizes for up to 3x faster query performance.',
      },
      {
        id: 'b',
        text: 'Automated snapshot expiration and unreferenced orphan-file cleanup reducing metadata overhead and wasted storage.',
      },
      {
        id: 'c',
        text: 'Automatic conversion of Iceberg tables into single-AZ EC2 Instance Store volumes.',
      },
      {
        id: 'd',
        text: 'Mandatory 12-hour restore delays before Athena can read any table partition.',
      },
      {
        id: 'e',
        text: 'Eliminating SQL support in Amazon Athena.',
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
        e: 'Incorrect. S3 Tables integrates seamlessly with standard SQL in Athena, Redshift, and Spark.',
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
        text: 'Deploy the inference workload in an AWS Wavelength Zone embedded inside the 5G telecom carrier’s network edge.',
      },
      {
        id: 'b',
        text: 'Deploy in an AWS Region across the country connected via Site-to-Site VPN.',
      },
      {
        id: 'c',
        text: 'Host the real-time GPU inference model inside S3 Static Website Hosting.',
      },
      {
        id: 'd',
        text: 'Use Amazon CloudFront Functions to run 4K CUDA neural networks.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Wavelength embeds AWS compute and GPU instances directly inside telecom carriers’ 5G mobile edge data centers, allowing 5G devices to hit EC2/EKS endpoints in single-digit/low-teens milliseconds without traversing the public internet.',
      optionBreakdown: {
        a: 'Correct. AWS Wavelength brings EC2/EKS directly inside 5G carrier edge sites for ultra-low-latency mobile inference.',
        b: 'Incorrect. Routing over the public internet and VPN adds tens of milliseconds of latency.',
        c: 'Incorrect. S3 Static Website Hosting serves static files only and cannot execute GPU AI inference.',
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

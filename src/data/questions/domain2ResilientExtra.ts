import type { Question } from '../../types/question';

export const DOMAIN_2_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'd2-17',
    domain: 2,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['AWS Lambda', 'Amazon SQS', 'Dead-Letter Queue (DLQ)'],
    scenario:
      'An AWS Lambda function consumes batches of 50 events from an Amazon Kinesis Data Stream. When a single malformed JSON record appears inside a batch, the entire batch fails repeatedly and stalls stream shard processing until data expires. How should the architect isolate bad records while keeping valid records moving?',
    options: [
      {
        id: 'a',
        text: 'Enable BisectBatchOnFunctionError on the Lambda Kinesis Event Source Mapping.',
      },
      {
        id: 'b',
        text: 'Configure MaximumRetryAttempts and an OnFailure SQS/SNS destination on the Event Source Mapping.',
      },
      {
        id: 'c',
        text: 'Increase the Lambda timeout to 15 minutes and set BatchSize to 1000 on the Event Source Mapping.',
      },
      {
        id: 'd',
        text: 'Attach an Amazon SQS Dead-Letter Queue directly to the Lambda function asynchronous DLQ configuration.',
      },
      {
        id: 'e',
        text: 'Reduce Kinesis Data Stream retention to 24 hours and set ParallelizationFactor to 10 on the mapping.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'For stream Event Source Mappings (Kinesis and DynamoDB Streams), enabling `BisectBatchOnFunctionError` isolates individual poison records by splitting failing batches, while `MaximumRetryAttempts` + `DestinationConfig` (`OnFailure` to SQS/SNS) moves unrecoverable records out of the shard so healthy traffic resumes.',
      optionBreakdown: {
        a: 'Correct. Bisecting failing batches isolates single bad records without blocking neighboring valid records.',
        b: 'Correct. Capping retries and routing failed batches to an SQS/SNS OnFailure destination prevents infinite shard stalls.',
        c: 'Incorrect. Longer timeouts and larger batches do not fix malformed JSON payloads and increase wasted retries.',
        d: 'Incorrect. Lambda function-level DeadLetterConfig applies only to asynchronous invocations, not Kinesis Event Source Mapping stream polls.',
        e: 'Incorrect. Shortening retention loses data silently rather than quarantining bad records, and ParallelizationFactor still stalls on the failing shard sub-partition.',
      },
      examClues: [
        'Lambda consuming batches of 50 events from Kinesis Data Stream',
        'Single malformed record stalls shard processing',
        'Choose TWO',
      ],
      serviceTakeaway:
        'For Lambda + Kinesis/DynamoDB Streams poison-pill resilience, pair BisectBatchOnFunctionError with MaximumRetryAttempts and an OnFailure SQS/SNS destination.',
    },
    source: 'verified',
  },
  {
    id: 'd2-18',
    domain: 2,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon SQS'],
    scenario:
      'Workers polling an Amazon SQS Standard queue report two problems: (1) workers are billed for millions of empty ReceiveMessage API calls during quiet overnight hours, and (2) long-running jobs that take 3 minutes are picked up a second time by another worker after 30 seconds, causing duplicate work. Which TWO SQS settings fix both issues?',
    options: [
      {
        id: 'a',
        text: 'Enable SQS Long Polling by setting ReceiveMessageWaitTimeSeconds to 20 seconds.',
      },
      {
        id: 'b',
        text: 'Increase VisibilityTimeout above 3 minutes or extend it with ChangeMessageVisibility.',
      },
      {
        id: 'c',
        text: 'Set ReceiveMessageWaitTimeSeconds to 0 seconds and decrease VisibilityTimeout to 5 seconds.',
      },
      {
        id: 'd',
        text: 'Replace the SQS queue with an Amazon SNS topic configured with a 20-second delivery delay.',
      },
      {
        id: 'e',
        text: 'Set the SQS queue MessageRetentionPeriod to 60 seconds and configure a 5-second DelaySeconds.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'SQS Long Polling (`WaitTimeSeconds = 20`) eliminates empty polling responses by holding the connection until a message arrives or 20s elapses. Raising `VisibilityTimeout` past the 3-minute processing duration (or using heartbeats) prevents another worker from seeing and reprocessing an in-flight message.',
      optionBreakdown: {
        a: 'Correct. Long polling (up to 20 seconds) cuts empty receives and reduces SQS API costs.',
        b: 'Correct. Setting VisibilityTimeout greater than job execution time stops duplicate in-flight delivery.',
        c: 'Incorrect. WaitTimeSeconds=0 forces short polling (more empty receives) and 5s visibility timeout makes duplicates worse.',
        d: 'Incorrect. SNS is push pub/sub and does not support pull-based worker polling or VisibilityTimeout.',
        e: 'Incorrect. Deleting messages after 60 seconds causes data loss and DelaySeconds only delays initial delivery.',
      },
      examClues: [
        'Millions of empty ReceiveMessage calls overnight',
        '3-minute jobs picked up twice after 30 seconds',
        'Choose TWO',
      ],
      serviceTakeaway:
        'SQS Long Polling (`WaitTimeSeconds=20`) reduces empty receives; VisibilityTimeout (default 30s, max 12h) hides in-flight messages while a worker finishes.',
    },
    source: 'verified',
  },
  {
    id: 'd2-19',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon MQ'],
    scenario:
      'An enterprise is migrating a legacy banking application from on-premises ActiveMQ/RabbitMQ brokers to AWS. The application relies on JMS, AMQP 1.0, and MQTT wire protocols that cannot be rewritten to use the AWS SQS/SNS HTTP APIs, yet the team wants managed Multi-AZ active/standby failover across two Availability Zones. Which service should they choose?',
    options: [
      {
        id: 'a',
        text: 'Deploy Amazon MQ as an Active/Standby broker across two Availability Zones.',
      },
      {
        id: 'b',
        text: 'Deploy Amazon SQS FIFO queues fronted by an Amazon API Gateway WebSocket API adapter.',
      },
      {
        id: 'c',
        text: 'Configure an Amazon EventBridge Event Bus with custom JMS and AMQP event schemas.',
      },
      {
        id: 'd',
        text: 'Deploy Amazon Kinesis Data Streams in On-Demand mode with Enhanced Fan-Out consumers.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon MQ is a managed message broker service for Apache ActiveMQ and RabbitMQ that supports standard industry protocols (JMS, AMQP, MQTT, STOMP, OpenWire) with automatic Multi-AZ active/standby (or cluster) failover and zero application code rewrites.',
      optionBreakdown: {
        a: 'Correct. Amazon MQ preserves JMS/AMQP/MQTT compatibility for lift-and-shift migrations with managed Multi-AZ HA.',
        b: 'Incorrect. SQS/SNS use proprietary HTTP/HTTPS AWS APIs and do not speak native JMS or AMQP.',
        c: 'Incorrect. EventBridge uses HTTP/JSON event buses rather than persistent JMS/AMQP/MQTT broker connections.',
        d: 'Incorrect. Kinesis is an append-only event stream, not an ActiveMQ/RabbitMQ JMS/AMQP broker.',
      },
      examClues: [
        'Migrating ActiveMQ/RabbitMQ preserving JMS, AMQP, and MQTT',
        'Cannot rewrite to SQS/SNS APIs',
        'Managed Multi-AZ active/standby failover',
      ],
      serviceTakeaway:
        'Lift-and-shift existing ActiveMQ/RabbitMQ apps needing JMS/AMQP/MQTT compatibility -> Amazon MQ; greenfield cloud-native queuing/pub-sub -> SQS + SNS.',
    },
    source: 'verified',
  },
  {
    id: 'd2-20',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon MSK'],
    scenario:
      'A financial telemetry team runs self-managed Apache Kafka clusters on EC2 that suffer painful broker patch downtime and manual ZooKeeper/KRaft failover. They want to keep native Apache Kafka consumer groups, log compaction, and Kafka Connect plugins while letting AWS manage multi-AZ broker provisioning, automatic broker recovery, and cross-Region replication. Which service fits?',
    options: [
      {
        id: 'a',
        text: 'Deploy Amazon MSK across three Availability Zones with MSK Replicator for cross-Region DR.',
      },
      {
        id: 'b',
        text: 'Migrate Kafka topics to Amazon SQS Standard queues paired with Amazon EventBridge Event Bus rules.',
      },
      {
        id: 'c',
        text: 'Replace the Kafka clusters with Amazon Data Firehose delivering streaming records directly to S3.',
      },
      {
        id: 'd',
        text: 'Deploy an Amazon MQ for RabbitMQ cluster deployment across three Availability Zones with federation.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon MSK runs fully managed Apache Kafka across multiple Availability Zones with automatic broker healing, rolling patches, and MSK Replicator for active-active or DR cross-Region topic replication—preserving 100% Apache Kafka API and ecosystem compatibility.',
      optionBreakdown: {
        a: 'Correct. Amazon MSK + MSK Replicator delivers managed Multi-AZ Kafka resilience and cross-Region replication without rewriting Kafka clients.',
        b: 'Incorrect. SQS/EventBridge do not expose Apache Kafka APIs, consumer groups, or log-compacted topics.',
        c: 'Incorrect. Data Firehose is a delivery pipeline, not an interactive Kafka broker cluster.',
        d: 'Incorrect. Amazon MQ runs ActiveMQ/RabbitMQ, not Apache Kafka.',
      },
      examClues: [
        'Keep native Apache Kafka consumer groups, log compaction, and Kafka Connect',
        'Multi-AZ broker recovery and cross-Region replication',
      ],
      serviceTakeaway:
        'Amazon MSK is the managed Apache Kafka answer whenever a workload must retain Kafka APIs, Kafka Connect, or Kafka Streams/log compaction.',
    },
    source: 'verified',
  },
  {
    id: 'd2-21',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Kinesis Data Streams'],
    scenario:
      'A mobile gaming telemetry pipeline ingests clickstream events into Amazon Kinesis Data Streams. Normal traffic averages 2 MB/s, but unannounced viral livestreams suddenly spike ingestion to 150 MB/s within seconds, causing ProvisionedThroughputExceededException errors before manual shard-splitting scripts finish. How can the team eliminate shard-capacity throttling automatically?',
    options: [
      {
        id: 'a',
        text: 'Switch the Kinesis Data Stream capacity mode from Provisioned to On-Demand.',
      },
      {
        id: 'b',
        text: 'Keep the Kinesis stream in Provisioned mode with 2 shards and run a weekly resize check.',
      },
      {
        id: 'c',
        text: 'Enable Kinesis Enhanced Fan-Out for consumers while keeping 2 provisioned stream shards.',
      },
      {
        id: 'd',
        text: 'Place an Application Load Balancer in front of the Kinesis Data Stream producer endpoints.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Kinesis Data Streams On-Demand mode eliminates manual shard provisioning and automatically scales read/write throughput capacity up to hundreds of MB/s as streaming traffic surges.',
      optionBreakdown: {
        a: 'Correct. Kinesis On-Demand scales shards automatically in response to sudden streaming spikes.',
        b: 'Incorrect. 2 provisioned shards cap at 2 MB/s write throughput and guarantee throttling during a 150 MB/s surge.',
        c: 'Incorrect. Enhanced Fan-Out provides dedicated read throughput per consumer, not additional write ingestion capacity beyond the 2 shards.',
        d: 'Incorrect. ALBs do not manage or scale Kinesis shard throughput.',
      },
      examClues: [
        'Sudden unpredictable spike from 2 MB/s to 150 MB/s',
        'ProvisionedThroughputExceededException',
        'Eliminate manual shard-splitting scripts',
      ],
      serviceTakeaway:
        'Use Kinesis Data Streams On-Demand mode for unpredictable or spiky streaming workloads so AWS handles shard scaling automatically.',
    },
    source: 'verified',
  },
  {
    id: 'd2-22',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon DynamoDB', 'Point-in-Time Recovery (PITR)'],
    scenario:
      'A developer ran a buggy migration script that overwrote 40,000 customer items in an Amazon DynamoDB production table 12 minutes ago. The company needs continuous per-second backup protection covering the past 35 days so they can restore the table to the exact second before the script executed without impacting production read/write latency. Which feature provides this?',
    options: [
      {
        id: 'a',
        text: 'Enable DynamoDB Point-in-Time Recovery (PITR) and restore to a pre-script timestamp.',
      },
      {
        id: 'b',
        text: 'Configure weekly AWS Backup scheduled snapshots of the DynamoDB table to an archive vault.',
      },
      {
        id: 'c',
        text: 'Enable DynamoDB Time to Live (TTL) with a 35-day attribute and DynamoDB Streams enabled.',
      },
      {
        id: 'd',
        text: 'Deploy an Amazon DynamoDB Accelerator (DAX) cluster with a 35-day item TTL cache policy.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'DynamoDB Point-in-Time Recovery (PITR) maintains continuous incremental backups for up to 35 days with per-second granularity and zero performance impact on the live table, restoring cleanly to a new table at any chosen second.',
      optionBreakdown: {
        a: 'Correct. PITR provides continuous 35-day, per-second recovery with zero impact on production table throughput.',
        b: 'Incorrect. Weekly snapshots leave up to a 7-day RPO and lose the last 12-minute state.',
        c: 'Incorrect. TTL automatically deletes expired items; it does not back up or restore overwritten records.',
        d: 'Incorrect. DAX is a transient read/write cache, not a 35-day backup recovery mechanism.',
      },
      examClues: [
        'Buggy script overwrote items 12 minutes ago',
        'Per-second restore across the past 35 days with zero performance impact',
      ],
      serviceTakeaway:
        'DynamoDB Point-in-Time Recovery (PITR) gives continuous, zero-impact backups for 35 days with per-second restore granularity (always restores to a new table).',
    },
    source: 'verified',
  },
  {
    id: 'd2-23',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Aurora', 'Aurora Backtrack'],
    scenario:
      'A database administrator accidentally executed an UPDATE without a WHERE clause on a 10 TB Amazon Aurora MySQL cluster during maintenance. Restoring a 10 TB snapshot to a new cluster and swapping DNS endpoints would take too long. They need to rewind the existing cluster in-place by 10 minutes within seconds. Which Aurora feature supports in-place rewind?',
    options: [
      {
        id: 'a',
        text: 'Use Amazon Aurora Backtrack on the Aurora MySQL cluster to rewind it in-place by 10 minutes.',
      },
      {
        id: 'b',
        text: 'Force an immediate failover to an Aurora MySQL reader instance to revert the executed UPDATE.',
      },
      {
        id: 'c',
        text: 'Restore the latest 10 TB Aurora snapshot to a new DB cluster and update application endpoints.',
      },
      {
        id: 'd',
        text: 'Create an Aurora Clone from the current cluster state and point clients to the cloned cluster.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora Backtrack (available on Aurora MySQL) rewinds an existing cluster in-place to a specific point in time (up to a configured 72-hour window) in seconds—without provisioning a new cluster or changing endpoints.',
      optionBreakdown: {
        a: 'Correct. Aurora Backtrack rewinds the existing Aurora MySQL cluster in-place in seconds with no new cluster restore needed.',
        b: 'Incorrect. Aurora readers share the same cluster storage volume as the writer, so promoting a reader still contains the committed UPDATE.',
        c: 'Incorrect. Restoring a 10 TB snapshot creates a new cluster and takes far too long compared to in-place Backtrack.',
        d: 'Incorrect. Cloning from the current cluster state copies the unwanted UPDATE and creates a separate cluster endpoint.',
      },
      examClues: [
        'Accidental UPDATE without WHERE clause on 10 TB Aurora MySQL',
        'Rewind the existing cluster in-place within seconds without restoring a new cluster',
      ],
      serviceTakeaway:
        'Aurora Backtrack (Aurora MySQL) rewinds an existing cluster in-place within seconds (no new cluster needed); PITR/snapshot restore creates a brand-new cluster.',
    },
    source: 'verified',
  },
  {
    id: 'd2-24',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Aurora', 'Aurora Cloning'],
    scenario:
      'A QA team needs to run destructive schema-migration rehearsals and load tests against an exact 15 TB production dataset in Amazon Aurora PostgreSQL every afternoon, but copying 15 TB takes hours and doubles storage costs. How can they spin up an isolated writable copy of the cluster in minutes while paying only for changed pages?',
    options: [
      {
        id: 'a',
        text: 'Create an Amazon Aurora Clone using copy-on-write storage protocol.',
      },
      {
        id: 'b',
        text: 'Configure an Aurora Auto Scaling read replica endpoint and run QA schema migrations against it.',
      },
      {
        id: 'c',
        text: 'Export the 15 TB Aurora cluster daily to Amazon S3 CSV files and import them via pg_restore.',
      },
      {
        id: 'd',
        text: 'Restore an automated Aurora snapshot into a new 15 TB Aurora PostgreSQL cluster each afternoon.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora Cloning uses a copy-on-write storage protocol to create a separate, writable cluster clone in minutes without copying the full 15 TB upfront—charging extra storage only as the clone or source modifies pages.',
      optionBreakdown: {
        a: 'Correct. Aurora Cloning spins up an isolated writable cluster in minutes using copy-on-write without duplicating 15 TB of storage.',
        b: 'Incorrect. Aurora Read Replicas are read-only and cannot run destructive schema-migration writes.',
        c: 'Incorrect. Exporting/importing 15 TB of CSVs takes many hours and duplicates storage.',
        d: 'Incorrect. Restoring a full 15 TB snapshot takes much longer and duplicates full cluster storage costs.',
      },
      examClues: [
        'Destructive schema-migration tests against a 15 TB dataset',
        'Spin up writable copy in minutes paying only for changed pages',
      ],
      serviceTakeaway:
        'Aurora Fast Database Cloning uses copy-on-write to produce isolated writable test/DR-drill clusters in minutes with minimal extra storage cost.',
    },
    source: 'verified',
  },
  {
    id: 'd2-25',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon EFS', 'EFS Replication'],
    scenario:
      'A stateful content publishing platform stores 12 TB of shared POSIX files on Amazon EFS in us-east-1. Disaster recovery policy requires maintaining an automatically synchronized read-only file system copy in us-west-2 with an RPO under 15 minutes and zero custom rsync cron scripts to maintain. Which feature meets this?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon EFS Replication to replicate the file system to a destination EFS in us-west-2.',
      },
      {
        id: 'b',
        text: 'Deploy an EC2 instance running cron-scheduled rsync over an inter-Region VPC peering connection.',
      },
      {
        id: 'c',
        text: 'Migrate the POSIX file share to Amazon EBS Multi-Attach volumes shared across both Regions.',
      },
      {
        id: 'd',
        text: 'Configure AWS DataSync scheduled tasks running once daily between us-east-1 and us-west-2 EFS.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EFS Replication natively replicates an EFS file system incrementally to a chosen destination Region (typically achieving an RPO of minutes, well under 15 minutes) with zero EC2 rsync servers or custom scripts.',
      optionBreakdown: {
        a: 'Correct. EFS Replication provides managed cross-Region POSIX file system synchronization without custom rsync scripts.',
        b: 'Incorrect. Maintaining rsync EC2 runners violates the zero-custom-scripts requirement and struggles at 12 TB scale.',
        c: 'Incorrect. EBS Multi-Attach works only within a single Availability Zone, never across Regions.',
        d: 'Incorrect. Daily scheduled DataSync tasks yield a 24-hour RPO, failing the under-15-minute RPO requirement.',
      },
      examClues: [
        '12 TB shared POSIX files on Amazon EFS',
        'Synchronized copy in another Region with RPO under 15 minutes and zero rsync scripts',
      ],
      serviceTakeaway:
        'Amazon EFS Replication natively maintains a cross-Region (or same-Region) replica file system with minutes-level RPO and no rsync infrastructure.',
    },
    source: 'verified',
  },
  {
    id: 'd2-26',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon FSx for NetApp ONTAP'],
    scenario:
      'An enterprise runs mixed Linux (NFS) and Windows (SMB) applications on-premises backed by NetApp ONTAP appliances using SnapMirror for disaster recovery. They need to migrate this shared file storage to AWS while preserving dual NFS+SMB access to the same data, Multi-AZ automatic failover, and native SnapMirror replication from on-premises. Which AWS storage service fits?',
    options: [
      {
        id: 'a',
        text: 'Amazon FSx for NetApp ONTAP deployed in a Multi-AZ configuration.',
      },
      {
        id: 'b',
        text: 'Deploy an Amazon EFS Standard file system across multiple AZs with SnapMirror integration.',
      },
      {
        id: 'c',
        text: 'Deploy Amazon FSx for Windows File Server in Multi-AZ mode for both SMB and NFSv4 clients.',
      },
      {
        id: 'd',
        text: 'Mount an Amazon S3 bucket via AWS Storage Gateway S3 File Gateway with SnapMirror enabled.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon FSx for NetApp ONTAP provides Multi-AZ HA storage supporting multiprotocol NFS, SMB, and iSCSI access simultaneously alongside native NetApp SnapMirror/FlexClone/deduplication features.',
      optionBreakdown: {
        a: 'Correct. FSx for NetApp ONTAP uniquely supports NFS + SMB + iSCSI multiprotocol access, Multi-AZ failover, and native SnapMirror.',
        b: 'Incorrect. EFS supports NFS only (no Windows SMB or NetApp SnapMirror).',
        c: 'Incorrect. FSx for Windows File Server supports SMB only, not Linux NFS or SnapMirror.',
        d: 'Incorrect. S3 File Gateway exposes S3 objects over NFS/SMB but does not support NetApp SnapMirror replication or Multi-AZ ONTAP failover.',
      },
      examClues: [
        'Mixed Linux (NFS) and Windows (SMB) accessing the same data',
        'NetApp ONTAP SnapMirror replication and Multi-AZ failover',
      ],
      serviceTakeaway:
        'FSx for NetApp ONTAP = multiprotocol (NFS + SMB + iSCSI) + SnapMirror + storage tiering/compression/dedup.',
    },
    source: 'verified',
  },
  {
    id: 'd2-27',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Storage Gateway'],
    scenario:
      'A hospital branch clinic generates medical imaging files on-premises that local workstations must open instantaneously over SMB with sub-millisecond LAN caching, while every saved file is backed asynchronously and durably into Amazon S3 for central cloud archiving and analytics. Which hybrid storage service provides this?',
    options: [
      {
        id: 'a',
        text: 'Deploy an AWS Storage Gateway Amazon S3 File Gateway appliance on-premises.',
      },
      {
        id: 'b',
        text: 'Deploy an AWS Snowcone device on-premises and ship it weekly to AWS for S3 ingestion.',
      },
      {
        id: 'c',
        text: 'Use AWS Direct Connect alone to mount S3 natively as a Windows SMB drive without a gateway.',
      },
      {
        id: 'd',
        text: 'Deploy an AWS Storage Gateway Tape Gateway appliance locally with virtual tapes in Amazon S3.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Storage Gateway (S3 File Gateway) runs as an on-premises VM/hardware appliance exposing NFS and SMB file shares with a local read/write cache while persisting files asynchronously as native S3 objects.',
      optionBreakdown: {
        a: 'Correct. S3 File Gateway provides low-latency local SMB caching backed durably by Amazon S3.',
        b: 'Incorrect. Physical Snowcone shipping takes days and does not provide continuous live SMB file access.',
        c: 'Incorrect. Amazon S3 does not speak SMB natively without a gateway or FSx integration.',
        d: 'Incorrect. Tape Gateway exposes an iSCSI virtual tape library (VTL) for backup software, not live SMB file shares for workstations.',
      },
      examClues: [
        'On-premises workstations opening SMB files with low-latency local LAN cache',
        'Files backed asynchronously as objects in Amazon S3',
      ],
      serviceTakeaway:
        'AWS Storage Gateway modes: S3 File Gateway (NFS/SMB -> S3 objects), FSx File Gateway (local cache for FSx Windows), Volume Gateway (iSCSI block volumes -> EBS snapshots), Tape Gateway (VTL -> S3/Glacier).',
    },
    source: 'verified',
  },
  {
    id: 'd2-28',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS DataSync', 'Amazon EFS'],
    scenario:
      'A media company needs to migrate 80 TB of active video projects from an on-premises NFS NAS into Amazon EFS over an existing AWS Direct Connect link. The transfer must automatically throttle bandwidth during business hours, retry transient network drops, preserve POSIX file metadata/permissions, and verify data integrity checksums. Which service should they run?',
    options: [
      {
        id: 'a',
        text: 'Deploy an AWS DataSync agent on-premises with a DataSync task targeting Amazon EFS.',
      },
      {
        id: 'b',
        text: 'Run parallel rsync commands from an on-premises Linux host over the Direct Connect link.',
      },
      {
        id: 'c',
        text: 'Configure an AWS Database Migration Service (DMS) replication instance targeting Amazon EFS.',
      },
      {
        id: 'd',
        text: 'Use AWS Transfer Family with SFTP endpoints to copy the 80 TB NFS mount directly to Amazon EFS.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS DataSync is built specifically for high-speed online migrations between on-premises NFS/SMB/HDFS/object stores and AWS Storage (S3, EFS, FSx) with built-in bandwidth throttling, TLS encryption, automatic retries, POSIX metadata preservation, and end-to-end checksum verification.',
      optionBreakdown: {
        a: 'Correct. DataSync automates incremental, checksum-verified, bandwidth-throttled online transfers from on-prem NFS to EFS.',
        b: 'Incorrect. Manual rsync scripts lack managed bandwidth scheduling, automatic resume/checksum verification, and centralized task orchestration across 80 TB.',
        c: 'Incorrect. AWS DMS migrates relational/NoSQL databases, not POSIX NFS file systems.',
        d: 'Incorrect. AWS Transfer Family provides managed SFTP/FTPS/AS2 file transfer endpoints rather than automated on-premises NFS crawling with bandwidth throttling.',
      },
      examClues: [
        'Migrate 80 TB from on-premises NFS NAS to Amazon EFS over Direct Connect',
        'Bandwidth throttling, automatic retries, POSIX metadata, and checksum verification',
      ],
      serviceTakeaway:
        'Use AWS DataSync for high-speed online file/object transfers (S3, EFS, FSx) with encryption, throttling, and checksum verification; use AWS Snow Family when offline physical shipping is needed.',
    },
    source: 'verified',
  },
  {
    id: 'd2-29',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Elastic Disaster Recovery (AWS DRS)'],
    scenario:
      'A healthcare provider runs legacy Windows and Linux VMware virtual machines on-premises and requires a disaster recovery target on AWS with sub-minute RPO and under 15-minute RTO. During normal operation, servers should replicate block-level changes continuously to low-cost staging EBS volumes without paying for full duplicate production EC2 instances until a failover drill or real outage occurs. Which service meets this?',
    options: [
      {
        id: 'a',
        text: 'Configure AWS Elastic Disaster Recovery (AWS DRS) with continuous replication to staging EBS volumes.',
      },
      {
        id: 'b',
        text: 'Provision identical 24/7 EC2 instances for all on-premises VMware VMs and replicate data via daily robocopy.',
      },
      {
        id: 'c',
        text: 'Back up VMware VMs nightly using AWS Backup into an S3 Glacier Deep Archive backup vault.',
      },
      {
        id: 'd',
        text: 'Use AWS Application Migration Service (MGN) for ongoing recurring DR failover drills and failback.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Elastic Disaster Recovery (AWS DRS) continuously replicates physical, virtual, or cloud servers at the block level to a minimal staging area in AWS (low steady-state cost, sub-minute RPO) and boots full EC2 instances in minutes during failover or non-disruptive DR drills, with automated failback.',
      optionBreakdown: {
        a: 'Correct. AWS DRS delivers sub-minute RPO, minutes-level RTO, low staging cost, and automated failback for VMware/physical servers.',
        b: 'Incorrect. 24/7 running EC2 duplicates cost far more and daily robocopy fails the sub-minute RPO mandate.',
        c: 'Incorrect. Glacier Deep Archive takes 12–48 hours to restore and fails the <15-minute RTO requirement.',
        d: 'Incorrect. AWS MGN is for one-way cutover migrations, whereas AWS DRS is purpose-built for ongoing DR replication, drills, and failback.',
      },
      examClues: [
        'On-premises VMware VMs needing DR on AWS',
        'Sub-minute RPO and <15-minute RTO without paying for idle duplicate EC2s',
      ],
      serviceTakeaway:
        'AWS Elastic Disaster Recovery (AWS DRS) = continuous block-level DR replication into AWS with low staging cost, fast failover/failback, and non-disruptive drills.',
    },
    source: 'verified',
  },
  {
    id: 'd2-30',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Route 53 ARC', 'Application Load Balancer'],
    scenario:
      'During a gray failure confined to a single Availability Zone (for example, packet loss affecting downstream dependencies inside us-east-1a), an internet-facing Application Load Balancer continues routing some user traffic into that impaired AZ. The operations team wants a 1-click (or automatic AWS-triggered) control to shift all load-balancer traffic away from the impaired AZ in seconds while scaling remaining AZs. What capability provides this?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon Route 53 ARC Zonal Shift and Zonal Autoshift on the Application Load Balancer.',
      },
      {
        id: 'b',
        text: 'Manually deregister all EC2 targets in us-east-1a and delete the us-east-1a subnet from the VPC.',
      },
      {
        id: 'c',
        text: 'Attach a Route 53 failover health check to the regional ALB alias record with a 10-second TTL.',
      },
      {
        id: 'd',
        text: 'Disable cross-zone load balancing on the Application Load Balancer target group settings.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Route 53 Application Recovery Controller (ARC) Zonal Shift lets operators immediately shift ALB/NLB/EKS traffic away from a single impaired AZ in seconds—and Zonal Autoshift lets AWS automatically shift traffic away whenever AWS telemetry detects an AZ impairment.',
      optionBreakdown: {
        a: 'Correct. Route 53 ARC Zonal Shift / Zonal Autoshift moves traffic cleanly away from an impaired AZ in seconds.',
        b: 'Incorrect. Deleting a subnet fails if resources exist, destroys permanent multi-AZ architecture, and is not a 1-click/automatic failover control.',
        c: 'Incorrect. Regional ALB alias health checks evaluate the entire ALB rather than draining a single impaired AZ, and still depend on DNS TTLs.',
        d: 'Incorrect. Disabling cross-zone load balancing can worsen uneven capacity across healthy AZs rather than draining the impaired AZ.',
      },
      examClues: [
        'Gray failure confined to a single Availability Zone',
        'Shift ALB traffic away from impaired AZ in seconds (1-click or automatic)',
      ],
      serviceTakeaway:
        'Route 53 ARC Zonal Shift (manual) and Zonal Autoshift (AWS-triggered) rapidly drain traffic away from an unhealthy Availability Zone without waiting on instance terminations or DNS TTLs.',
    },
    source: 'verified',
  },
  {
    id: 'd2-31',
    domain: 2,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon EC2 Auto Scaling'],
    scenario:
      'A Java enterprise application takes 12 minutes to boot, compile caches, and hydrate 40 GB of reference data before passing ALB health checks. Traffic also follows a strong, predictable morning surge every weekday at 08:30 AM. Which TWO EC2 Auto Scaling features ensure capacity is ready immediately at 08:30 AM and during sudden midday spikes?',
    options: [
      {
        id: 'a',
        text: 'Configure an EC2 Auto Scaling Warm Pool with pre-initialized instances in a Stopped state.',
      },
      {
        id: 'b',
        text: 'Enable EC2 Auto Scaling Predictive Scaling based on historical CloudWatch load metrics.',
      },
      {
        id: 'c',
        text: 'Configure a reactive EC2 Auto Scaling step scaling policy with a 15-minute cooldown period.',
      },
      {
        id: 'd',
        text: 'Set the Auto Scaling group HealthCheckGracePeriod to 30 seconds with ELB health checks enabled.',
      },
      {
        id: 'e',
        text: 'Use a single oversized On-Demand EC2 instance sized for peak load with Auto Scaling disabled.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'EC2 Auto Scaling Warm Pools pre-boot and hydrate slow-starting instances (holding them cheaply in Stopped/Hibernated state) so scale-out completes in seconds instead of 12 minutes. Predictive Scaling uses ML over historical metrics to launch capacity ahead of recurring daily peaks.',
      optionBreakdown: {
        a: 'Correct. Warm Pools pre-initialize slow 12-minute bootstrap instances so they enter service rapidly at scale-out.',
        b: 'Correct. Predictive Scaling proactively scales out ahead of recurring weekday morning surges.',
        c: 'Incorrect. Reactive scaling waits until CPU/load already spikes, leaving users stuck for 12 minutes.',
        d: 'Incorrect. A 30-second grace period kills 12-minute booting instances in an endless termination loop.',
        e: 'Incorrect. One single instance introduces a single point of failure with zero Multi-AZ elasticity.',
      },
      examClues: [
        'App takes 12 minutes to boot and hydrate 40 GB caches',
        'Predictable recurring surge at 08:30 AM',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Warm Pools = slash scale-out time for slow-booting instances (kept cheap in Stopped state); Predictive Scaling = ML-forecasted pre-scaling for recurring traffic patterns.',
    },
    source: 'verified',
  },
  {
    id: 'd2-32',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Application Load Balancer', 'Amazon EC2 Auto Scaling'],
    scenario:
      'During rolling deployments behind an Application Load Balancer, long-running HTTP upload requests that take up to 180 seconds are abruptly severed with 502 errors whenever old EC2 targets begin terminating. The ALB target group deregistration delay is currently set to 30 seconds. How should the architect prevent in-flight requests from dropping during scale-in or deployments?',
    options: [
      {
        id: 'a',
        text: 'Increase the ALB target group deregistration delay from 30 seconds to at least 200 seconds.',
      },
      {
        id: 'b',
        text: 'Reduce the ALB target group deregistration delay to 0 seconds and shorten the health check interval.',
      },
      {
        id: 'c',
        text: 'Disable ALB target group health checks and set the idle connection timeout to 10 seconds.',
      },
      {
        id: 'd',
        text: 'Configure ALB sticky sessions (duration-based cookies) with the 30-second deregistration delay.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'ALB Deregistration Delay (default 300s, configurable 0–3,600s) stops sending new requests to a draining target while allowing existing in-flight requests to complete cleanly before the target is removed and terminated.',
      optionBreakdown: {
        a: 'Correct. Setting Deregistration Delay > 180s lets long in-flight HTTP uploads finish gracefully before termination.',
        b: 'Incorrect. A 0-second deregistration delay immediately drops active TCP connections, worsening 502 errors.',
        c: 'Incorrect. Disabling health checks risks routing new traffic to broken targets, and a 10-second idle timeout drops long uploads.',
        d: 'Incorrect. Sticky sessions only route subsequent requests from a client to the same target; they do not extend draining beyond 30 seconds once deregistration starts.',
      },
      examClues: [
        '180-second HTTP requests severed with 502 during deployments',
        'Deregistration delay currently 30 seconds',
      ],
      serviceTakeaway:
        'Set ALB/NLB Target Group Deregistration Delay longer than your longest legitimate in-flight request so scale-in and deployments drain gracefully.',
    },
    source: 'verified',
  },
  {
    id: 'd2-33',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon CloudFront', 'Amazon S3'],
    scenario:
      'A news media site serves static articles globally via Amazon CloudFront backed by a primary S3 bucket in us-east-1. If S3 in us-east-1 returns HTTP 5xx errors during a regional incident, CloudFront must automatically fail over within the same request to a replicated secondary S3 bucket in eu-west-1—without waiting for DNS propagation. What CloudFront feature accomplishes this?',
    options: [
      {
        id: 'a',
        text: 'Configure a CloudFront Origin Group with us-east-1 primary, eu-west-1 secondary, and 5xx failover.',
      },
      {
        id: 'b',
        text: 'Place an Amazon Route 53 weighted DNS record between the two S3 website URLs behind one CloudFront origin.',
      },
      {
        id: 'c',
        text: 'Deploy a CloudFront Function to dynamically rewrite the S3 origin domain after receiving HTTP 5xx errors.',
      },
      {
        id: 'd',
        text: 'Place an Application Load Balancer in front of both cross-Region S3 buckets behind one CloudFront origin.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'A CloudFront Origin Group defines a primary and secondary origin plus HTTP error status codes (500, 502, 503, 504, 403, 404) that trigger automatic, per-request edge failover to the secondary origin with zero DNS delay.',
      optionBreakdown: {
        a: 'Correct. CloudFront Origin Groups fail over instantaneously at the edge on configured 5xx origin errors.',
        b: 'Incorrect. Weighted DNS splits traffic unconditionally rather than failing over on 5xx errors and suffers DNS caching lag.',
        c: 'Incorrect. CloudFront Functions run at the viewer request/response stages only and cannot reroute origin requests after receiving an origin 5xx error.',
        d: 'Incorrect. ALBs are regional and cannot target cross-Region S3 buckets directly.',
      },
      examClues: [
        'Primary S3 in us-east-1, replicated S3 in eu-west-1',
        'Fail over automatically on HTTP 5xx without DNS propagation delay',
      ],
      serviceTakeaway:
        'Use CloudFront Origin Groups (paired with S3 CRR + OAC) for instant edge failover between primary and backup origins on 5xx responses.',
    },
    source: 'verified',
  },
  {
    id: 'd2-34',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Direct Connect', 'AWS Site-to-Site VPN'],
    scenario:
      'An insurance firm connects its headquarters to an AWS Transit Gateway using a single AWS Direct Connect link. Management requires encrypted backup connectivity that activates automatically if the Direct Connect fiber is cut, without waiting weeks to install a second physical fiber circuit. What is the fastest resilient backup architecture?',
    options: [
      {
        id: 'a',
        text: 'Attach an AWS Site-to-Site VPN with BGP to the Transit Gateway and prefer Direct Connect via AS_PATH.',
      },
      {
        id: 'b',
        text: 'Create a second Direct Connect virtual interface (VIF) over the same physical Direct Connect circuit.',
      },
      {
        id: 'c',
        text: 'Order a second physical Direct Connect dedicated circuit from a different colocation facility.',
      },
      {
        id: 'd',
        text: 'Configure a VPC Peering connection between the on-premises border router and the AWS Transit Gateway.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'An AWS Site-to-Site VPN (which includes two redundant IPsec tunnels across separate AWS endpoints) provisions in minutes over the public internet and pairs cleanly with BGP routing as an encrypted automatic failover path behind Direct Connect.',
      optionBreakdown: {
        a: 'Correct. Site-to-Site VPN provisions quickly with dual tunnels and BGP automatic failover behind Direct Connect.',
        b: 'Incorrect. A second virtual interface over the same physical Direct Connect port still goes down if the underlying fiber is cut.',
        c: 'Incorrect. Ordering and provisioning a second physical fiber circuit takes weeks, violating the rapid deployment requirement.',
        d: 'Incorrect. VPC Peering connects two AWS VPCs, not an on-premises datacenter router.',
      },
      examClues: [
        'Single AWS Direct Connect link',
        'Encrypted backup connectivity activating automatically without waiting weeks for new fiber',
      ],
      serviceTakeaway:
        'For fast, cost-effective resilience behind a single Direct Connect circuit, add an AWS Site-to-Site VPN (dual IPsec tunnels + BGP); for maximum mission-critical uptime, deploy dual Direct Connect circuits at two locations.',
    },
    source: 'verified',
  },
  {
    id: 'd2-35',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'S3 Cross-Region Replication'],
    scenario:
      'A company replicates an S3 versioned bucket from us-east-1 to us-west-2 using S3 Cross-Region Replication (CRR). By default, if a user issues a standard DELETE request on an object in us-east-1 (creating a delete marker), how does CRR protect the backup bucket in us-west-2 from accidental mass deletions?',
    options: [
      {
        id: 'a',
        text: 'CRR skips delete markers by default and never replicates permanent version-ID deletes.',
      },
      {
        id: 'b',
        text: 'By default, S3 CRR immediately purges all prior versions in the destination bucket within 1 second.',
      },
      {
        id: 'c',
        text: 'S3 CRR automatically transitions deleted objects in the destination bucket to S3 Glacier Deep Archive.',
      },
      {
        id: 'd',
        text: 'S3 CRR replicates delete markers by default unless S3 Object Lock is enabled on the destination.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'By default in S3 Replication (CRR/SRR), delete markers created by standard DELETE calls are NOT replicated to the destination bucket—and explicit permanent version-ID deletions are never replicated—protecting replicas from accidental or malicious deletions.',
      optionBreakdown: {
        a: 'Correct. Default CRR skips delete markers and never propagates permanent version-ID deletes, protecting the replica.',
        b: 'Incorrect. S3 CRR intentionally avoids propagating deletes by default to prevent cascading accidental data loss.',
        c: 'Incorrect. S3 CRR does not automatically transition deleted objects into S3 Glacier Deep Archive.',
        d: 'Incorrect. Delete marker replication is disabled by default and must be explicitly enabled; Object Lock is not required to skip delete markers.',
      },
      examClues: [
        'S3 Cross-Region Replication (CRR) between versioned buckets',
        'Default delete-marker behavior protecting against accidental deletions',
      ],
      serviceTakeaway:
        'Remember this frequent SAA-C03 detail: S3 CRR/SRR does NOT replicate delete markers by default (you must opt in explicitly) and NEVER replicates permanent version-ID deletes.',
    },
    source: 'verified',
  },
  {
    id: 'd2-36',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon EventBridge', 'EventBridge Archive & Replay'],
    scenario:
      'A billing consumer Lambda subscribing to an Amazon EventBridge custom event bus shipped a bug that silently dropped 6 hours of InvoiceCreated events yesterday before the fix was deployed. The team wants to automatically retain a durable record of past events on EventBridge and re-feed yesterday’s 6-hour window back into only the billing rule without asking upstream producers to resend anything. Which EventBridge feature solves this?',
    options: [
      {
        id: 'a',
        text: 'Enable an EventBridge Archive on the bus and run an EventBridge Replay targeting the billing rule.',
      },
      {
        id: 'b',
        text: 'Configure an EventBridge Pipe to read AWS CloudTrail logs and replay yesterday’s missing events.',
      },
      {
        id: 'c',
        text: 'Query the Amazon SQS FIFO deduplication cache to recover messages deleted during yesterday’s window.',
      },
      {
        id: 'd',
        text: 'Configure an Amazon EventBridge Scheduler one-time rule to request upstream producers to resend events.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EventBridge Archive records events flowing through an event bus for a configured retention period, and EventBridge Replay lets you replay a specific time range of archived events directly to the bus or a specific rule.',
      optionBreakdown: {
        a: 'Correct. EventBridge Archive + Replay recovers cleanly from downstream consumer bugs by replaying exact historical windows.',
        b: 'Incorrect. CloudTrail records AWS API control events, not custom application InvoiceCreated payloads.',
        c: 'Incorrect. Once an SQS message is deleted after successful Lambda return, SQS cannot replay it.',
        d: 'Incorrect. Asking upstream producers to resend violates the scenario constraint and EventBridge Scheduler does not store past bus events.',
      },
      examClues: [
        'Downstream consumer bug dropped 6 hours of EventBridge events',
        'Replay yesterday’s 6-hour window back into one rule without upstream resends',
      ],
      serviceTakeaway:
        'Enable EventBridge Archive on critical event buses so EventBridge Replay can re-drive historical events whenever a downstream consumer bug occurs.',
    },
    source: 'verified',
  },
  {
    id: 'd2-37',
    domain: 2,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon EKS Auto Mode', 'Amazon EKS'],
    scenario:
      'A logistics startup runs mission-critical microservices on Amazon EKS across three Availability Zones. Previously, an unhealthy EC2 worker node or uneven AZ pod distribution caused outages until engineers intervened manually. Using Amazon EKS Auto Mode, which TWO resilience behaviors are handled automatically by AWS?',
    options: [
      {
        id: 'a',
        text: 'Automated node health monitoring, unhealthy node replacement, and multi-AZ compute provisioning.',
      },
      {
        id: 'b',
        text: 'Automated node rotation with patched OS AMIs and managed load-balancer and EBS CSI controllers.',
      },
      {
        id: 'c',
        text: 'Automatic migration of in-cluster stateful databases into multi-Region Amazon Aurora DSQL clusters.',
      },
      {
        id: 'd',
        text: 'Automatic conversion of Kubernetes Deployments into AWS Lambda Durable Functions across AZs.',
      },
      {
        id: 'e',
        text: 'Automatic generation of application PodDisruptionBudgets and container HTTP readiness probes.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon EKS Auto Mode automatically monitors node health, replaces failed compute nodes, balances capacity across AZs, rotates nodes onto patched AMIs, and manages core cluster controllers (such as AWS Load Balancer Controller and EBS CSI).',
      optionBreakdown: {
        a: 'Correct. EKS Auto Mode automatically replaces unhealthy nodes and provisions compute across AZs.',
        b: 'Correct. AWS handles OS AMI patching and core cluster infrastructure controllers automatically.',
        c: 'Incorrect. EKS Auto Mode manages Kubernetes cluster infrastructure, not external Aurora database architecture.',
        d: 'Incorrect. EKS Auto Mode runs standard Kubernetes pods, not Lambda transpilation.',
        e: 'Incorrect. Application-level PodDisruptionBudgets and readiness probes must still be defined by the application team.',
      },
      examClues: [
        'Mission-critical EKS across three Availability Zones',
        'Unhealthy worker node recovery and patched OS/controllers managed by AWS',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Amazon EKS Auto Mode automates Kubernetes node provisioning, AZ balancing, unhealthy node replacement, OS patching, and core cluster add-ons.',
    },
    source: 'verified',
  },
  {
    id: 'd2-38',
    domain: 2,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Lambda Durable Functions', 'AWS Step Functions'],
    scenario:
      'A travel booking microservice executes a 3-step saga in TypeScript inside AWS Lambda: reserve flight, reserve hotel, and charge credit card. If the credit card step fails after the hotel reservation succeeded, the workflow must reliably execute compensating cancellations for the hotel and flight—even across transient Lambda container restarts—using native code checkpoints without maintaining an external state database or ASL JSON. What Lambda capability supports this?',
    options: [
      {
        id: 'a',
        text: 'AWS Lambda Durable Functions using durable steps and checkpointed compensation handlers.',
      },
      {
        id: 'b',
        text: 'Storing step progress in global JavaScript variables inside the Lambda execution environment.',
      },
      {
        id: 'c',
        text: 'Chaining Amazon SQS Standard messages without external state tracking or durable checkpoints.',
      },
      {
        id: 'd',
        text: 'Deploying the TypeScript saga workflow inside Amazon CloudFront Functions at AWS edge locations.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lambda Durable Functions checkpoint every completed step automatically in durable execution logs, allowing developers to implement reliable sagas, retries, and compensating rollbacks directly in TypeScript or Python with zero external state-DB boilerplate.',
      optionBreakdown: {
        a: 'Correct. Lambda Durable Functions persist checkpoints across interruptions so multi-step sagas and compensations run reliably in code.',
        b: 'Incorrect. In-memory Lambda globals are wiped whenever a container recycles or fails mid-execution.',
        c: 'Incorrect. Stateless SQS triggers without durable checkpointing cannot coordinate multi-step rollback sagas reliably.',
        d: 'Incorrect. CloudFront Functions run sub-millisecond edge HTTP scripts and cannot run transactional backend sagas.',
      },
      examClues: [
        '3-step saga in TypeScript inside AWS Lambda with compensating rollbacks',
        'Survive restarts using native code checkpoints without external DB or ASL JSON',
      ],
      serviceTakeaway:
        'AWS Lambda Durable Functions bring checkpointed saga orchestration, retries, and long waits natively into TypeScript and Python Lambda functions.',
    },
    source: 'verified',
  },
  {
    id: 'd2-39',
    domain: 2,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Route 53', 'Amazon CloudFront'],
    scenario:
      'A stateless global REST API runs identically in us-east-1, eu-central-1, and ap-southeast-1 behind regional Application Load Balancers. End users must be automatically routed to whichever healthy Region gives them the lowest network round-trip time, and failed Regions must be removed automatically via health checks. Which Route 53 routing policy meets this?',
    options: [
      {
        id: 'a',
        text: 'Configure Amazon Route 53 Latency routing records with health checks for each regional ALB.',
      },
      {
        id: 'b',
        text: 'Configure an Amazon Route 53 Geolocation routing policy for each continent without health checks.',
      },
      {
        id: 'c',
        text: 'Configure an Amazon Route 53 Simple routing policy with all three regional ALB IP records.',
      },
      {
        id: 'd',
        text: 'Configure an Amazon Route 53 Weighted routing policy assigning weights of 100, 0, and 0.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Route 53 Latency routing routes end users to the AWS Region offering the lowest measured network latency and automatically skips unhealthy endpoints when paired with Route 53 health checks.',
      optionBreakdown: {
        a: 'Correct. Latency routing + health checks directs users to the fastest healthy AWS Region automatically.',
        b: 'Incorrect. Geolocation routes by country/continent boundaries (even if another Region has lower latency) and skipping health checks routes users to dead Regions.',
        c: 'Incorrect. Simple routing does not support health checks or latency optimization.',
        d: 'Incorrect. 100/0/0 weighted routing sends all traffic to one Region rather than routing globally by latency.',
      },
      examClues: [
        'Identical APIs in us-east-1, eu-central-1, and ap-southeast-1',
        'Lowest network round-trip time and automatic removal of failed Regions',
      ],
      serviceTakeaway:
        'Route 53 routing policy cheat sheet: Latency = fastest AWS Region; Geolocation = strict country/region compliance; Geoproximity = physical distance + bias; Failover = active-passive DR.',
    },
    source: 'verified',
  },
];

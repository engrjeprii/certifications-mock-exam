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
        text: 'Enable BisectBatchOnFunctionError on the Lambda Kinesis Event Source Mapping so Lambda splits failing batches in half to isolate the poison record.',
      },
      {
        id: 'b',
        text: 'Configure MaximumRetryAttempts and an OnFailure destination (Amazon SQS or SNS) on the Event Source Mapping to quarantine unprocessable records.',
      },
      {
        id: 'c',
        text: 'Increase the Lambda timeout to 15 minutes so the malformed JSON retries longer.',
      },
      {
        id: 'd',
        text: 'Disable Kinesis shard iterators whenever an exception is thrown.',
      },
      {
        id: 'e',
        text: 'Set Kinesis retention to 24 hours so failing batches expire faster.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'For stream Event Source Mappings (Kinesis and DynamoDB Streams), enabling `BisectBatchOnFunctionError` isolates individual poison records by splitting failing batches, while `MaximumRetryAttempts` + `DestinationConfig` (`OnFailure` to SQS/SNS) moves unrecoverable records out of the shard so healthy traffic resumes.',
      optionBreakdown: {
        a: 'Correct. Bisecting failing batches isolates single bad records without blocking neighboring valid records.',
        b: 'Correct. Capping retries and routing failed batches to an SQS/SNS OnFailure destination prevents infinite shard stalls.',
        c: 'Incorrect. Longer timeouts do not fix malformed JSON payloads and waste compute.',
        d: 'Incorrect. Stopping the shard iterator halts all stream processing.',
        e: 'Incorrect. Shortening retention loses data silently rather than quarantining bad records for inspection.',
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
        text: 'Increase the queue VisibilityTimeout above 3 minutes (or extend it dynamically via ChangeMessageVisibility heartbeats).',
      },
      {
        id: 'c',
        text: 'Set ReceiveMessageWaitTimeSeconds to 0 seconds and decrease VisibilityTimeout to 5 seconds.',
      },
      {
        id: 'd',
        text: 'Convert the queue to Amazon SNS to hold messages until workers call DeleteMessage.',
      },
      {
        id: 'e',
        text: 'Enable MessageRetentionPeriod of 60 seconds so idle messages vanish overnight.',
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
        d: 'Incorrect. SNS is push pub/sub and does not support pull-based worker VisibilityTimeout.',
        e: 'Incorrect. Deleting messages after 60 seconds causes data loss.',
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
        text: 'Amazon MQ configured as an Active/Standby broker deployment across two Availability Zones.',
      },
      {
        id: 'b',
        text: 'Amazon SQS FIFO with an Amazon API Gateway WebSocket adapter.',
      },
      {
        id: 'c',
        text: 'Amazon EventBridge Event Bus with custom JMS schemas.',
      },
      {
        id: 'd',
        text: 'Amazon Kinesis Data Streams On-Demand.',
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
        text: 'Amazon Managed Streaming for Apache Kafka (Amazon MSK) deployed across three Availability Zones with MSK Replicator for cross-Region DR.',
      },
      {
        id: 'b',
        text: 'Amazon SQS Standard queues paired with EventBridge.',
      },
      {
        id: 'c',
        text: 'Amazon Kinesis Data Firehose writing directly to S3.',
      },
      {
        id: 'd',
        text: 'Amazon MQ for RabbitMQ.',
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
        text: 'Fix the stream at 2 provisioned shards and run a weekly cron check.',
      },
      {
        id: 'c',
        text: 'Replace Kinesis Data Streams with a Single-AZ RDS PostgreSQL table.',
      },
      {
        id: 'd',
        text: 'Add an Application Load Balancer in front of the Kinesis shards.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Kinesis Data Streams On-Demand mode eliminates manual shard provisioning and automatically scales read/write throughput capacity up to hundreds of MB/s as streaming traffic surges.',
      optionBreakdown: {
        a: 'Correct. Kinesis On-Demand scales shards automatically in response to sudden streaming spikes.',
        b: 'Incorrect. 2 provisioned shards cap at 2 MB/s write throughput and guarantee throttling during a 150 MB/s surge.',
        c: 'Incorrect. Single-AZ RDS cannot ingest 150 MB/s of unordered clickstream events cleanly and lacks HA.',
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
        text: 'Enable DynamoDB Point-in-Time Recovery (PITR) and restore the table to the timestamp just prior to the buggy script.',
      },
      {
        id: 'b',
        text: 'Rely on weekly manual on-demand DynamoDB backups.',
      },
      {
        id: 'c',
        text: 'Enable DynamoDB Time to Live (TTL) set to 35 days.',
      },
      {
        id: 'd',
        text: 'Configure DynamoDB DAX to roll back deleted items.',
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
        text: 'Use Amazon Aurora Backtrack (when enabled on Aurora MySQL) to rewind the existing cluster in-place to a prior timestamp within seconds.',
      },
      {
        id: 'b',
        text: 'Use Amazon RDS Multi-AZ standby promotion to undo the SQL UPDATE.',
      },
      {
        id: 'c',
        text: 'Restore a 10 TB snapshot to a new RDS instance and copy rows over via mysqldump.',
      },
      {
        id: 'd',
        text: 'Enable Aurora Read Replicas to automatically reject UPDATEs without WHERE clauses.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Aurora Backtrack (available on Aurora MySQL) rewinds an existing cluster in-place to a specific point in time (up to a configured 72-hour window) in seconds—without provisioning a new cluster or changing endpoints.',
      optionBreakdown: {
        a: 'Correct. Aurora Backtrack rewinds the existing Aurora MySQL cluster in-place in seconds with no new cluster restore needed.',
        b: 'Incorrect. Multi-AZ failover/promotion replicates the committed UPDATE to the standby too; it does not rewind logical data mistakes.',
        c: 'Incorrect. Restoring and copying 10 TB takes far longer and creates a separate cluster endpoint.',
        d: 'Incorrect. Read Replicas serve read traffic; they do not intercept or roll back writer DML mistakes.',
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
        text: 'Point the destructive QA migration tests directly at an Aurora Read Replica.',
      },
      {
        id: 'c',
        text: 'Export the 15 TB database to CSV files in S3 and import them via pg_restore daily.',
      },
      {
        id: 'd',
        text: 'Attach the production EBS volume simultaneously to a second RDS instance.',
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
        d: 'Incorrect. Aurora uses distributed cluster storage, not raw single-attach EBS volumes.',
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
        text: 'Enable Amazon EFS Replication to replicate the file system continuously to a destination EFS file system in us-west-2.',
      },
      {
        id: 'b',
        text: 'Launch an EC2 instance running rsync in a loop across an inter-Region VPC peering link.',
      },
      {
        id: 'c',
        text: 'Switch the workload to Amazon EBS Multi-Attach across us-east-1 and us-west-2.',
      },
      {
        id: 'd',
        text: 'Use S3 Cross-Region Replication directly on EFS mount targets.',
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
        d: 'Incorrect. S3 CRR replicates S3 buckets, not EFS file systems.',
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
        text: 'Amazon EFS Standard, which supports native SMB and NetApp SnapMirror.',
      },
      {
        id: 'c',
        text: 'Amazon FSx for Windows File Server for Linux NFSv4 mounts.',
      },
      {
        id: 'd',
        text: 'Amazon S3 Glacier Instant Retrieval mounted via iSCSI.',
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
        d: 'Incorrect. S3 is an object store, not a block iSCSI / SMB / NFS SnapMirror appliance.',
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
        text: 'Order AWS Snowcone devices weekly and mail them back and forth.',
      },
      {
        id: 'c',
        text: 'Use AWS Direct Connect alone to mount S3 natively as a Windows SMB drive without a gateway.',
      },
      {
        id: 'd',
        text: 'Replace local workstations with Amazon EC2 Instance Store volumes.',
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
        d: 'Incorrect. EC2 Instance Store lives in AWS regions and is ephemeral, not an on-premises clinic SMB cache.',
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
        text: 'Deploy an AWS DataSync agent on-premises and create a scheduled DataSync task targeting Amazon EFS.',
      },
      {
        id: 'b',
        text: 'Run an unthrottled scp command from a single workstation.',
      },
      {
        id: 'c',
        text: 'Use AWS DMS to migrate POSIX NFS video directories into EFS.',
      },
      {
        id: 'd',
        text: 'Configure Amazon Kinesis Data Firehose to stream 80 TB of binary NFS shares.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS DataSync is built specifically for high-speed online migrations between on-premises NFS/SMB/HDFS/object stores and AWS Storage (S3, EFS, FSx) with built-in bandwidth throttling, TLS encryption, automatic retries, POSIX metadata preservation, and end-to-end checksum verification.',
      optionBreakdown: {
        a: 'Correct. DataSync automates incremental, checksum-verified, bandwidth-throttled online transfers from on-prem NFS to EFS.',
        b: 'Incorrect. Standard scp saturates links, lacks incremental sync/throttling, and struggles with 80 TB retries.',
        c: 'Incorrect. AWS DMS migrates databases, not NFS file systems.',
        d: 'Incorrect. Data Firehose handles streaming event records, not POSIX file-system migrations.',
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
        text: 'Configure AWS Elastic Disaster Recovery (AWS DRS) to replicate on-premises servers continuously to lightweight staging storage and launch full EC2 instances only on failover.',
      },
      {
        id: 'b',
        text: 'Provision identical 24/7 running EC2 instances for every on-premises VM and sync daily with robocopy.',
      },
      {
        id: 'c',
        text: 'Use AWS Backup Vault Lock alone on S3 Glacier Deep Archive.',
      },
      {
        id: 'd',
        text: 'Use AWS Application Migration Service (MGN) specifically for recurring failover drills and failback.',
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
        text: 'Enable Amazon Route 53 Application Recovery Controller (ARC) Zonal Shift and Zonal Autoshift on the Application Load Balancer.',
      },
      {
        id: 'b',
        text: 'Delete the us-east-1a subnet from the VPC permanently.',
      },
      {
        id: 'c',
        text: 'Wait for Route 53 global DNS TTL caches to expire across all continents.',
      },
      {
        id: 'd',
        text: 'Turn off ALB cross-zone load balancing.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Route 53 Application Recovery Controller (ARC) Zonal Shift lets operators immediately shift ALB/NLB/EKS traffic away from a single impaired AZ in seconds—and Zonal Autoshift lets AWS automatically shift traffic away whenever AWS telemetry detects an AZ impairment.',
      optionBreakdown: {
        a: 'Correct. Route 53 ARC Zonal Shift / Zonal Autoshift moves traffic cleanly away from an impaired AZ in seconds.',
        b: 'Incorrect. Deleting a subnet fails if resources exist and destroys permanent multi-AZ architecture.',
        c: 'Incorrect. Regional DNS does not selectively drain a single AZ behind an ALB during a single-AZ gray failure.',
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
        text: 'Configure an EC2 Auto Scaling Warm Pool keeping pre-initialized instances in a Stopped state ready to attach in seconds.',
      },
      {
        id: 'b',
        text: 'Enable EC2 Auto Scaling Predictive Scaling to analyze historical CloudWatch load and proactively scale out ahead of the daily 08:30 AM surge.',
      },
      {
        id: 'c',
        text: 'Use simple reactive step scaling with a 15-minute cooldown period only.',
      },
      {
        id: 'd',
        text: 'Set the ASG HealthCheckGracePeriod to 30 seconds so slow-booting instances terminate early.',
      },
      {
        id: 'e',
        text: 'Deploy a single oversized EC2 instance with Auto Scaling disabled.',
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
        text: 'Increase the ALB target group Deregistration Delay (connection draining) to at least 200 seconds (up to 3,600s max) so in-flight requests finish before target termination.',
      },
      {
        id: 'b',
        text: 'Decrease the Deregistration Delay to 0 seconds so targets terminate immediately.',
      },
      {
        id: 'c',
        text: 'Disable ALB health checks during rolling deployments.',
      },
      {
        id: 'd',
        text: 'Switch the ALB to an S3 static website endpoint.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'ALB Deregistration Delay (default 300s, configurable 0–3,600s) stops sending new requests to a draining target while allowing existing in-flight requests to complete cleanly before the target is removed and terminated.',
      optionBreakdown: {
        a: 'Correct. Setting Deregistration Delay > 180s lets long in-flight HTTP uploads finish gracefully before termination.',
        b: 'Incorrect. 0 seconds immediately drops active TCP connections, worsening 502 errors.',
        c: 'Incorrect. Disabling health checks risks routing new traffic to broken instances without draining active ones cleanly.',
        d: 'Incorrect. Static websites cannot run dynamic backend uploads or rolling compute deployments.',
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
        text: 'Configure a CloudFront Origin Group containing the us-east-1 bucket as primary and eu-west-1 bucket as secondary, with failover criteria set to HTTP 500/502/503/504.',
      },
      {
        id: 'b',
        text: 'Place an Amazon Route 53 weighted DNS record between the two S3 website URLs behind one CloudFront origin.',
      },
      {
        id: 'c',
        text: 'Use CloudFront Functions to copy all S3 objects into browser localStorage.',
      },
      {
        id: 'd',
        text: 'Attach an ALB in front of both cross-Region S3 buckets.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'A CloudFront Origin Group defines a primary and secondary origin plus HTTP error status codes (500, 502, 503, 504, 403, 404) that trigger automatic, per-request edge failover to the secondary origin with zero DNS delay.',
      optionBreakdown: {
        a: 'Correct. CloudFront Origin Groups fail over instantaneously at the edge on configured 5xx origin errors.',
        b: 'Incorrect. Weighted DNS splits traffic unconditionally rather than failing over on 5xx errors and suffers DNS caching lag.',
        c: 'Incorrect. CloudFront Functions cannot copy entire S3 buckets into browser localStorage.',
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
        text: 'Provision an AWS Site-to-Site VPN connection (with two IPsec tunnels and BGP) as a failover backup to Direct Connect, preferring Direct Connect via BGP AS_PATH.',
      },
      {
        id: 'b',
        text: 'Rely on a single Direct Connect virtual interface because AWS fibers never suffer physical cuts.',
      },
      {
        id: 'c',
        text: 'Create an S3 VPC Gateway Endpoint on the on-premises firewall.',
      },
      {
        id: 'd',
        text: 'Configure VPC Peering between the on-premises router and the Transit Gateway.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'An AWS Site-to-Site VPN (which includes two redundant IPsec tunnels across separate AWS endpoints) provisions in minutes over the public internet and pairs cleanly with BGP routing as an encrypted automatic failover path behind Direct Connect.',
      optionBreakdown: {
        a: 'Correct. Site-to-Site VPN provisions quickly with dual tunnels and BGP automatic failover behind Direct Connect.',
        b: 'Incorrect. A single physical Direct Connect connection is a single point of failure for local fiber cuts or customer router outages.',
        c: 'Incorrect. S3 Gateway Endpoints operate only inside AWS VPCs.',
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
        text: 'By default, S3 CRR does not replicate delete markers (and never replicates permanent version-ID deletes), preserving the objects in the destination bucket unless delete-marker replication is explicitly enabled.',
      },
      {
        id: 'b',
        text: 'By default, S3 CRR immediately purges all prior versions in the destination bucket within 1 second.',
      },
      {
        id: 'c',
        text: 'S3 CRR automatically converts deleted objects into S3 Tables.',
      },
      {
        id: 'd',
        text: 'S3 CRR deletes the destination bucket whenever versioning is enabled.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'By default in S3 Replication (CRR/SRR), delete markers created by standard DELETE calls are NOT replicated to the destination bucket—and explicit permanent version-ID deletions are never replicated—protecting replicas from accidental or malicious deletions.',
      optionBreakdown: {
        a: 'Correct. Default CRR skips delete markers and never propagates permanent version-ID deletes, protecting the replica.',
        b: 'Incorrect. S3 CRR intentionally avoids propagating deletes by default to prevent cascading accidental data loss.',
        c: 'Incorrect. S3 Tables is a separate Apache Iceberg storage feature unrelated to delete markers.',
        d: 'Incorrect. Versioning is a strict prerequisite for S3 CRR, not a deletion trigger.',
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
        text: 'Configure an EventBridge Archive on the event bus and run an EventBridge Replay targeting the billing rule for yesterday’s 6-hour window.',
      },
      {
        id: 'b',
        text: 'Enable EventBridge Pipes to query CloudTrail logs and synthesize missing events.',
      },
      {
        id: 'c',
        text: 'Use Amazon SQS FIFO deduplication to retrieve messages already deleted 24 hours ago.',
      },
      {
        id: 'd',
        text: 'Increase Lambda memory to 10 GB so yesterday’s dropped events reappear.',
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
        d: 'Incorrect. Lambda memory sizing does not recover dropped historical events.',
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
        text: 'Automated node health monitoring, repair/replacement of unhealthy worker nodes, and automatic compute provisioning across Availability Zones.',
      },
      {
        id: 'b',
        text: 'Automated replacement of nodes with patched, immutable OS AMIs and managed core controllers (load balancing, EBS CSI storage, DNS).',
      },
      {
        id: 'c',
        text: 'Rewriting single-AZ stateful databases into multi-Region Aurora DSQL clusters automatically.',
      },
      {
        id: 'd',
        text: 'Automatically translating Kubernetes YAML manifests into AWS Lambda Durable Functions.',
      },
      {
        id: 'e',
        text: 'Eliminating the need for readiness probes or PodDisruptionBudgets in Kubernetes.',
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
        e: 'Incorrect. Application-level PodDisruptionBudgets and readiness probes remain essential Kubernetes best practices.',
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
        text: 'Calling Amazon SQS Standard without retry tracking inside a 10-second Lambda.',
      },
      {
        id: 'd',
        text: 'Using CloudFront Functions to orchestrate multi-step payment sagas.',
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
        text: 'Amazon Route 53 Latency routing policy with health checks attached to each regional ALB record.',
      },
      {
        id: 'b',
        text: 'Amazon Route 53 Geolocation routing policy without health checks.',
      },
      {
        id: 'c',
        text: 'Amazon Route 53 Simple routing policy with three A records.',
      },
      {
        id: 'd',
        text: 'Amazon Route 53 Weighted routing set to 100/0/0.',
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

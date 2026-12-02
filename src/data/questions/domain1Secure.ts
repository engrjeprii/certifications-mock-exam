import type { Question } from '../../types/question';

export const DOMAIN_1_QUESTIONS: Question[] = [
  {
    id: 'd1-01',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon CloudFront VPC Origins', 'Application Load Balancer'],
    scenario:
      'A solutions architect is designing a web application hosted behind an Application Load Balancer (ALB) in private subnets. The security team requires that the ALB have no public IP address and accept traffic only through Amazon CloudFront, without configuring custom secret headers or maintaining NAT/edge proxies. What is the most secure, lowest-overhead architecture?',
    options: [
      {
        id: 'a',
        text: 'Place the ALB in private subnets and configure an Amazon CloudFront VPC origin targeting the ALB.',
      },
      {
        id: 'b',
        text: 'Keep the ALB internet-facing in public subnets and restrict its security group to the CloudFront managed prefix list.',
      },
      {
        id: 'c',
        text: 'Deploy an AWS Network Firewall in front of a public ALB and validate an X-Origin-Verify custom header.',
      },
      {
        id: 'd',
        text: 'Expose the private ALB through an API Gateway HTTP API using a VPC link and route CloudFront to API Gateway.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon CloudFront VPC origins allow CloudFront to reach an ALB, NLB, or EC2 instance placed inside private subnets without exposing a public IP or managing custom verification headers. CloudFront manages the private network interface integration directly, eliminating public origin attack surface and operational glue.',
      optionBreakdown: {
        a: 'Correct. CloudFront VPC origins natively connect CloudFront directly to private-subnet ALBs with zero public IP exposure.',
        b: 'Incorrect. An internet-facing ALB still requires a public subnet and public IP address, violating the no-public-IP requirement.',
        c: 'Incorrect. This adds unnecessary cost and complexity while still leaving the ALB publicly addressable.',
        d: 'Incorrect. Adding API Gateway solely to proxy CloudFront to a private ALB introduces latency, payload limits, and extra per-request charges.',
      },
      examClues: [
        'ALB in private subnets with no public IP address',
        'Accept traffic only through Amazon CloudFront',
        'Without configuring custom secret headers',
      ],
      serviceTakeaway:
        'CloudFront VPC Origins replace the old pattern of placing an ALB in public subnets restricted by the CloudFront prefix list and a custom X-Origin-Verify header. Keep origin ALBs/NLBs in private subnets whenever CloudFront fronts the workload.',
    },
    source: 'verified',
  },
  {
    id: 'd1-02',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon CloudFront', 'Origin Access Control (OAC)', 'Amazon S3'],
    scenario:
      'A media company distributes private video thumbnails stored in an Amazon S3 bucket encrypted with an AWS KMS customer managed key (CMK) through Amazon CloudFront. Users must only access objects via CloudFront URLs, and direct S3 access must be blocked. Which configuration meets these requirements?',
    options: [
      {
        id: 'a',
        text: 'Enable CloudFront Origin Access Control (OAC) on the S3 origin and grant CloudFront s3:GetObject and kms:Decrypt policy permissions.',
      },
      {
        id: 'b',
        text: 'Enable S3 static website hosting on the bucket and restrict the bucket policy with an aws:Referer condition matching the CloudFront domain.',
      },
      {
        id: 'c',
        text: 'Create an S3 Access Point restricted to a private VPC and configure CloudFront to use the access point alias as the origin.',
      },
      {
        id: 'd',
        text: 'Use CloudFront Origin Access Control (OAC) with an S3 bucket policy for CloudFront, leaving the KMS key policy scoped to IAM users only.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'CloudFront Origin Access Control (OAC) signs origin requests with SigV4 and natively supports SSE-KMS encrypted S3 buckets when the KMS key policy grants kms:Decrypt to the CloudFront service principal (scoped by AWS:SourceArn). Legacy Origin Access Identity (OAI) cannot access SSE-KMS objects and is deprecated.',
      optionBreakdown: {
        a: 'Correct. OAC supports SigV4, SSE-KMS decryption via KMS key policy, and strict bucket policy isolation via aws:SourceArn.',
        b: 'Incorrect. Static website endpoints do not support OAC or private bucket access, and Referer headers are easily spoofed.',
        c: 'Incorrect. An S3 Access Point restricted to a VPC rejects CloudFront requests because CloudFront edge locations do not reside inside that VPC.',
        d: 'Incorrect. Without granting cloudfront.amazonaws.com kms:Decrypt permission in the KMS customer managed key policy, OAC requests fail to decrypt SSE-KMS objects.',
      },
      examClues: [
        'S3 bucket encrypted with an AWS KMS customer managed key',
        'Access objects only via CloudFront URLs',
        'Direct S3 access must be blocked',
      ],
      serviceTakeaway:
        'Always choose CloudFront Origin Access Control (OAC) over legacy OAI for securing S3 origins. OAC supports SSE-KMS, all Regions, and S3 PUT/POST/DELETE methods when needed, provided the KMS key policy permits cloudfront.amazonaws.com.',
    },
    source: 'verified',
  },
  {
    id: 'd1-03',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Bedrock Guardrails', 'Amazon Bedrock Knowledge Bases', 'AWS PrivateLink'],
    scenario:
      'An enterprise is launching an internal generative AI assistant using Amazon Bedrock Knowledge Bases backed by an Amazon S3 vector/document store. Compliance mandates that personally identifiable information (PII) be redacted from both user prompts and model responses, off-topic financial advice be blocked, and all traffic between the VPC application and Bedrock remain off the public internet. Which solution satisfies these requirements?',
    options: [
      {
        id: 'a',
        text: 'Attach Amazon Bedrock Guardrails with PII and denied-topic filters, and connect via a Bedrock Runtime interface VPC endpoint.',
      },
      {
        id: 'b',
        text: 'Enable Amazon Macie sensitive data discovery on the S3 source bucket and connect to Bedrock through an internet gateway with TLS 1.3.',
      },
      {
        id: 'c',
        text: 'Attach an AWS WAF web ACL with regex PII rules to the VPC application ALB and route Bedrock traffic through a NAT gateway.',
      },
      {
        id: 'd',
        text: 'Deploy an AWS Lambda proxy to filter prompts and responses with regex and invoke Bedrock Runtime via a NAT gateway.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Bedrock Guardrails natively enforces content filters, denied topics, contextual grounding checks, and PII masking/blocking across both inputs and outputs consistently across foundation models and Knowledge Bases. Pairing this with a VPC Interface Endpoint powered by AWS PrivateLink keeps API traffic strictly on the AWS private network.',
      optionBreakdown: {
        a: 'Correct. Bedrock Guardrails handles PII redaction and topic filtering natively, while PrivateLink keeps VPC-to-Bedrock traffic private.',
        b: 'Incorrect. Amazon Macie discovers sensitive data at rest in S3 rather than filtering live LLM prompts or responses, and an internet gateway routes over the public internet.',
        c: 'Incorrect. An ALB WAF inspects inbound user HTTP requests rather than Bedrock model responses, and NAT gateway traffic still traverses public AWS endpoints.',
        d: 'Incorrect. Custom regex Lambdas miss semantic off-topic financial advice and PII variations, and NAT gateway traffic still traverses public AWS service endpoints.',
      },
      examClues: [
        'PII redacted from both user prompts and model responses',
        'Off-topic financial advice be blocked',
        'Traffic between the VPC application and Bedrock remain off the public internet',
      ],
      serviceTakeaway:
        'Amazon Bedrock Guardrails is the managed control plane for prompt/response safety (PII redaction, denied topics, word filters, and hallucination/grounding checks). Combine it with Interface VPC Endpoints (PrivateLink) whenever private network isolation is required.',
    },
    source: 'verified',
  },
  {
    id: 'd1-04',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Bedrock AgentCore', 'AWS PrivateLink'],
    scenario:
      'A financial services team is deploying autonomous AI agents built with LangGraph that execute customer-specific data analysis tasks for up to 4 hours per run. Security requires strict microVM session isolation between concurrent users so memory/files cannot leak across tenants, plus private connectivity to internal VPC data APIs. Which AWS service provides this managed runtime?',
    options: [
      {
        id: 'a',
        text: 'Amazon Bedrock AgentCore Runtime configured with VPC network mode and AWS PrivateLink endpoints.',
      },
      {
        id: 'b',
        text: 'AWS Lambda functions attached to private VPC subnets with provisioned concurrency for each LangGraph agent run.',
      },
      {
        id: 'c',
        text: 'Amazon API Gateway REST API with PrivateLink integration forwarding LangGraph requests to an internal ALB.',
      },
      {
        id: 'd',
        text: 'Amazon ECS on AWS Fargate tasks sharing a single multi-tenant container pool behind an internal NLB.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Bedrock AgentCore is purpose-built for hosting production agentic AI workloads using any framework (such as LangGraph, CrewAI, or Strands). It provides dedicated per-session isolation (preventing cross-tenant state leakage), supports long-running agent sessions (up to 8 hours), and integrates with VPC and AWS PrivateLink.',
      optionBreakdown: {
        a: 'Correct. Bedrock AgentCore offers dedicated session isolation, multi-hour execution windows, and VPC/PrivateLink support for any agent framework.',
        b: 'Incorrect. AWS Lambda has a hard 15-minute execution timeout and reuses warm execution containers across invocations, failing both the 4-hour runtime and microVM isolation mandates.',
        c: 'Incorrect. API Gateway is an API proxy with a 29-second integration timeout, not a multi-hour stateful agent runtime with microVM isolation.',
        d: 'Incorrect. Sharing a multi-tenant container pool across concurrent users risks cross-tenant memory and local file leakage, unlike dedicated microVM sessions.',
      },
      examClues: [
        'Autonomous AI agents built with LangGraph',
        'Up to 4 hours per run',
        'Strict session isolation between concurrent users and private VPC connectivity',
      ],
      serviceTakeaway:
        'Amazon Bedrock AgentCore lets teams deploy framework-agnostic AI agents into production with enterprise security: isolated sessions, Identity/Memory/Gateway primitives, multi-hour execution, and PrivateLink/VPC support.',
    },
    source: 'verified',
  },
  {
    id: 'd1-05',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Organizations', 'Resource Control Policies (RCPs)', 'Amazon S3'],
    scenario:
      'A security architect manages an AWS Organization with 80 member accounts. To enforce a data perimeter, no S3 bucket in any member account may ever be accessed by an IAM principal outside the organization—even if a local developer misconfigures a bucket policy with Principal: "*". What is the simplest organization-wide guardrail to enforce this?',
    options: [
      {
        id: 'a',
        text: 'Attach an AWS Organizations Resource Control Policy (RCP) denying S3 actions when aws:PrincipalOrgID differs from the org ID.',
      },
      {
        id: 'b',
        text: 'Attach an AWS Organizations Service Control Policy (SCP) denying S3 actions unless aws:PrincipalOrgID matches the organization ID.',
      },
      {
        id: 'c',
        text: 'Mandate an IAM permissions boundary across all member account roles that restricts cross-account s3:PutBucketPolicy calls.',
      },
      {
        id: 'd',
        text: 'Enable AWS Config managed rules with Systems Manager Automation to detect and remediate public S3 bucket policies.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Resource Control Policies (RCPs) in AWS Organizations set the maximum available permissions for resources inside member accounts—specifically governing resource-based policies for services like S3, KMS, SQS, Secrets Manager, and STS. An RCP denying requests where aws:PrincipalOrgID != your org blocks external principals even if a bucket policy accidentally allows "*".',
      optionBreakdown: {
        a: 'Correct. RCPs constrain access to your organization resources from any principal, blocking external access regardless of permissive resource policies.',
        b: 'Incorrect. SCPs only restrict IAM principals inside your own organization; they do not block external AWS accounts accessing a misconfigured S3 bucket policy.',
        c: 'Incorrect. Permissions boundaries only govern IAM users and roles where attached and do not block external principals if a bucket policy already permits "*".',
        d: 'Incorrect. Config with SSM Automation is detective and reactive, leaving a window of exposure before remediation rather than acting as a preventive guardrail.',
      },
      examClues: [
        'AWS Organization with 80 member accounts',
        'Never be accessed by an IAM principal outside the organization',
        'Even if a local developer misconfigures a bucket policy',
      ],
      serviceTakeaway:
        'Remember the distinction in AWS Organizations data perimeters: SCPs set permission guardrails on what your identities can do, while Resource Control Policies (RCPs) set permission guardrails on who can access your resources.',
    },
    source: 'verified',
  },
  {
    id: 'd1-06',
    domain: 1,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['AWS IAM Access Analyzer', 'AWS IAM'],
    scenario:
      'A cloud governance team wants to tighten least-privilege security across multiple AWS accounts. They need to automatically identify IAM roles and access keys that have not been used in the past 90 days, AND generate fine-grained IAM policies tailored to what an application actually called in staging. Which TWO IAM Access Analyzer capabilities should they use?',
    options: [
      {
        id: 'a',
        text: 'Create an organization-level IAM Access Analyzer unused access analyzer with a 90-day tracking period.',
      },
      {
        id: 'b',
        text: 'Run IAM Access Analyzer policy generation using AWS CloudTrail logs from the staging account.',
      },
      {
        id: 'c',
        text: 'Enable an IAM Access Analyzer external access analyzer with automated archive rules set to 90 days.',
      },
      {
        id: 'd',
        text: 'Configure AWS Config with Amazon Athena queries over VPC Flow Logs to synthesize least-privilege IAM policies.',
      },
      {
        id: 'e',
        text: 'Attach an IAM permissions boundary to staging roles and inspect Amazon CloudWatch Contributor Insights.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'IAM Access Analyzer provides both unused access analysis (identifying unused roles, IAM users, access keys, passwords, and overly permissive granted permissions across an org) and CloudTrail-based policy generation (creating least-privilege JSON policies from observed API activity).',
      optionBreakdown: {
        a: 'Correct. Unused access analyzers continuously inspect accounts/orgs for inactive principals and unused permissions.',
        b: 'Correct. Policy generation reads CloudTrail logs for a chosen timeframe and generates a minimal policy containing only observed actions.',
        c: 'Incorrect. External access analyzers detect resources shared outside your zone of trust; they do not track unused credentials or generate policies from CloudTrail.',
        d: 'Incorrect. VPC Flow Logs capture IP and port metadata rather than IAM API calls, and AWS Config does not generate least-privilege IAM policies.',
        e: 'Incorrect. Permissions boundaries set maximum allowed permissions; they neither discover 90-day unused credentials nor generate policies from CloudTrail activity.',
      },
      examClues: [
        'Identify IAM roles and access keys not used in 90 days',
        'Generate fine-grained IAM policies from actual staging activity',
        'Choose TWO',
      ],
      serviceTakeaway:
        'IAM Access Analyzer has four distinct exam-worthy modes: External access analysis, Internal access analysis, Unused access analysis, and Policy generation (from CloudTrail) / Policy validation.',
    },
    source: 'verified',
  },
  {
    id: 'd1-07',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon VPC Lattice', 'IAM Auth Policies'],
    scenario:
      'A platform team operates microservices across 12 VPCs owned by different AWS accounts—some running on EKS, others on ECS and Lambda. They want service-to-service communication without managing Transit Gateway peering or per-service ALBs, while enforcing zero-trust SigV4 IAM authorization on every HTTP request between services. Which service should they adopt?',
    options: [
      {
        id: 'a',
        text: 'Create an Amazon VPC Lattice service network with SigV4 IAM auth policies attached to the network and services.',
      },
      {
        id: 'b',
        text: 'Configure a full-mesh VPC peering topology across all 12 VPCs and attach Network ACLs filtering by IAM role ARNs.',
      },
      {
        id: 'c',
        text: 'Connect all 12 VPCs through an AWS Transit Gateway and enforce HTTP SigV4 IAM authorization on the Transit Gateway route tables.',
      },
      {
        id: 'd',
        text: 'Deploy AWS PrivateLink interface endpoints in each VPC backed by Network Load Balancers with IAM resource policies.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon VPC Lattice provides L7 application networking across accounts and overlapping or non-overlapping VPCs for EC2, ECS, EKS, and Lambda targets. It removes the need for complex Transit Gateway/peering routing while supporting native IAM SigV4 auth policies for zero-trust service-to-service access.',
      optionBreakdown: {
        a: 'Correct. VPC Lattice connects cross-account/cross-VPC services uniformly and enforces IAM auth policies at the L7 service layer.',
        b: 'Incorrect. Network ACLs operate strictly at L3/L4 (IPs and ports) and cannot evaluate IAM role ARNs, plus peering meshes scale poorly.',
        c: 'Incorrect. Transit Gateway routes Layer 3 IP traffic and cannot inspect HTTP requests or enforce SigV4 IAM auth policies.',
        d: 'Incorrect. NLBs operate at Layer 4 without inspecting HTTP SigV4 IAM auth policies and cannot directly front AWS Lambda targets like VPC Lattice.',
      },
      examClues: [
        'Microservices across 12 VPCs on EKS, ECS, and Lambda',
        'Without managing Transit Gateway peering or per-service ALBs',
        'Zero-trust SigV4 IAM authorization on HTTP requests',
      ],
      serviceTakeaway:
        'Choose Amazon VPC Lattice when a scenario asks for simplified cross-VPC/cross-account microservice connectivity (supporting mixed compute and even overlapping CIDRs) with L7 routing and IAM auth policies.',
    },
    source: 'verified',
  },
  {
    id: 'd1-08',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS IAM Identity Center'],
    scenario:
      'A growing company with 25 AWS accounts uses Okta as its corporate identity provider. Engineers need single sign-on into the AWS Management Console and temporary AWS CLI credentials mapped to Okta groups, managed centrally from one place without creating IAM users in individual accounts. What is the recommended AWS solution?',
    options: [
      {
        id: 'a',
        text: 'Enable AWS IAM Identity Center in AWS Organizations, integrate Okta via SAML 2.0 and SCIM, and assign permission sets.',
      },
      {
        id: 'b',
        text: 'Configure IAM SAML 2.0 identity providers and matching IAM federation roles individually in all 25 AWS accounts.',
      },
      {
        id: 'c',
        text: 'Provision IAM users in the management account, enable MFA, and configure cross-account SwitchRole policies to member accounts.',
      },
      {
        id: 'd',
        text: 'Configure an Amazon Cognito User Pool federated with Okta SAML to issue temporary AWS Management Console sessions.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS IAM Identity Center (successor to AWS SSO) integrates directly with AWS Organizations to centrally map corporate IdP groups (via SAML 2.0 + SCIM automatic provisioning) to permission sets across all member accounts, issuing short-lived AWS CLI and console credentials.',
      optionBreakdown: {
        a: 'Correct. IAM Identity Center is the AWS-recommended central workforce federation service for multi-account access.',
        b: 'Incorrect. Managing 25 separate IAM SAML providers and cross-account roles creates heavy operational overhead instead of central management.',
        c: 'Incorrect. Creating IAM users violates the requirement to avoid IAM users and manage workforce access centrally via Okta groups.',
        d: 'Incorrect. Amazon Cognito is designed for consumer/external application users, not workforce access to the AWS Console and CLI.',
      },
      examClues: [
        '25 AWS accounts with Okta corporate identity provider',
        'Single sign-on to AWS Console and temporary CLI credentials',
        'Managed centrally without creating IAM users',
      ],
      serviceTakeaway:
        'Use AWS IAM Identity Center for workforce access across AWS Organizations accounts (SAML + SCIM + Permission Sets), and reserve Amazon Cognito for end-user authentication in web and mobile applications.',
    },
    source: 'verified',
  },
  {
    id: 'd1-09',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Secrets Manager', 'Amazon RDS'],
    scenario:
      'An application running on Amazon ECS Fargate connects to an Amazon Aurora PostgreSQL database. Security compliance requires database credentials to be encrypted at rest with KMS and automatically rotated every 30 days with zero manual script maintenance. Which service should store the credentials?',
    options: [
      {
        id: 'a',
        text: 'Store the Aurora credentials in AWS Secrets Manager and enable automatic 30-day rotation using the managed RDS integration.',
      },
      {
        id: 'b',
        text: 'Store the database password in AWS Systems Manager Parameter Store as a KMS-encrypted SecureString with a 30-day TTL policy.',
      },
      {
        id: 'c',
        text: 'Inject the Aurora credentials into the ECS task definition environment variables encrypted at rest by AWS Fargate.',
      },
      {
        id: 'd',
        text: 'Store the database credentials in a KMS-encrypted Amazon S3 object and schedule an AWS Step Functions workflow for rotation.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Secrets Manager has native, managed rotation templates for Amazon RDS, Aurora, Redshift, and DocumentDB that automatically update both the database password and the secret version on a schedule (e.g., 30 days) with zero custom rotation code required.',
      optionBreakdown: {
        a: 'Correct. Secrets Manager provides built-in managed rotation for Aurora/RDS credentials encrypted with KMS.',
        b: 'Incorrect. Parameter Store SecureString supports KMS encryption, but it does NOT include built-in automatic database credential rotation.',
        c: 'Incorrect. Environment variables in task definitions are visible in ECS console/API descriptions and do not rotate automatically every 30 days.',
        d: 'Incorrect. Building a custom Step Functions rotation workflow violates the zero manual script maintenance requirement.',
      },
      examClues: [
        'Aurora PostgreSQL database credentials',
        'Automatically rotated every 30 days',
        'Zero manual script maintenance',
      ],
      serviceTakeaway:
        'On SAA-C03, automatic credential rotation (especially for RDS/Aurora/Redshift) immediately points to AWS Secrets Manager. Use SSM Parameter Store when you only need low-cost encrypted configuration parameters without managed rotation.',
    },
    source: 'verified',
  },
  {
    id: 'd1-10',
    domain: 1,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'AWS KMS', 'S3 Bucket Keys'],
    scenario:
      'A healthcare analytics platform writes 40 million small objects per day into an Amazon S3 bucket. Compliance requires server-side encryption using an AWS KMS customer managed key (CMK) and strict separation of duties so S3 administrators cannot decrypt object contents even if they have full S3 permissions. Which TWO configurations satisfy both cost/API-limit efficiency and separation of duties?',
    options: [
      {
        id: 'a',
        text: 'Enable S3 Bucket Keys on the target bucket while using SSE-KMS as the default bucket encryption.',
      },
      {
        id: 'b',
        text: 'Grant kms:Decrypt only to authorized analytics IAM roles in the KMS key policy while omitting S3 administrators.',
      },
      {
        id: 'c',
        text: 'Configure the bucket default encryption to use SSE-S3 with an S3 bucket policy denying S3 admins from s3:GetObject.',
      },
      {
        id: 'd',
        text: 'Add an S3 bucket policy condition requiring aws:SecureTransport and restricting s3:GetObject to the analytics VPC endpoint.',
      },
      {
        id: 'e',
        text: 'Encrypt objects with the AWS-managed aws/s3 KMS key and attach an inline IAM deny policy for S3 administrators.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'At 40 million PUTs/day, individual KMS GenerateDataKey calls would hit KMS request quotas and incur significant KMS charges; S3 Bucket Keys drastically cut KMS requests (by up to 99%). To separate duties, you must use a customer managed key (CMK) whose key policy grants kms:Decrypt only to analytics roles and excludes S3 admins.',
      optionBreakdown: {
        a: 'Correct. S3 Bucket Keys keep SSE-KMS compliance while reducing KMS API requests and costs by up to 99%.',
        b: 'Correct. Requiring both S3 read access and KMS key policy decryption ensures S3 admins without kms:Decrypt cannot read plaintext.',
        c: 'Incorrect. SSE-S3 violates the CMK requirement and does not let you restrict decryption via a separate KMS key policy.',
        d: 'Incorrect. aws:SecureTransport and VPC endpoint conditions do not stop S3 admins inside the VPC from decrypting objects if they can call KMS.',
        e: 'Incorrect. AWS-managed keys (aws/s3) have immutable key policies and cannot be edited for granular separation of duties or custom CMK mandates.',
      },
      examClues: [
        '40 million small objects per day',
        'KMS customer managed key (CMK)',
        'S3 administrators cannot decrypt object contents',
      ],
      serviceTakeaway:
        'Always pair high-throughput S3 + SSE-KMS workloads with S3 Bucket Keys, and remember that only a Customer Managed Key (not aws/s3 or SSE-S3) allows custom KMS key policies for separation of duties.',
    },
    source: 'verified',
  },
  {
    id: 'd1-11',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3 Object Lock'],
    scenario:
      'A broker-dealer must retain trade audit logs in Amazon S3 for 7 years under SEC Rule 17a-4 WORM (Write-Once-Read-Many) regulations. During the 7-year retention period, no user—including the AWS account root user—can delete or overwrite any object version. Which S3 feature enforces this?',
    options: [
      {
        id: 'a',
        text: 'Enable S3 Versioning and S3 Object Lock in Compliance mode with a 7-year default retention period.',
      },
      {
        id: 'b',
        text: 'Enable S3 Object Lock in Governance mode with a 7-year retention period and deny s3:BypassGovernanceRetention in an SCP.',
      },
      {
        id: 'c',
        text: 'Attach an S3 bucket policy explicitly denying s3:DeleteObject and s3:DeleteObjectVersion for all IAM principals.',
      },
      {
        id: 'd',
        text: 'Enable S3 Versioning, configure an S3 Lifecycle transition to Glacier Deep Archive, and turn on MFA Delete.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'S3 Object Lock in Compliance mode guarantees that a protected object version cannot be overwritten or deleted by any user, including the AWS account root user, until the retention period expires.',
      optionBreakdown: {
        a: 'Correct. Compliance mode is immutable even for the AWS account root user and meets WORM regulatory mandates.',
        b: 'Incorrect. Governance mode allows users with s3:BypassGovernanceRetention to delete/alter retention, and SCPs do not restrict the management account root user.',
        c: 'Incorrect. A bucket policy can be removed or modified by the root user or an administrator with s3:PutBucketPolicy.',
        d: 'Incorrect. Storage class transitions and MFA Delete alone do not enforce WORM retention periods against overwrite/deletion by authorized MFA holders.',
      },
      examClues: [
        'WORM regulations for 7 years',
        'No user—including the AWS account root user—can delete or overwrite',
      ],
      serviceTakeaway:
        'S3 Object Lock has two modes: Compliance mode (nobody, not even root, can delete before expiry) and Governance mode (privileged IAM principals with s3:BypassGovernanceRetention can override).',
    },
    source: 'verified',
  },
  {
    id: 'd1-12',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Security Groups', 'Network ACLs', 'Amazon VPC'],
    scenario:
      'A solutions architect notices automated vulnerability scanners from a specific external /24 CIDR block hammering a public-facing web tier behind EC2 instances in a public subnet. The architect wants to immediately block all inbound traffic from that specific /24 IP range at the subnet boundary before packets ever reach the instances. What should the architect configure?',
    options: [
      {
        id: 'a',
        text: 'Add a low-numbered inbound DENY rule for the /24 CIDR block to the public subnet Network ACL (NACL).',
      },
      {
        id: 'b',
        text: 'Add an explicit inbound DENY rule for the /24 CIDR block at the top of the EC2 instance Security Group.',
      },
      {
        id: 'c',
        text: 'Replace the 0.0.0.0/0 Internet Gateway route in the public subnet route table with a blackhole route.',
      },
      {
        id: 'd',
        text: 'Attach an IAM policy with an explicit Deny conditioned on aws:SourceIp to the EC2 instance profile.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Network ACLs operate at the subnet boundary, are stateless, and explicitly support both ALLOW and DENY rules evaluated in rule-number order. Security Groups only support ALLOW rules and cannot explicitly deny a specific CIDR block while allowing 0.0.0.0/0.',
      optionBreakdown: {
        a: 'Correct. A low-numbered inbound DENY rule in the subnet NACL blocks the offending CIDR block before traffic reaches any instance.',
        b: 'Incorrect. EC2 Security Groups only support allow rules; they cannot create explicit deny rules.',
        c: 'Incorrect. Replacing the default IGW route breaks all internet connectivity for legitimate users too.',
        d: 'Incorrect. IAM policies control AWS API calls signed by IAM credentials, not inbound TCP/HTTP network packets to an EC2 web server.',
      },
      examClues: [
        'Block all inbound traffic from a specific /24 IP range',
        'At the subnet boundary',
      ],
      serviceTakeaway:
        'Security Groups = stateful, instance/ENI-level, ALLOW rules only. Network ACLs = stateless, subnet-level, ALLOW and DENY rules evaluated lowest rule number first (also remember AWS WAF for L7 IP rate-limiting).',
    },
    source: 'verified',
  },
  {
    id: 'd1-13',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS WAF', 'AWS Shield Advanced', 'Amazon CloudFront'],
    scenario:
      'An e-commerce company runs its storefront on Amazon CloudFront and an ALB. During peak sales events, it experiences both volumetric UDP reflection attacks and Layer 7 HTTP GET floods targeting the search endpoint, and needs 24/7 access to the AWS Shield Response Team (SRT) plus DDoS cost protection against scaling charges. What combination meets these requirements?',
    options: [
      {
        id: 'a',
        text: 'Subscribe to AWS Shield Advanced on the CloudFront distribution and attach an AWS WAF web ACL with rate-based rules.',
      },
      {
        id: 'b',
        text: 'Rely on AWS Shield Standard on CloudFront and configure an ALB listener rule to rate-limit HTTP search requests by IP.',
      },
      {
        id: 'c',
        text: 'Enable Amazon GuardDuty threat detection on CloudFront and route origin traffic through an AWS NAT Gateway.',
      },
      {
        id: 'd',
        text: 'Deploy AWS Network Firewall in front of the ALB to inspect CloudFront TLS traffic and engage AWS Support.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Shield Standard provides free automatic L3/L4 protection, but only AWS Shield Advanced provides 24/7 Shield Response Team (SRT) engagement, DDoS cost protection, and proactive L7 mitigation alongside AWS WAF rate-based rules.',
      optionBreakdown: {
        a: 'Correct. Shield Advanced delivers SRT access and cost protection, while WAF rate-based rules stop L7 HTTP floods.',
        b: 'Incorrect. Shield Standard includes neither SRT access nor cost protection, and ALB listener rules do not provide dynamic IP rate-limiting like AWS WAF.',
        c: 'Incorrect. GuardDuty is detective threat monitoring rather than inline DDoS mitigation, and neither GuardDuty nor NAT Gateways provide SRT access or DDoS cost protection.',
        d: 'Incorrect. Network Firewall cannot inspect CloudFront edge requests before they hit CloudFront and provides no SRT engagement or DDoS scaling cost protection.',
      },
      examClues: [
        'Volumetric attacks and Layer 7 HTTP floods',
        '24/7 access to the AWS Shield Response Team (SRT)',
        'DDoS cost protection',
      ],
      serviceTakeaway:
        'Mentioning the Shield Response Team (SRT) or DDoS cost protection on SAA-C03 always points to AWS Shield Advanced; L7 HTTP request/rate filtering points to AWS WAF.',
    },
    source: 'verified',
  },
  {
    id: 'd1-14',
    domain: 1,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['Amazon GuardDuty', 'Amazon Inspector', 'Amazon Macie'],
    scenario:
      'A security operations team is automating threat and risk visibility across a new workload using EC2 instances, ECR container images, and S3 buckets. They need continuous anomaly detection for compromised IAM credentials/cryptocurrency mining AND automated CVE vulnerability scanning of EC2 packages and container images. Which TWO AWS services should they enable?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon GuardDuty to analyze CloudTrail, VPC Flow Logs, and DNS logs.',
      },
      {
        id: 'b',
        text: 'Enable Amazon Inspector to scan EC2 instances and Amazon ECR container images for CVEs.',
      },
      {
        id: 'c',
        text: 'Enable Amazon Macie across the account to scan EC2 EBS volumes and ECR layers for unpatched OS CVEs.',
      },
      {
        id: 'd',
        text: 'Enable AWS Security Hub alone using default posture standards without activating underlying scanner services.',
      },
      {
        id: 'e',
        text: 'Enable AWS Shield Advanced to detect anomalous IAM API calls and crypto-mining in CloudTrail.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon GuardDuty handles ML-backed threat detection (compromised IAM credentials, crypto mining, suspicious DNS/VPC traffic), whereas Amazon Inspector continuously discovers and scores software vulnerabilities (CVEs) on EC2, ECR images, and Lambda functions.',
      optionBreakdown: {
        a: 'Correct. GuardDuty detects anomalous API calls, cryptojacking, and network threats without installing agents on EC2.',
        b: 'Correct. Inspector continuously scans EC2 instances, ECR container images, and Lambda functions for CVEs.',
        c: 'Incorrect. Amazon Macie discovers sensitive data (PII, PHI, financial data) inside S3 buckets, not OS/container CVEs.',
        d: 'Incorrect. Security Hub aggregates findings from GuardDuty, Inspector, Macie, etc., and runs posture checks, but does not replace GuardDuty or Inspector scanning.',
        e: 'Incorrect. Shield Advanced mitigates DDoS attacks and does not analyze CloudTrail for compromised IAM credentials or crypto-mining.',
      },
      examClues: [
        'Anomaly detection for compromised IAM credentials / cryptomining',
        'Automated CVE scanning of EC2 and ECR container images',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Keep the three detection services straight: GuardDuty = threat detection (logs/runtime anomalies); Inspector = CVE & network reachability vulnerability scanning (EC2/ECR/Lambda); Macie = sensitive data/PII discovery in S3.',
    },
    source: 'verified',
  },
  {
    id: 'd1-15',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Gateway Load Balancer (GWLB)', 'AWS Network Firewall'],
    scenario:
      'A regulated enterprise requires all north-south and east-west VPC traffic to pass inline through a fleet of third-party virtual firewall appliances for deep packet inspection before reaching application subnets. The appliance fleet must scale horizontally and maintain flow symmetry across zones. What load balancer pattern should be used?',
    options: [
      {
        id: 'a',
        text: 'Deploy a Gateway Load Balancer (GWLB) with Gateway Load Balancer Endpoints (GWLBE) referenced in VPC route tables.',
      },
      {
        id: 'b',
        text: 'Place an Application Load Balancer in front of the virtual firewall fleet using HTTP and HTTPS target groups.',
      },
      {
        id: 'c',
        text: 'Deploy a Network Load Balancer with cross-zone load balancing and TLS listeners forwarding traffic to the appliances.',
      },
      {
        id: 'd',
        text: 'Chain two Network Load Balancers with security groups attached directly to the appliance ENIs and NLB listeners.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Gateway Load Balancer (GWLB) operates at Layer 3/4 using the GENEVE protocol (port 6081), preserving source/destination IP headers while transparently scaling virtual security appliances and maintaining flow stickiness via GWLB Endpoints in VPC route tables.',
      optionBreakdown: {
        a: 'Correct. GWLB + GWLBE is the standard AWS architecture for transparent, scalable inline third-party firewall inspection.',
        b: 'Incorrect. ALB terminates Layer 7 HTTP/HTTPS traffic and rewrites source/destination IPs, breaking transparent L3 packet inspection.',
        c: 'Incorrect. Standard NLB lacks GENEVE encapsulation and GWLBE route-table injection to preserve original headers transparently.',
        d: 'Incorrect. Chaining NLBs operates at L4 without GENEVE encapsulation and cannot transparently forward unmodified multi-protocol packets with route-table injection.',
      },
      examClues: [
        'Inline through third-party virtual firewall appliances',
        'Deep packet inspection with horizontal scaling and flow symmetry',
      ],
      serviceTakeaway:
        'Whenever an SAA-C03 question asks to insert third-party inline security/IDS/IPS/firewall appliances transparently with scaling, Gateway Load Balancer (GWLB) + GWLBE is the answer.',
    },
    source: 'verified',
  },
  {
    id: 'd1-16',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Cognito'],
    scenario:
      'A mobile fitness app allows users to sign up with email/password or Sign in with Apple. After signing in, the mobile client needs to upload workout videos directly from the phone into a user-specific prefix in an Amazon S3 bucket using temporary AWS credentials. Which architecture achieves this cleanly?',
    options: [
      {
        id: 'a',
        text: 'Use an Amazon Cognito User Pool for login and a Cognito Identity Pool to issue temporary S3-scoped IAM credentials.',
      },
      {
        id: 'b',
        text: 'Configure an Amazon Cognito User Pool alone to issue temporary AWS STS IAM credentials for S3 directly.',
      },
      {
        id: 'c',
        text: 'Proxy every workout video upload through Amazon API Gateway and an AWS Lambda function using the Lambda execution role.',
      },
      {
        id: 'd',
        text: 'Enable AWS IAM Identity Center with Sign in with Apple so consumer mobile users receive temporary S3 STS credentials.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Cognito User Pools handle user directory sign-up, login, MFA, and social IdP federation (issuing OIDC JWT tokens), while Cognito Identity Pools exchange those JWTs for temporary AWS STS credentials tied to an IAM role (using ${cognito-identity.amazonaws.com:sub} prefix policies).',
      optionBreakdown: {
        a: 'Correct. User Pools handle authentication/tokens and Identity Pools vend temporary AWS credentials for direct S3 access.',
        b: 'Incorrect. User Pools only return OIDC/JWT tokens; an Identity Pool is required to exchange tokens for AWS IAM/STS credentials.',
        c: 'Incorrect. API Gateway payloads cap at 10 MB and Lambda synchronous payloads at 6 MB, failing on large workout videos rather than uploading directly to S3.',
        d: 'Incorrect. IAM Identity Center is for internal workforce employees, not consumer mobile app users.',
      },
      examClues: [
        'Mobile app users sign up with email or Sign in with Apple',
        'Upload directly to S3 using temporary AWS credentials',
      ],
      serviceTakeaway:
        'In Amazon Cognito: User Pool = authentication (who are you, JWT tokens); Identity Pool = authorization for AWS services (exchange tokens for temporary STS IAM credentials).',
    },
    source: 'verified',
  },
  {
    id: 'd1-17',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS PrivateLink', 'Network Load Balancer'],
    scenario:
      'A SaaS vendor hosts a payment-scoring microservice in its own VPC and wants 50 enterprise customers in external AWS accounts to call the service privately without peering VPCs, exposing the service on the public internet, or dealing with overlapping CIDR ranges. How should the SaaS vendor expose the service?',
    options: [
      {
        id: 'a',
        text: 'Place the service behind an NLB, expose an AWS PrivateLink VPC Endpoint Service, and accept customer Interface Endpoints.',
      },
      {
        id: 'b',
        text: 'Establish VPC peering connections from the SaaS provider VPC to each of the 50 external customer VPCs.',
      },
      {
        id: 'c',
        text: 'Attach an AWS Transit Gateway to the SaaS VPC and share it with all 50 customer accounts via AWS Resource Access Manager.',
      },
      {
        id: 'd',
        text: 'Expose the service on an internet-facing Application Load Balancer secured with a mutual TLS (mTLS) truststore.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS PrivateLink (VPC Endpoint Service backed by an NLB or GWLB) allows thousands of consumer VPCs to connect unidirectionally to a provider service without VPC peering, without public internet exposure, and without failing when provider and consumer CIDRs overlap.',
      optionBreakdown: {
        a: 'Correct. PrivateLink isolates traffic on the AWS network, handles overlapping CIDRs, and scales cleanly across external customer accounts.',
        b: 'Incorrect. VPC peering fails on overlapping CIDRs, exposes full L3 routes rather than one service, and hits peering limits.',
        c: 'Incorrect. Transit Gateway still requires non-overlapping CIDRs and bilateral network routing rather than clean consumer-only SaaS exposure.',
        d: 'Incorrect. An internet-facing ALB violates the requirement to avoid exposing the service on the public internet.',
      },
      examClues: [
        '50 external AWS customer accounts',
        'No public internet and no VPC peering',
        'Overlapping CIDR ranges must work',
      ],
      serviceTakeaway:
        'AWS PrivateLink (NLB + VPC Endpoint Service -> Interface VPC Endpoint) is the canonical SAA-C03 pattern for exposing a private SaaS/shared service to external accounts—even when CIDR blocks overlap.',
    },
    source: 'verified',
  },
  {
    id: 'd1-18',
    domain: 1,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['AWS KMS', 'Multi-Region Keys', 'Amazon DynamoDB'],
    scenario:
      'A global banking app encrypts sensitive fields client-side before storing them in DynamoDB Global Tables replicated across us-east-1 and eu-west-1. Services in eu-west-1 must decrypt records encrypted in us-east-1 locally with low latency without calling back across the Atlantic to us-east-1 KMS, and without re-encrypting every record during failover. Which TWO actions enable this?',
    options: [
      {
        id: 'a',
        text: 'Create an AWS KMS multi-Region primary key in us-east-1 and replicate it to eu-west-1.',
      },
      {
        id: 'b',
        text: 'Configure the AWS Encryption SDK or DynamoDB Encryption Client to encrypt and decrypt using the multi-Region key.',
      },
      {
        id: 'c',
        text: 'Create independent single-Region KMS CMKs in both Regions and replicate wrapped data keys via S3 Cross-Region Replication.',
      },
      {
        id: 'd',
        text: 'Encrypt DynamoDB attributes client-side using the AWS-managed aws/dynamodb KMS key in both Regions.',
      },
      {
        id: 'e',
        text: 'Store the symmetric data encryption key in a separate DynamoDB table attribute protected by an IAM condition.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'AWS KMS multi-Region keys are interoperable across Regions because the primary and replica keys share the exact same key ID (mrk-...) and cryptographic key material. An application using the AWS Encryption SDK can encrypt in us-east-1 and decrypt locally in eu-west-1 with zero cross-Region KMS calls.',
      optionBreakdown: {
        a: 'Correct. Multi-Region KMS keys replicate key material and share the mrk-* key ID across Regions.',
        b: 'Correct. Client-side encryption libraries recognize multi-Region key IDs and automatically call the local Region replica key to decrypt.',
        c: 'Incorrect. Standard single-Region CMKs have different key material and cannot decrypt ciphertexts generated by another Region key.',
        d: 'Incorrect. AWS-managed keys are strictly single-Region, cannot be used for direct client-side encryption calls, and do not share key material across Regions.',
        e: 'Incorrect. Storing plaintext cryptographic keys alongside ciphertext in DynamoDB defeats client-side encryption.',
      },
      examClues: [
        'Client-side encryption across us-east-1 and eu-west-1',
        'Decrypt locally without calling back across Regions or re-encrypting',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Standard KMS keys are Region-bound. When a multi-Region active-active workload requires local decryption of data encrypted in another Region without re-encrypting, use AWS KMS multi-Region keys (mrk-*).',
    },
    source: 'verified',
  },
];

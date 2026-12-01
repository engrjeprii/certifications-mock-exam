import type { Question } from '../../types/question';

export const DOMAIN_1_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'd1-19',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon EKS Pod Identity', 'AWS IAM'],
    scenario:
      'A platform team operates 30 Amazon EKS clusters across multiple AWS accounts. Currently, granting Kubernetes pods temporary IAM permissions via IRSA requires managing separate OIDC identity providers and IAM trust policies per cluster. They want one centralized, reusable IAM trust relationship that works across clusters with zero OIDC provider management. What should they adopt?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon EKS Pod Identity using the EKS Pod Identity Agent add-on and associate IAM roles directly with Kubernetes service accounts.',
      },
      {
        id: 'b',
        text: 'Attach broad IAM permissions directly to the EC2 worker node instance profile shared by all pods.',
      },
      {
        id: 'c',
        text: 'Store long-lived IAM user access keys inside Kubernetes Secrets in every namespace.',
      },
      {
        id: 'd',
        text: 'Create an AWS IAM Identity Center permission set for each Kubernetes deployment pod.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon EKS Pod Identity replaces per-cluster IAM OIDC provider configuration with a single standard trust principal (pods.eks.amazonaws.com), letting one IAM role be reused across clusters while mapping service accounts to IAM roles cleanly via the EKS API.',
      optionBreakdown: {
        a: 'Correct. EKS Pod Identity eliminates OIDC provider/thumbprint management and simplifies cross-cluster IAM role reuse.',
        b: 'Incorrect. Sharing node instance profile permissions across all pods violates least privilege because unrelated pods inherit each other’s access.',
        c: 'Incorrect. Static IAM access keys in Kubernetes Secrets create credential-rotation and leak risks.',
        d: 'Incorrect. IAM Identity Center is for human workforce login, not workload pod credentials.',
      },
      examClues: [
        '30 Amazon EKS clusters across multiple accounts',
        'Replace per-cluster OIDC identity provider management',
        'Reusable IAM trust relationship for pods',
      ],
      serviceTakeaway:
        'Use Amazon EKS Pod Identity (trusting pods.eks.amazonaws.com) instead of legacy IRSA OIDC providers whenever simplifying multi-cluster pod IAM permissions.',
    },
    source: 'verified',
  },
  {
    id: 'd1-20',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS IAM Roles Anywhere', 'AWS Private CA'],
    scenario:
      'An on-premises factory server fleet needs to upload telemetry files directly to Amazon S3. Security strictly forbids storing long-lived AWS IAM access keys on on-premises disks, yet each server already holds an X.509 certificate issued by the company’s internal PKI / AWS Private CA. How should these on-premises servers obtain temporary AWS credentials?',
    options: [
      {
        id: 'a',
        text: 'Configure AWS IAM Roles Anywhere with a trust anchor pointing to the corporate CA so servers exchange signed X.509 certificates for temporary STS IAM role credentials.',
      },
      {
        id: 'b',
        text: 'Create an IAM user per factory server and rotate its static access key every 90 days via cron.',
      },
      {
        id: 'c',
        text: 'Install the EC2 Instance Metadata Service (IMDSv2) daemon on the on-premises Linux servers.',
      },
      {
        id: 'd',
        text: 'Use Amazon Cognito User Pools with corporate username/password logins baked into server scripts.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS IAM Roles Anywhere lets workloads running outside AWS (on-premises or other clouds) authenticate with X.509 certificates signed by an AWS Private CA or corporate CA and receive short-lived temporary STS credentials.',
      optionBreakdown: {
        a: 'Correct. IAM Roles Anywhere exchanges X.509 certificates for temporary IAM role credentials without static AWS keys.',
        b: 'Incorrect. Static IAM user access keys violate the prohibition against storing long-lived AWS keys on disk.',
        c: 'Incorrect. IMDSv2 (169.254.169.254) exists only inside AWS EC2 Nitro/Xen instances and cannot run on external servers.',
        d: 'Incorrect. Hardcoding user credentials in server scripts is insecure and inappropriate for machine-to-AWS workload auth.',
      },
      examClues: [
        'On-premises server fleet with existing X.509 certificates',
        'Strictly forbids storing long-lived AWS IAM access keys',
      ],
      serviceTakeaway:
        'AWS IAM Roles Anywhere extends temporary IAM role credentials via X.509 PKI certificates to servers running outside AWS.',
    },
    source: 'verified',
  },
  {
    id: 'd1-21',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Verified Permissions'],
    scenario:
      'A multi-tenant SaaS application needs fine-grained, relationship-based authorization inside application code (for example, allowing an editor to modify a document only if they belong to the owning department and the document status is not locked). Developers want to externalize authorization logic into declarative Cedar policies with fast millisecond evaluation and centralized auditability. Which service provides this?',
    options: [
      {
        id: 'a',
        text: 'Amazon Verified Permissions with Cedar policies stored in a managed policy store.',
      },
      {
        id: 'b',
        text: 'AWS Organizations Service Control Policies (SCPs) evaluated per end-user SaaS document request.',
      },
      {
        id: 'c',
        text: 'Amazon VPC Network ACLs filtering HTTP JSON document IDs.',
      },
      {
        id: 'd',
        text: 'AWS IAM Access Analyzer unused access rules.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Verified Permissions is a managed fine-grained authorization service for custom applications using the open-source Cedar policy language, decoupling RBAC/ABAC application permissions from application code.',
      optionBreakdown: {
        a: 'Correct. Amazon Verified Permissions evaluates declarative Cedar policies in milliseconds for custom SaaS application authorization.',
        b: 'Incorrect. SCPs govern AWS IAM API actions across accounts, not end-user business logic inside a SaaS app.',
        c: 'Incorrect. Network ACLs inspect IP addresses and ports only, not application document ownership or status.',
        d: 'Incorrect. IAM Access Analyzer audits AWS IAM policies and resource exposure, not custom app authorization rules.',
      },
      examClues: [
        'Fine-grained authorization inside SaaS application code',
        'Declarative Cedar policies decoupled from application logic',
      ],
      serviceTakeaway:
        'Use Amazon Verified Permissions (Cedar policies) for application-level RBAC/ABAC authorization, distinct from AWS IAM (AWS API permissions).',
    },
    source: 'verified',
  },
  {
    id: 'd1-22',
    domain: 1,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['AWS Systems Manager Session Manager', 'AWS CloudTrail'],
    scenario:
      'A security audit flags a production VPC because administrators connect to private EC2 instances through a public bastion host over SSH port 22 using shared PEM keys, leaving no keystroke or command session audit trail. The security team wants zero public SSH ports, no bastion instances to patch, IAM-controlled access, and full session activity logging to S3. Which TWO actions meet these goals?',
    options: [
      {
        id: 'a',
        text: 'Enable AWS Systems Manager Session Manager on the EC2 instances (via the SSM Agent and AmazonSSMManagedInstanceCore IAM role) and delete the bastion host and port 22 inbound rules.',
      },
      {
        id: 'b',
        text: 'Configure Session Manager session logging to stream encrypted session output to Amazon S3 and CloudWatch Logs, with IAM session start events recorded in CloudTrail.',
      },
      {
        id: 'c',
        text: 'Move the SSH bastion host to a private subnet and allow port 22 from 0.0.0.0/0 on the ALB.',
      },
      {
        id: 'd',
        text: 'Use AWS Secrets Manager to email SSH PEM keys to administrators before each login.',
      },
      {
        id: 'e',
        text: 'Enable VPC Flow Logs to capture decrypted SSH shell commands inside S3.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'AWS Systems Manager Session Manager provides browser and CLI shell access to EC2 instances in private subnets using IAM permissions—requiring zero open inbound ports, zero bastion hosts, and zero SSH keys—while natively logging every session’s commands and output to S3 or CloudWatch Logs.',
      optionBreakdown: {
        a: 'Correct. Session Manager eliminates SSH port 22, PEM keys, and bastion host maintenance.',
        b: 'Correct. Session Manager logs full command/output transcripts to S3/CloudWatch while CloudTrail audits who started sessions.',
        c: 'Incorrect. ALBs do not proxy raw SSH port 22 and allowing 0.0.0.0/0 breaks least privilege.',
        d: 'Incorrect. Distributing PEM keys via email leaves static SSH credentials and open port 22 intact.',
        e: 'Incorrect. VPC Flow Logs capture IP/port metadata only; they never capture encrypted SSH command contents.',
      },
      examClues: [
        'Zero public SSH ports and no bastion instances to patch',
        'IAM-controlled access and full session activity logging to S3',
        'Choose TWO',
      ],
      serviceTakeaway:
        'AWS Systems Manager Session Manager is the standard zero-bastion, zero-inbound-port replacement for SSH/RDP on EC2 instances.',
    },
    source: 'verified',
  },
  {
    id: 'd1-23',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Certificate Manager (ACM)', 'Application Load Balancer'],
    scenario:
      'An operations team experienced a production outage because a manually imported third-party SSL/TLS certificate on an Application Load Balancer expired unnoticed. They want public TLS certificates for their custom domain that renew automatically with zero manual intervention and zero per-certificate cost. What should they use?',
    options: [
      {
        id: 'a',
        text: 'Provision a public TLS certificate in AWS Certificate Manager (ACM) using DNS validation in Route 53 and attach it to the ALB HTTPS listener.',
      },
      {
        id: 'b',
        text: 'Store the private TLS key in an S3 bucket and write a weekly EC2 cron job to re-upload certificates to the ALB.',
      },
      {
        id: 'c',
        text: 'Disable HTTPS on the ALB and terminate TLS inside EC2 Apache configs using self-signed certificates.',
      },
      {
        id: 'd',
        text: 'Use AWS KMS to generate public browser-trusted X.509 certificates automatically.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Certificate Manager (ACM) issues free public SSL/TLS certificates for integrated services like ALB, CloudFront, and API Gateway, and automatically renews DNS-validated certificates before expiration with zero operational effort.',
      optionBreakdown: {
        a: 'Correct. ACM public certificates are free and auto-renew seamlessly when DNS-validated (especially with Route 53).',
        b: 'Incorrect. Manually imported third-party certificates in ACM do NOT auto-renew and require ongoing renewal automation.',
        c: 'Incorrect. Self-signed certificates trigger browser security warnings and add management overhead.',
        d: 'Incorrect. AWS KMS manages symmetric/asymmetric keys, not browser-trusted public CA certificates.',
      },
      examClues: [
        'SSL/TLS certificate expired unnoticed',
        'Renew automatically with zero manual intervention and zero cost',
      ],
      serviceTakeaway:
        'Use ACM-issued public certificates (with DNS validation) for automatic free renewal on ALB, CloudFront, and API Gateway; imported third-party certificates do not auto-renew.',
    },
    source: 'verified',
  },
  {
    id: 'd1-24',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS CloudHSM'],
    scenario:
      'A European payment processor must comply with strict banking regulations requiring cryptographic keys to be generated and stored inside a dedicated, single-tenant Hardware Security Module (HSM) validated to FIPS 140-3 Level 3, where the customer holds exclusive cryptographic custody and AWS cannot access the HSM partition. Which service meets this mandate?',
    options: [
      {
        id: 'a',
        text: 'AWS CloudHSM deployed across multiple Availability Zones.',
      },
      {
        id: 'b',
        text: 'Standard AWS KMS multi-tenant keys with AWS-managed key material.',
      },
      {
        id: 'c',
        text: 'Amazon S3 SSE-S3 default server-side encryption.',
      },
      {
        id: 'd',
        text: 'AWS Secrets Manager encrypted with the default aws/secretsmanager key.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS CloudHSM provides dedicated, single-tenant FIPS 140-3 Level 3 HSM appliances inside your VPC where you retain full exclusive control over the HSM cryptographic keys and user partitions.',
      optionBreakdown: {
        a: 'Correct. AWS CloudHSM provides dedicated single-tenant FIPS 140-3 Level 3 hardware modules under exclusive customer key custody.',
        b: 'Incorrect. Standard AWS KMS uses shared multi-tenant HSMs (unless backed by a CloudHSM custom key store) and does not provide dedicated single-tenant HSM access.',
        c: 'Incorrect. SSE-S3 uses multi-tenant S3 service keys managed entirely by AWS.',
        d: 'Incorrect. Secrets Manager uses standard AWS KMS encryption rather than dedicated customer-operated HSM partitions.',
      },
      examClues: [
        'Dedicated, single-tenant Hardware Security Module (HSM)',
        'FIPS 140-3 Level 3',
        'Exclusive cryptographic custody',
      ],
      serviceTakeaway:
        'Pick AWS CloudHSM whenever requirements explicitly call for single-tenant, dedicated HSM hardware, PKCS#11/JCE HSM APIs, or FIPS 140-3 Level 3 dedicated custody.',
    },
    source: 'verified',
  },
  {
    id: 'd1-25',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Nitro Enclaves', 'AWS KMS'],
    scenario:
      'A healthcare company processes highly sensitive decrypted genomic records inside Amazon EC2 instances. Compliance mandates that even an EC2 root OS administrator with SSH/SSM access to the Linux host must be cryptographically unable to inspect the memory holding decrypted records, and AWS KMS must only release decryption keys to verified signed compute images. Which EC2 capability satisfies this?',
    options: [
      {
        id: 'a',
        text: 'Run the sensitive processing inside an AWS Nitro Enclave paired with a KMS key policy checking Nitro cryptographic attestation measurements (PCRs).',
      },
      {
        id: 'b',
        text: 'Encrypt the root EBS volume with SSE-KMS and use standard Linux file permissions (chmod 600).',
      },
      {
        id: 'c',
        text: 'Store the decrypted records inside EC2 Instance Store NVMe volumes instead of EBS.',
      },
      {
        id: 'd',
        text: 'Place the EC2 instance in an isolated private subnet with no Internet Gateway.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Nitro Enclaves carve out an isolated, hardened VM inside an EC2 instance with no persistent storage, no interactive shell, and no external networking—so even the parent EC2 root user cannot read enclave memory—while KMS validates cryptographic attestation measurements before releasing plaintext keys.',
      optionBreakdown: {
        a: 'Correct. Nitro Enclaves + KMS attestation protect in-use memory even from privileged parent-host root administrators.',
        b: 'Incorrect. EBS encryption protects data at rest on disk, not plaintext memory inside a running Linux OS from root admins.',
        c: 'Incorrect. Instance Store is local disk storage and provides zero memory isolation against the host OS root user.',
        d: 'Incorrect. Private subnet isolation blocks external network access but does not isolate memory from parent EC2 root admins.',
      },
      examClues: [
        'EC2 root OS administrator must be unable to inspect decrypted memory',
        'KMS releases keys only to verified signed compute images',
      ],
      serviceTakeaway:
        'AWS Nitro Enclaves provide confidential computing inside EC2—protecting sensitive data-in-use from parent instance administrators via cryptographic KMS attestation.',
    },
    source: 'verified',
  },
  {
    id: 'd1-26',
    domain: 1,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['AWS CloudTrail', 'AWS KMS'],
    scenario:
      'A compliance team must centralize API audit logs across all 60 accounts in an AWS Organization into a single immutable security account S3 bucket, ensure any tampering with delivered log files is cryptographically detectable, and prevent member account admins from disabling logging. Which TWO controls achieve this?',
    options: [
      {
        id: 'a',
        text: 'Create an AWS CloudTrail organization trail in the management/delegated admin account writing SSE-KMS encrypted logs to a central security S3 bucket.',
      },
      {
        id: 'b',
        text: 'Enable CloudTrail log file integrity validation (SHA-256 hashing and RSA digital signatures) on the organization trail.',
      },
      {
        id: 'c',
        text: 'Ask each member account owner to configure a single-account trail and store logs locally.',
      },
      {
        id: 'd',
        text: 'Use Amazon CloudWatch Logs retention alone without CloudTrail log validation.',
      },
      {
        id: 'e',
        text: 'Enable VPC Flow Logs instead of CloudTrail to record IAM API calls.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'An AWS CloudTrail organization trail automatically logs API events across every current and future member account into one central S3 bucket, and member accounts cannot modify or delete the organization trail. Enabling log file integrity validation creates signed digest files so any alteration is cryptographically detectable.',
      optionBreakdown: {
        a: 'Correct. Organization trails enforce immutable centralized CloudTrail collection across all accounts.',
        b: 'Correct. Log file integrity validation uses SHA-256 hashes and digital signatures to prove logs have not been tampered with.',
        c: 'Incorrect. Per-account local trails can be disabled by member admins and lack centralized aggregation.',
        d: 'Incorrect. CloudWatch Logs alone lacks CloudTrail’s signed digest integrity validation.',
        e: 'Incorrect. VPC Flow Logs record network packet metadata, not AWS IAM/control-plane API calls.',
      },
      examClues: [
        'Centralize API audit logs across 60 accounts in an AWS Organization',
        'Cryptographically detect log tampering',
        'Prevent member account admins from disabling logging',
      ],
      serviceTakeaway:
        'Organization trail + Log File Integrity Validation + central S3 Object Lock bucket is the gold-standard SAA-C03 audit logging architecture.',
    },
    source: 'verified',
  },
  {
    id: 'd1-27',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Config', 'AWS Systems Manager'],
    scenario:
      'A security team wants continuous compliance monitoring across AWS accounts that automatically flags any Amazon S3 bucket made public or any Security Group allowing SSH from 0.0.0.0/0, and immediately executes an automated playbook to revoke the public access within seconds. What AWS service combination should they deploy?',
    options: [
      {
        id: 'a',
        text: 'Enable AWS Config managed rules (such as restricted-ssh and s3-bucket-public-read-prohibited) paired with AWS Systems Manager Automation remediation actions.',
      },
      {
        id: 'b',
        text: 'Use AWS Trusted Advisor free checks alone to automatically revoke Security Group rules.',
      },
      {
        id: 'c',
        text: 'Enable Amazon Inspector to continuously monitor S3 bucket public ACLs and auto-remediate them.',
      },
      {
        id: 'd',
        text: 'Schedule a weekly AWS CloudFormation stack drift report by email.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Config evaluates resource configuration snapshots continuously against managed or custom rules and integrates natively with AWS Systems Manager (SSM) Automation documents for automatic remediation of noncompliant resources.',
      optionBreakdown: {
        a: 'Correct. AWS Config Rules detect noncompliant resource configurations and trigger SSM Automation for immediate auto-remediation.',
        b: 'Incorrect. Trusted Advisor does not execute automatic infrastructure remediation and basic tier omits most security checks.',
        c: 'Incorrect. Inspector scans EC2/ECR/Lambda for software CVEs and network reachability; it does not remediate S3 public policies.',
        d: 'Incorrect. Weekly email reports are slow and manual, missing continuous immediate remediation.',
      },
      examClues: [
        'Continuous compliance monitoring for public S3 or SSH 0.0.0.0/0',
        'Immediate automated remediation playbook',
      ],
      serviceTakeaway:
        'Resource configuration compliance + automated remediation on AWS = AWS Config Rules + SSM Automation documents.',
    },
    source: 'verified',
  },
  {
    id: 'd1-28',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Artifact'],
    scenario:
      'An external enterprise customer’s vendor-risk team asks for AWS’s latest SOC 2 Type II report, ISO 27001 certification, and PCI-DSS Attestation of Compliance covering the underlying AWS cloud infrastructure. Where should the company’s security officer download these official AWS compliance reports?',
    options: [
      {
        id: 'a',
        text: 'AWS Artifact in the AWS Management Console.',
      },
      {
        id: 'b',
        text: 'AWS Security Hub compliance summary export.',
      },
      {
        id: 'c',
        text: 'Amazon Inspector vulnerability PDF report.',
      },
      {
        id: 'd',
        text: 'AWS CloudTrail event history CSV export.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Artifact is the self-service portal providing on-demand access to AWS’s third-party security and compliance audit reports (SOC 1/2/3, ISO 27001, PCI-DSS, HIPAA BAA agreements).',
      optionBreakdown: {
        a: 'Correct. AWS Artifact is the dedicated self-service home for AWS compliance reports and agreements.',
        b: 'Incorrect. Security Hub tracks your own account’s security findings, not AWS’s third-party auditor SOC/ISO reports.',
        c: 'Incorrect. Inspector reports CVE vulnerabilities in your EC2/ECR/Lambda workloads, not AWS infrastructure audits.',
        d: 'Incorrect. CloudTrail records API calls in your account, not SOC 2 or PCI-DSS auditor attestations.',
      },
      examClues: [
        'AWS’s latest SOC 2 Type II, ISO 27001, and PCI-DSS reports',
        'Download official AWS compliance reports',
      ],
      serviceTakeaway:
        'AWS Artifact = downloadable third-party AWS compliance reports & agreements (SOC, ISO, PCI, BAA); AWS Audit Manager = continuously collecting evidence from your own AWS usage for your audits.',
    },
    source: 'verified',
  },
  {
    id: 'd1-29',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon S3 Access Grants', 'AWS IAM Identity Center'],
    scenario:
      'A company stores 500 TB of shared analytics datasets in Amazon S3 and wants to grant thousands of employees directory-based read/write permissions down to specific prefixes based on their corporate Okta/IAM Identity Center group membership—without hitting the 20 KB S3 bucket policy size limit or creating hundreds of IAM roles. Which S3 feature solves this cleanly?',
    options: [
      {
        id: 'a',
        text: 'Configure Amazon S3 Access Grants integrated with AWS IAM Identity Center to map directory groups directly to S3 bucket/prefix permissions.',
      },
      {
        id: 'b',
        text: 'Add every individual employee ARN into one massive S3 bucket policy JSON document.',
      },
      {
        id: 'c',
        text: 'Enable S3 Object Access Control Lists (ACLs) on all 500 TB of objects per user.',
      },
      {
        id: 'd',
        text: 'Create 2,000 separate S3 buckets, one for each employee.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon S3 Access Grants maps corporate directory identities (via IAM Identity Center) or IAM principals to granular S3 bucket/prefix permissions at enterprise scale, avoiding the 20 KB bucket policy ceiling and IAM role explosion.',
      optionBreakdown: {
        a: 'Correct. S3 Access Grants scales directory-group-to-S3-prefix permissions cleanly via IAM Identity Center.',
        b: 'Incorrect. S3 bucket policies have a hard 20 KB size limit and cannot hold thousands of individual grants.',
        c: 'Incorrect. S3 ACLs are legacy, disabled by default with Bucket Owner Enforced, and cannot scale cleanly to directory groups.',
        d: 'Incorrect. AWS accounts default to 100–1,000 S3 buckets and splitting shared datasets into 2,000 buckets breaks manageability.',
      },
      examClues: [
        'Thousands of employees mapped via Okta/IAM Identity Center groups',
        'Granular S3 prefix permissions without hitting 20 KB bucket policy limit',
      ],
      serviceTakeaway:
        'Use Amazon S3 Access Grants when mapping large numbers of corporate directory users/groups (via IAM Identity Center) to fine-grained S3 prefixes.',
    },
    source: 'verified',
  },
  {
    id: 'd1-30',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'S3 Presigned URLs'],
    scenario:
      'A photo-printing web app stores private high-resolution customer albums in a locked-down Amazon S3 bucket. Authenticated users occasionally need to download a specific 200 MB print file directly from S3 for 5 minutes, without proxying the 200 MB file through backend EC2/Lambda servers or creating IAM users for customers. What is the best pattern?',
    options: [
      {
        id: 'a',
        text: 'Have the authenticated backend generate a short-lived (5-minute) S3 Presigned URL using its IAM role and return that URL to the client.',
      },
      {
        id: 'b',
        text: 'Temporarily toggle S3 Block Public Access off for 5 minutes during each download.',
      },
      {
        id: 'c',
        text: 'Stream the 200 MB file synchronously through an AWS Lambda API Gateway proxy.',
      },
      {
        id: 'd',
        text: 'Embed the backend IAM role’s permanent credentials inside the browser JavaScript.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'S3 Presigned URLs allow an authorized backend to issue a cryptographically signed, time-limited (e.g., 5-minute) URL for a single object operation, offloading heavy binary transfers directly to S3 with zero public bucket exposure.',
      optionBreakdown: {
        a: 'Correct. Presigned URLs provide temporary, object-scoped direct S3 download/upload access without opening the bucket.',
        b: 'Incorrect. Toggling bucket public access exposes objects globally and creates severe security race conditions.',
        c: 'Incorrect. API Gateway payloads cap at 10 MB and Lambda synchronous payloads at 6 MB, failing on 200 MB files.',
        d: 'Incorrect. Exposing IAM credentials in client browsers compromises the entire role.',
      },
      examClues: [
        'Private S3 bucket',
        'Download 200 MB file directly for 5 minutes without proxying through backend',
      ],
      serviceTakeaway:
        'S3 Presigned URLs are the standard lightweight pattern for temporary, object-specific direct browser uploads/downloads against private S3 buckets.',
    },
    source: 'verified',
  },
  {
    id: 'd1-31',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon S3', 'S3 Block Public Access'],
    scenario:
      'A central security team wants to guarantee that no bucket across any member account in their AWS Organization can ever accidentally expose objects publicly via bucket ACLs or permissive bucket policies, while ensuring the bucket-owning account automatically owns every object uploaded by partner accounts. Which TWO-part S3 setting / account control enforces this?',
    options: [
      {
        id: 'a',
        text: 'Enable S3 Block Public Access at the AWS account level (all 4 settings) and set S3 Object Ownership to Bucket owner enforced (disabling ACLs).',
      },
      {
        id: 'b',
        text: 'Set S3 Object Ownership to Object writer and rely on public-read ACL overrides.',
      },
      {
        id: 'c',
        text: 'Enable S3 Static Website Hosting on every bucket to disable ACL evaluations.',
      },
      {
        id: 'd',
        text: 'Use an S3 Lifecycle rule to delete public objects once every 24 hours.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Account-level S3 Block Public Access overrides any bucket policy or ACL attempting to grant public access, and setting Object Ownership to Bucket owner enforced disables legacy ACLs so the bucket owner automatically owns all uploaded objects.',
      optionBreakdown: {
        a: 'Correct. Account-level Block Public Access prevents public exposure and Bucket owner enforced disables ACLs while unifying object ownership.',
        b: 'Incorrect. Object writer leaves uploaded cross-account objects owned by the uploader rather than the bucket owner.',
        c: 'Incorrect. Static Website Hosting requires public reads and does not enforce bucket owner ownership.',
        d: 'Incorrect. Deleting files every 24 hours leaves a full day of public data exposure and destroys data.',
      },
      examClues: [
        'Never accidentally expose objects publicly via ACLs or policies',
        'Bucket-owning account automatically owns every uploaded object',
      ],
      serviceTakeaway:
        'Always turn on S3 Block Public Access (account-level) and keep S3 Object Ownership set to Bucket owner enforced (ACLs disabled) for modern S3 security.',
    },
    source: 'verified',
  },
  {
    id: 'd1-32',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS KMS'],
    scenario:
      'A regulated fintech company encrypts production RDS and S3 data using an AWS KMS customer managed key (CMK). Under new internal policy, the cryptographic key backing must rotate automatically every 90 days (shorter than the standard 365-day cycle), and previously encrypted data must remain readable without re-encrypting existing terabytes of data. What KMS feature supports this?',
    options: [
      {
        id: 'a',
        text: 'Enable automatic key rotation on the KMS symmetric CMK with a custom rotation period set to 90 days.',
      },
      {
        id: 'b',
        text: 'Delete the old CMK every 90 days and immediately schedule 7-day deletion.',
      },
      {
        id: 'c',
        text: 'Switch to AWS-managed keys (aws/s3), which allow custom 30-to-90-day rotation intervals.',
      },
      {
        id: 'd',
        text: 'Manually copy every S3 object to a new bucket with a new key every 90 days.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS KMS supports configurable automatic key rotation intervals on symmetric customer managed keys (from 90 days up to 2,560 days), retaining previous backing key versions transparently so existing ciphertext remains decryptable without re-encryption.',
      optionBreakdown: {
        a: 'Correct. KMS custom rotation period (down to 90 days) preserves old key material for decryption while rotating new encryptions automatically.',
        b: 'Incorrect. Deleting a KMS key makes all data encrypted with it permanently unrecoverable.',
        c: 'Incorrect. AWS-managed keys rotate on a fixed 1-year schedule and cannot be customized to 90 days.',
        d: 'Incorrect. Manual re-encryption of terabytes of data is unnecessary and error-prone.',
      },
      examClues: [
        'Rotate automatically every 90 days (shorter than 365 days)',
        'Existing data remains readable without re-encrypting',
      ],
      serviceTakeaway:
        'AWS KMS symmetric Customer Managed Keys support customizable automatic rotation periods (90 to 2,560 days) while transparently retaining prior key versions for decrypting older data.',
    },
    source: 'verified',
  },
  {
    id: 'd1-33',
    domain: 1,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['AWS Control Tower', 'AWS Organizations'],
    scenario:
      'An enterprise starting a multi-account cloud migration wants an automated landing zone with pre-configured Security and Sandbox OUs, an Account Factory for provisioning compliant accounts with baseline VPC/logging, and pre-packaged preventive and detective guardrails enforced across all accounts. Which TWO capabilities describe AWS Control Tower?',
    options: [
      {
        id: 'a',
        text: 'Provides an Account Factory and multi-account landing zone orchestrated over AWS Organizations, CloudTrail, and AWS Config.',
      },
      {
        id: 'b',
        text: 'Enforces preventive controls (implemented via SCPs/RCPs) and detective controls (implemented via AWS Config rules) from a centralized dashboard.',
      },
      {
        id: 'c',
        text: 'Replaces AWS KMS as a dedicated hardware HSM appliance inside private subnets.',
      },
      {
        id: 'd',
        text: 'Acts as an inline Layer 7 web application firewall blocking SQL injection on ALBs.',
      },
      {
        id: 'e',
        text: 'Eliminates the need for AWS Organizations entirely by running outside IAM.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'AWS Control Tower orchestrates a best-practice multi-account landing zone on top of AWS Organizations, provisioning accounts cleanly via Account Factory and enforcing preventive (SCPs/RCPs) and detective (AWS Config) controls.',
      optionBreakdown: {
        a: 'Correct. Control Tower builds a governed landing zone and Account Factory over Organizations, CloudTrail, and Config.',
        b: 'Correct. Control Tower categorizes governance into preventive controls (SCP/RCP) and detective controls (Config rules).',
        c: 'Incorrect. Control Tower is governance orchestration, not an HSM encryption appliance.',
        d: 'Incorrect. AWS WAF handles Layer 7 SQLi/XSS inspection, not Control Tower.',
        e: 'Incorrect. Control Tower explicitly builds on top of and manages AWS Organizations.',
      },
      examClues: [
        'Automated multi-account landing zone and Account Factory',
        'Pre-packaged preventive and detective guardrails',
        'Choose TWO',
      ],
      serviceTakeaway:
        'AWS Control Tower is the fastest path to a governed multi-account landing zone combining Organizations SCPs/RCPs (preventive) and Config rules (detective).',
    },
    source: 'verified',
  },
  {
    id: 'd1-34',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Lake Formation', 'Amazon Athena'],
    scenario:
      'A healthcare analytics lake stores patient Parquet tables in Amazon S3 queried via Amazon Athena and Amazon EMR. Data analysts in Marketing should query aggregated visit counts but must be blocked from reading the ssn and diagnosis columns and must only see rows where region = "EU"—without duplicating Parquet files into separate S3 buckets. What service enforces this?',
    options: [
      {
        id: 'a',
        text: 'Use AWS Lake Formation fine-grained access control with column-level, row-level, and cell-level permissions on the Glue Data Catalog table.',
      },
      {
        id: 'b',
        text: 'Create an S3 bucket policy filtering individual Parquet rows where region = "EU".',
      },
      {
        id: 'c',
        text: 'Use an IAM policy condition on s3:GetObject restricting specific Parquet column names.',
      },
      {
        id: 'd',
        text: 'Attach a Security Group rule to Amazon Athena blocking the ssn column.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Lake Formation provides centralized table, column, row, and cell-level permissions over S3 data lakes integrated with Athena, Redshift Spectrum, Glue, and EMR—without duplicating underlying S3 Parquet files.',
      optionBreakdown: {
        a: 'Correct. Lake Formation enforces column, row, and cell-level data lake security cleanly on a single shared S3 dataset.',
        b: 'Incorrect. S3 bucket policies operate at the bucket/prefix/object key level and cannot filter inside Parquet rows or columns.',
        c: 'Incorrect. IAM S3 actions cannot restrict access to individual columns inside a Parquet file.',
        d: 'Incorrect. Security Groups inspect IP/port traffic only, not SQL table schemas.',
      },
      examClues: [
        'Parquet tables in S3 queried via Athena and EMR',
        'Column-level and row-level filtering without duplicating S3 files',
      ],
      serviceTakeaway:
        'Whenever an S3 data lake requires database-style table, column, row, or cell-level access control across Athena/EMR/Redshift, use AWS Lake Formation.',
    },
    source: 'verified',
  },
  {
    id: 'd1-35',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['Amazon Route 53 Resolver DNS Firewall'],
    scenario:
      'A security team wants to prevent compromised EC2 instances inside private VPC subnets from exfiltrating data over DNS tunneling or resolving known command-and-control malicious domains when making outbound VPC DNS queries. What managed AWS control enforces outbound DNS domain allow/deny lists inside the VPC?',
    options: [
      {
        id: 'a',
        text: 'Configure Amazon Route 53 Resolver DNS Firewall rule groups with AWS Managed Domain Lists and associate them with the VPCs.',
      },
      {
        id: 'b',
        text: 'Add domain name strings directly into a VPC Network ACL outbound rule.',
      },
      {
        id: 'c',
        text: 'Attach an AWS WAF web ACL to the VPC Route 53 Resolver IP.',
      },
      {
        id: 'd',
        text: 'Disable DNS resolution on the VPC to stop all internal service discovery.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Route 53 Resolver DNS Firewall inspects and filters outbound DNS queries made from VPC resources against managed threat-intelligence lists (malware, botnets, command-and-control) or custom domain allow/deny lists.',
      optionBreakdown: {
        a: 'Correct. Route 53 Resolver DNS Firewall blocks malicious outbound DNS queries directly inside the VPC.',
        b: 'Incorrect. Network ACLs only filter IP CIDRs and port numbers, not DNS domain names.',
        c: 'Incorrect. AWS WAF inspects HTTP/HTTPS traffic on CloudFront/ALB/API Gateway, not VPC UDP/53 DNS queries.',
        d: 'Incorrect. Disabling VPC DNS breaks AWS PrivateLink, RDS endpoints, and internal service discovery.',
      },
      examClues: [
        'Prevent compromised EC2 instances from resolving malicious C2 domains',
        'Filter outbound VPC DNS queries',
      ],
      serviceTakeaway:
        'Route 53 Resolver DNS Firewall protects outbound VPC DNS queries against malware domains and DNS exfiltration; AWS Network Firewall inspects broader L4-L7 VPC packet flows.',
    },
    source: 'verified',
  },
  {
    id: 'd1-36',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon EC2', 'IMDSv2'],
    scenario:
      'A security audit reveals that a web application running on EC2 has a Server-Side Request Forgery (SSRF) vulnerability that could let an attacker send unauthenticated HTTP GET requests to 169.254.169.254 and steal the EC2 instance profile’s temporary IAM credentials. What immediate EC2 configuration mitigates SSRF credential theft?',
    options: [
      {
        id: 'a',
        text: 'Require Instance Metadata Service Version 2 (IMDSv2) on all EC2 instances (HttpTokens = required), enforcing session-oriented PUT token headers.',
      },
      {
        id: 'b',
        text: 'Keep IMDSv1 enabled and attach AdministratorAccess to the EC2 role.',
      },
      {
        id: 'c',
        text: 'Block outbound TCP port 443 in the EC2 Security Group.',
      },
      {
        id: 'd',
        text: 'Move the EC2 instance into a public subnet with an Elastic IP.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'IMDSv2 requires an initial HTTP PUT request with a custom X-aws-ec2-metadata-token-ttl-seconds header to obtain a session token before reading metadata—blocking common GET-only SSRF proxies and open web-application firewalls from stealing IAM role credentials.',
      optionBreakdown: {
        a: 'Correct. Requiring IMDSv2 (HttpTokens=required) stops classic SSRF attacks against 169.254.169.254.',
        b: 'Incorrect. IMDSv1 permits simple unauthenticated GET requests, and AdministratorAccess dramatically worsens the blast radius.',
        c: 'Incorrect. Blocking HTTPS port 443 breaks outbound AWS SDK API calls without blocking internal link-local 169.254.169.254 access.',
        d: 'Incorrect. Public subnets increase attack surface and do nothing to protect IMDS.',
      },
      examClues: [
        'SSRF vulnerability targeting 169.254.169.254',
        'Steal EC2 instance profile temporary IAM credentials',
      ],
      serviceTakeaway:
        'Always mandate IMDSv2 (HttpTokens = required) on EC2 launch templates to protect instance-role credentials against SSRF vulnerabilities.',
    },
    source: 'verified',
  },
  {
    id: 'd1-37',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['AWS Private CA', 'Application Load Balancer'],
    scenario:
      'A financial microservices platform communicates exclusively inside private VPCs using mutual TLS (mTLS) where both servers and internal client containers must present private X.509 certificates trusted by the organization—never issued by public CAs. Which AWS service issues and manages private internal certificates?',
    options: [
      {
        id: 'a',
        text: 'AWS Private Certificate Authority (AWS Private CA) integrated with AWS Certificate Manager.',
      },
      {
        id: 'b',
        text: 'ACM public DNS-validated certificates.',
      },
      {
        id: 'c',
        text: 'AWS KMS symmetric encryption keys.',
      },
      {
        id: 'd',
        text: 'Amazon Cognito Identity Pools.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Private CA provides a highly available private PKI hierarchy to issue private X.509 end-entity and mTLS certificates for internal services, IoT fleets, and IAM Roles Anywhere without exposing private domains to public CT logs.',
      optionBreakdown: {
        a: 'Correct. AWS Private CA manages private internal root/subordinate CAs and issues private mTLS certificates.',
        b: 'Incorrect. ACM public certificates are issued for public internet domains, logged publicly, and cannot serve as a private organizational CA.',
        c: 'Incorrect. KMS does not act as an X.509 Certificate Authority for issuing mTLS leaf certificates automatically via ACM.',
        d: 'Incorrect. Cognito Identity Pools issue temporary STS IAM tokens, not private PKI X.509 certificates.',
      },
      examClues: [
        'Internal mutual TLS (mTLS) inside private VPCs',
        'Private X.509 certificates never issued by public CAs',
      ],
      serviceTakeaway:
        'ACM public certificates = free public TLS; AWS Private CA = internal private PKI, mTLS client certificates, and IAM Roles Anywhere trust anchors.',
    },
    source: 'verified',
  },
  {
    id: 'd1-38',
    domain: 1,
    selectCount: 2,
    isLatestAws: false,
    awsServices: ['VPC Flow Logs', 'VPC Traffic Mirroring'],
    scenario:
      'A security engineering team needs two different levels of VPC network visibility: (1) lightweight metadata logs across every subnet showing accepted and rejected source/destination IPs and ports stored cheaply in S3, and (2) full Layer 7 packet payload capture copied from specific flagged ENIs to an out-of-band IDS appliance for deep forensic inspection. Which TWO features provide these?',
    options: [
      {
        id: 'a',
        text: 'Enable VPC Flow Logs at the VPC/subnet level delivering metadata records to Amazon S3.',
      },
      {
        id: 'b',
        text: 'Configure VPC Traffic Mirroring on the flagged EC2 Nitro ENIs to copy full network packets to the IDS target.',
      },
      {
        id: 'c',
        text: 'Use VPC Flow Logs alone to capture full decrypted HTTP packet payloads.',
      },
      {
        id: 'd',
        text: 'Use AWS CloudTrail to log every TCP packet entering an EC2 ENI.',
      },
      {
        id: 'e',
        text: 'Attach an S3 Bucket Policy to inspect live ENI packet headers.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'VPC Flow Logs capture compact IP/port/accept-reject metadata (no packet payloads) cheaply to S3 or CloudWatch Logs, whereas VPC Traffic Mirroring copies full network packet payloads from Nitro ENIs to out-of-band monitoring/IDS targets.',
      optionBreakdown: {
        a: 'Correct. VPC Flow Logs capture lightweight IP/port ACCEPT/REJECT metadata cleanly to S3.',
        b: 'Correct. VPC Traffic Mirroring duplicates full packet payloads from Nitro ENIs to an IDS appliance.',
        c: 'Incorrect. VPC Flow Logs never record packet payloads—only 5-tuple metadata and byte/packet counts.',
        d: 'Incorrect. CloudTrail records AWS control-plane/data API calls, not VPC TCP packets.',
        e: 'Incorrect. S3 Bucket Policies govern S3 API requests, not VPC ENI packet capture.',
      },
      examClues: [
        'Lightweight IP/port accept/reject metadata to S3',
        'Full packet payload capture copied from ENIs to an IDS appliance',
        'Choose TWO',
      ],
      serviceTakeaway:
        'VPC Flow Logs = IP/port/action metadata only; VPC Traffic Mirroring = full packet payload inspection copied to an out-of-band NLB/GWLB/ENI analyzer.',
    },
    source: 'verified',
  },
  {
    id: 'd1-39',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon API Gateway', 'Lambda Authorizer'],
    scenario:
      'A B2B partner API runs on Amazon API Gateway. External enterprise clients send custom opaque OAuth bearer tokens minted by a legacy third-party identity broker, and API Gateway must validate those tokens, extract tenant scopes, and return an IAM policy caching the authorization decision for 5 minutes before invoking backend microservices. What API Gateway auth mechanism fits?',
    options: [
      {
        id: 'a',
        text: 'Attach an Amazon API Gateway Lambda Authorizer (token-based) with response caching enabled for 300 seconds.',
      },
      {
        id: 'b',
        text: 'Configure API Gateway AWS_IAM authorization and ask external partners to use the legacy opaque token as a SigV4 header.',
      },
      {
        id: 'c',
        text: 'Require an API Gateway API Key header alone as the sole authentication and authorization check.',
      },
      {
        id: 'd',
        text: 'Configure an Amazon S3 bucket policy on the API Gateway stage.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'An API Gateway Lambda Authorizer validates arbitrary custom bearer tokens (or request parameters) against external/legacy brokers, returns a dynamic IAM policy with tenant context, and natively caches the authorization decision up to 3,600 seconds.',
      optionBreakdown: {
        a: 'Correct. Lambda Authorizers handle custom/legacy opaque tokens, emit dynamic IAM policies, and cache results for 300s.',
        b: 'Incorrect. AWS_IAM requires valid AWS IAM SigV4 signed requests, not third-party opaque bearer tokens.',
        c: 'Incorrect. API Gateway explicitly warns that API Keys are for usage-plan throttling/metering, NOT authentication or security.',
        d: 'Incorrect. S3 bucket policies apply to S3 buckets, not API Gateway endpoints.',
      },
      examClues: [
        'Custom opaque bearer tokens from a legacy third-party broker',
        'Cache authorization decision for 5 minutes',
      ],
      serviceTakeaway:
        'API Gateway auth choices: AWS_IAM (internal AWS callers/SigV4), Cognito/JWT Authorizer (standard OIDC/JWTs), Lambda Authorizer (custom/opaque tokens or complex logic). Never use API Keys for security.',
    },
    source: 'verified',
  },
  {
    id: 'd1-40',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS WAF', 'Amazon CloudFront'],
    scenario:
      'A ticket-booking storefront behind Amazon CloudFront is being overwhelmed by automated headless-browser scrapers and credential-stuffing bots that mimic legitimate user agents and rotate IP addresses rapidly, bypassing simple rate limits. What AWS WAF capability blocks automated bot traffic with minimal custom rule maintenance?',
    options: [
      {
        id: 'a',
        text: 'Enable the AWS WAF Bot Control managed rule group (Targeted level with browser interrogation/CAPTCHA challenges) on the CloudFront web ACL.',
      },
      {
        id: 'b',
        text: 'Block individual rotating IPv4 addresses manually in a VPC Network ACL.',
      },
      {
        id: 'c',
        text: 'Disable HTTPS on CloudFront so bots cannot negotiate TLS handshakes.',
      },
      {
        id: 'd',
        text: 'Switch CloudFront from OAC to public S3 access.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS WAF Bot Control (Common and Targeted protection levels) uses AWS-managed bot signatures, browser fingerprinting, token challenges, and behavioral machine learning to stop rotating-IP headless scrapers and credential-stuffing bots.',
      optionBreakdown: {
        a: 'Correct. AWS WAF Bot Control detects sophisticated rotating-IP bots using managed signatures and browser/behavioral challenges.',
        b: 'Incorrect. Manual NACL IP blocking cannot keep pace with rotating botnets and does not inspect CloudFront edge requests.',
        c: 'Incorrect. Disabling HTTPS breaks security and compliance for legitimate ticket buyers.',
        d: 'Incorrect. S3 public access has nothing to do with bot scraping against dynamic ticket endpoints.',
      },
      examClues: [
        'Headless-browser scrapers and credential-stuffing bots',
        'Rotating IP addresses bypassing simple rate limits',
      ],
      serviceTakeaway:
        'Use AWS WAF Bot Control (and Fraud Control Account Takeover Prevention) when scenarios describe scrapers, rotating-IP bots, or credential stuffing.',
    },
    source: 'verified',
  },
  {
    id: 'd1-41',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon RDS', 'Amazon Aurora', 'AWS IAM'],
    scenario:
      'Containerized microservices running on Amazon ECS Fargate connect to an Amazon Aurora MySQL cluster. Security requires passwordless database authentication using short-lived 15-minute tokens tied directly to each microservice’s IAM task role rather than static database passwords, with moderate connection rates (< 200 new connections/sec). What feature provides this?',
    options: [
      {
        id: 'a',
        text: 'Enable IAM database authentication on the Aurora cluster and have ECS tasks generate temporary RDS auth tokens via IAM.',
      },
      {
        id: 'b',
        text: 'Store a shared permanent MySQL root password in plaintext inside the Docker image.',
      },
      {
        id: 'c',
        text: 'Disable TLS on Aurora so ECS tasks can connect without credentials.',
      },
      {
        id: 'd',
        text: 'Use an S3 bucket policy to authenticate MySQL TCP port 3306 packets.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'IAM database authentication for RDS and Aurora allows services to authenticate using temporary, 15-minute IAM authentication tokens tied to an IAM role—eliminating stored database passwords for moderate connection rates.',
      optionBreakdown: {
        a: 'Correct. IAM DB auth uses 15-minute temporary IAM tokens tied to the ECS task role with zero static database passwords.',
        b: 'Incorrect. Hardcoding root passwords in container images is a severe security violation.',
        c: 'Incorrect. Disabling TLS weakens transport security and does not enable passwordless IAM authentication.',
        d: 'Incorrect. S3 bucket policies do not govern MySQL database logins.',
      },
      examClues: [
        'Passwordless database auth with 15-minute tokens tied to IAM role',
        'Moderate connection rate (< 200 new connections/sec)',
      ],
      serviceTakeaway:
        'IAM database authentication on RDS/Aurora issues 15-minute temporary tokens via IAM roles (best for moderate connection rates; combine with RDS Proxy or Secrets Manager for extreme connection spikes).',
    },
    source: 'verified',
  },
  {
    id: 'd1-42',
    domain: 1,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon Bedrock Knowledge Bases', 'Amazon S3'],
    scenario:
      'A multi-department enterprise is building one shared Amazon Bedrock Knowledge Base containing HR, Finance, and Engineering documents stored in Amazon S3. When an Engineering employee asks a question, retrieved RAG chunks must be strictly restricted to Engineering or Public documents so confidential HR/Finance passages never enter the LLM prompt context. Which TWO steps enforce this cleanly?',
    options: [
      {
        id: 'a',
        text: 'Attach JSON metadata files (e.g., {"department": "engineering"}) alongside each source document in S3 during Knowledge Base ingestion.',
      },
      {
        id: 'b',
        text: 'Pass an explicit metadata retrievalFilter matching the authenticated user’s verified department claims in the Bedrock Retrieve / RetrieveAndGenerate API call.',
      },
      {
        id: 'c',
        text: 'Instruct the LLM in the system prompt: "Please ignore HR documents if the user is in Engineering."',
      },
      {
        id: 'd',
        text: 'Disable chunking in the Knowledge Base so all documents merge into one vector.',
      },
      {
        id: 'e',
        text: 'Rely on S3 Server Access Logging to block unauthorized RAG chunks after the LLM already answered.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon Bedrock Knowledge Bases supports deterministic metadata filtering during vector retrieval: documents carry sidecar `.metadata.json` attributes in S3, and the application passes a server-verified `retrievalFilter` so unauthorized chunks are excluded before prompt construction.',
      optionBreakdown: {
        a: 'Correct. Sidecar `.metadata.json` files index department/access attributes alongside each vector chunk.',
        b: 'Correct. Passing a deterministic `retrievalFilter` enforces pre-retrieval access boundaries before the LLM ever sees restricted text.',
        c: 'Incorrect. Prompt instructions are non-deterministic and vulnerable to prompt injection; confidential data would still enter the prompt.',
        d: 'Incorrect. Merging all documents destroys retrieval precision and tenant isolation.',
        e: 'Incorrect. Access logs are passive audit records and cannot prevent unauthorized context injection.',
      },
      examClues: [
        'One shared Amazon Bedrock Knowledge Base for HR, Finance, and Engineering',
        'Confidential passages must never enter the LLM prompt context',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Never rely on LLM system prompts for RAG data access control—use deterministic metadata filtering (`retrievalFilter` + `.metadata.json` attributes) in Amazon Bedrock Knowledge Bases.',
    },
    source: 'verified',
  },
  {
    id: 'd1-43',
    domain: 1,
    selectCount: 1,
    isLatestAws: false,
    awsServices: ['Amazon Macie', 'AWS Organizations'],
    scenario:
      'A multinational retailer with 45 AWS accounts suspects employees have exported unencrypted CSVs containing customer credit card numbers and national IDs into ad-hoc S3 buckets. The CISO wants an automated, low-effort way to continuously scan existing and newly uploaded S3 objects across the entire organization and alert Security Hub if credit card numbers appear. Which service should be enabled?',
    options: [
      {
        id: 'a',
        text: 'Designate a delegated administrator for Amazon Macie in AWS Organizations and run automated sensitive data discovery across all member accounts’ S3 buckets.',
      },
      {
        id: 'b',
        text: 'Enable Amazon GuardDuty S3 Protection, which parses CSV contents for credit card regex patterns.',
      },
      {
        id: 'c',
        text: 'Enable AWS Config s3-bucket-versioning-enabled rule across the organization.',
      },
      {
        id: 'd',
        text: 'Use Amazon Inspector to scan S3 object contents for PCI-DSS credit card numbers.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'Amazon Macie integrates with AWS Organizations via a delegated administrator to provide automated sensitive data discovery—identifying PII, credit card numbers, and credentials across S3 buckets and publishing findings to Security Hub.',
      optionBreakdown: {
        a: 'Correct. Amazon Macie automatically discovers credit card numbers and PII inside S3 objects across an AWS Organization.',
        b: 'Incorrect. GuardDuty S3 Protection analyzes CloudTrail S3 data-event API patterns (anomalous access), not file contents.',
        c: 'Incorrect. AWS Config checks bucket metadata/settings like versioning, not CSV file contents.',
        d: 'Incorrect. Amazon Inspector scans EC2, ECR, and Lambda for software CVEs, not S3 CSV contents.',
      },
      examClues: [
        '45 AWS accounts with CSVs in S3',
        'Detect customer credit card numbers and national IDs inside S3 objects',
      ],
      serviceTakeaway:
        'Whenever a scenario asks to inspect actual S3 object contents for PII, PHI, financial data, or credit card numbers across an organization, Amazon Macie is the exact fit.',
    },
    source: 'verified',
  },
  {
    id: 'd1-44',
    domain: 1,
    selectCount: 1,
    isLatestAws: true,
    awsServices: ['AWS Audit Manager', 'AWS Config'],
    scenario:
      'An engineering organization prepares for annual PCI-DSS and HIPAA audits by spending weeks taking manual screenshots of IAM policies, CloudTrail settings, and Security Hub findings across dozens of accounts. They want a service that continuously collects, maps, and organizes AWS evidence against pre-built PCI-DSS and HIPAA frameworks into ready-to-review assessment reports. Which service automates this?',
    options: [
      {
        id: 'a',
        text: 'AWS Audit Manager configured with PCI-DSS and HIPAA prebuilt frameworks.',
      },
      {
        id: 'b',
        text: 'AWS Artifact alone to generate screenshots of the customer’s IAM roles.',
      },
      {
        id: 'c',
        text: 'Amazon S3 Storage Lens.',
      },
      {
        id: 'd',
        text: 'AWS Trusted Advisor cost optimization pillar.',
      },
    ],
    correctOptionIds: ['a'],
    explanation: {
      whyCorrect:
        'AWS Audit Manager continuously gathers automated evidence from AWS Config, CloudTrail, Security Hub, and API snapshots, mapping it directly to compliance framework controls (PCI-DSS, HIPAA, SOC 2, GDPR) to eliminate manual audit screenshots.',
      optionBreakdown: {
        a: 'Correct. AWS Audit Manager continuously collects and maps your AWS evidence into PCI-DSS and HIPAA audit reports.',
        b: 'Incorrect. AWS Artifact provides AWS’s own infrastructure compliance reports, not continuous evidence collection for your workload.',
        c: 'Incorrect. S3 Storage Lens monitors S3 storage metrics and costs, not PCI-DSS/HIPAA compliance evidence.',
        d: 'Incorrect. Trusted Advisor cost checks do not map CloudTrail/Config evidence to HIPAA controls.',
      },
      examClues: [
        'Eliminate manual screenshots for PCI-DSS and HIPAA audits',
        'Continuously collect and map AWS evidence into assessment reports',
      ],
      serviceTakeaway:
        'AWS Artifact = download AWS’s own compliance reports; AWS Audit Manager = continuously collect evidence from YOUR AWS accounts for your audits.',
    },
    source: 'verified',
  },
  {
    id: 'd1-45',
    domain: 1,
    selectCount: 2,
    isLatestAws: true,
    awsServices: ['Amazon S3 Metadata', 'Amazon Athena'],
    scenario:
      'A security and compliance team manages a multi-billion-object S3 general-purpose bucket and needs near-real-time visibility into newly uploaded or modified objects (size, encryption status, KMS key ID, storage class, and custom user tags) using standard SQL—without building custom EventBridge-to-DynamoDB metadata indexing pipelines. Which TWO components deliver this natively?',
    options: [
      {
        id: 'a',
        text: 'Enable Amazon S3 Metadata on the general-purpose bucket so S3 automatically maintains a live, queryable Apache Iceberg metadata table in S3 Tables.',
      },
      {
        id: 'b',
        text: 'Query the S3 Metadata Iceberg table directly with Amazon Athena (or Spark) to audit encryption, tags, and object properties in near-real time.',
      },
      {
        id: 'c',
        text: 'Run daily S3 Inventory CSV dumps and wait 48 hours for near-real-time security audits.',
      },
      {
        id: 'd',
        text: 'Call s3:ListObjectsV2 recursively across billions of keys every 5 minutes.',
      },
      {
        id: 'e',
        text: 'Store object encryption headers inside EC2 Instance Store volumes.',
      },
    ],
    correctOptionIds: ['a', 'b'],
    explanation: {
      whyCorrect:
        'Amazon S3 Metadata automatically captures near-real-time object metadata (system attributes + custom user metadata/tags) into an auto-managed Apache Iceberg table stored in S3 Tables, which analytics/security tools like Amazon Athena can query immediately via SQL.',
      optionBreakdown: {
        a: 'Correct. S3 Metadata automatically populates a queryable Apache Iceberg metadata table within minutes of object changes.',
        b: 'Correct. Amazon Athena queries the S3 Metadata Iceberg table directly using standard SQL.',
        c: 'Incorrect. S3 Inventory delivers daily/weekly batch snapshots rather than near-real-time metadata tables.',
        d: 'Incorrect. Recursive ListObjectsV2 calls across billions of objects are slow, expensive, and omit detailed per-object headers/tags without extra HeadObject calls.',
        e: 'Incorrect. Instance Store is ephemeral EC2 block storage unrelated to S3 object auditing.',
      },
      examClues: [
        'Multi-billion-object S3 bucket needing near-real-time encryption/tag visibility via SQL',
        'Without custom EventBridge-to-DynamoDB pipelines',
        'Choose TWO',
      ],
      serviceTakeaway:
        'Amazon S3 Metadata turns S3 object attributes and custom tags into a near-real-time, automatically updated Apache Iceberg table queryable by Athena and Spark.',
    },
    source: 'verified',
  },
];

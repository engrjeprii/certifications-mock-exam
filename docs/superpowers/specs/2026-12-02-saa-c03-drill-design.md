# Design Doc: AWS SAA-C03 Drill Web App (`saa-c03-drill`)

## 1. Intent & Why
Build a study-first web app for AWS Certified Solutions Architect – Associate (SAA-C03) exam preparation. The user finds long video courses too slow to listen to and wants to learn actively by answering random mock questions with rich, clear answer explanations based on the latest AWS services.

## 2. Goals, Non-Goals & Anti-Goals
**Goals:**
- Instant-start local web app in `/home/albietot/saa-c03-drill` with zero API key or backend required.
- Built-in verified bank of 150 realistic SAA-C03 scenario questions matching official exam domain weights:
  - Domain 1 — Design Secure Architectures (30% = 45 questions)
  - Domain 2 — Design Resilient Architectures (26% = 39 questions)
  - Domain 3 — Design High-Performing Architectures (24% = 36 questions)
  - Domain 4 — Design Cost-Optimized Architectures (20% = 30 questions)
- Mix of single-choice ("Choose ONE", ~80%) and multi-select ("Choose TWO", ~20%) scenarios, with strong coverage (~40%+) of 2024–2026 AWS services (S3 Tables, S3 Vectors, S3 Metadata, S3 Express One Zone, Aurora DSQL, Aurora Serverless v2 scale-to-zero, EKS Auto Mode, Lambda Managed Instances, Lambda Durable Functions, Lambda SnapStart, Amazon Bedrock Knowledge Bases / Guardrails / AgentCore, CloudFront VPC Origins & OAC, DynamoDB Multi-Region Strong Consistency & Warm Throughput, VPC Lattice, EventBridge Pipes, IAM Identity Center & Access Analyzer, ElastiCache for Valkey, Organizations RCPs).
- Structured, learning-first answer explanation revealed immediately in Study Mode (and after submission in Timed Set Mode):
  1. Why the correct answer(s) win (architectural trade-offs & Well-Architected reasoning)
  2. Why each wrong option fails (per-option distractor breakdown)
  3. Key exam clues (specific constraint phrases in the scenario)
  4. Bite-sized service takeaway (2–3 sentences teaching the concept)
- Smart randomizer: shuffles option order per question attempt, avoids repeats until the filtered pool is exhausted, supports Exam-Weighted (30/26/24/20%) or Weakness-Priority selection, and filters by Domain, Latest AWS Only, Missed Queue, Bookmarked, or AI Bank.
- Two modes:
  - Instant Study Mode (default): answer one question -> immediate check & explanation -> next.
  - Timed Set Mode: 10 or 20 questions, 2 min/question countdown timer, flag-for-review, end-of-set domain score summary + full explanation review.
- Optional Live AI Generator (BYOK, Hybrid Option 3): Settings drawer defaulting to **OpenAI** (`gpt-4o-mini` default, plus `gpt-4.1-mini`, `gpt-4.1`), plus Google Gemini and Custom OpenAI-compatible endpoints. Stored only in browser `localStorage`. Generates 1 or 5 fresh questions on demand, validates strict JSON schema, badges questions as `AI-Generated` vs `Verified`, and saves to the local custom pool with individual delete.
- Local progress tracking (`localStorage`): per-domain accuracy, missed-question queue (auto-removed once answered correctly), bookmarks, saved AI questions, and confirmed reset (preserving API key and AI questions).

**Non-Goals:**
- No accounts, cloud sync, backend server, or database.
- No 65-question/130-minute proctored lock-down exam.
- No video lectures or paid tiers.

**Anti-Goals:**
- Shallow one-line explanations that fail to explain distractors.
- Outdated AWS guidance (e.g., legacy CloudFront OAI instead of OAC).
- Requiring an API key before studying.
- Cluttered marketing UI or fake metrics.

## 3. Approaches Considered
1. **Offline Verified Bank + Smart Randomizer** — instant, free, accurate, finite pool.
2. **Live AI Generator Only (BYOK)** — infinite, requires key, slower, hallucination risk.
3. **Hybrid (Selected)** — full verified offline bank ready immediately + optional BYOK AI generator (defaulting to OpenAI) for unlimited fresh questions, clearly badged.

## 4. Technical & UX Decisions
- Stack: React + TypeScript + Vite + Vitest + React Testing Library; client-side only; `localStorage` persistence.
- Visual design: Hallmark `console` (`graphite` colourway, `--scope app`) with hairline panels, amber/cool/ok/bad semantic tokens, and `Atkinson Hyperlegible Mono` reserved strictly for measured figures.
- Keyboard shortcuts: `1`–`5` pick option, `Enter` check/next, `B` bookmark (guarded when typing in inputs or when drawers/modals are open).

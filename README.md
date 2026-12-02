# CertDrill (`certifications-mock-exam`)

Active-learning certification mock exam web app built with React, TypeScript, and Vite. Works completely offline out of the box with a verified 150-question **AWS SAA-C03** bank (including 2024–2026 AWS services), a 159-service functionality drill, rich 4-part explanations, acronym/service hints, and an optional Bring-Your-Own-Key (BYOK) AI generator defaulting to OpenAI.

## Key Features

- **Multi-Certification Architecture:** Switch tracks from the top-bar certification switcher (`AWS SAA-C03` included today). Each certification pack defines its own domains, question bank, acronyms, service hints, passing benchmark, and isolated browser `localStorage` progress.
- **150 Verified SAA-C03 Questions:** Weighted to the official exam blueprint (Secure 30% / 45q, Resilient 26% / 39q, High-Performing 24% / 36q, Cost-Optimized 20% / 30q) with balanced, non-giveaway options and realistic distractors.
- **Three Study Modes:**
  - **Study:** Instant feedback with why the right answer wins, option-by-option distractor breakdown, key exam clues, service hints, and acronyms used.
  - **Services quiz:** 4-option functionality drill (both use-case-to-service and service-to-use-case) with same-category distractors and side-by-side comparison.
  - **Timed set:** 10- or 20-question timed practice with question navigator, flagging, domain breakdown, and full explanation review.
- **Optional Live AI Generator (BYOK):** Supports OpenAI (`gpt-4o-mini` default), Google Gemini, or any OpenAI-compatible endpoint. Keys stay strictly in browser `localStorage`.

## Run Locally

```bash
npm install
npm run dev
```

Run tests and production build:

```bash
npm test -- --run
npm run build
```

## Adding a New Certification Pack

1. Create a new module in `src/data/certifications/<packName>.ts` exporting a `CertificationPack` object (see `src/types/certification.ts` and `src/data/certifications/awsSaaC03.ts` as the template).
2. Add it to `CERTIFICATION_PACKS` in `src/data/certifications/index.ts`.

The certification switcher, domain filters, smart randomizer, timed sets, glossary, progress drawer, and AI generator automatically adapt to the new pack.

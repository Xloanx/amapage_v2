# P01 — Professional Positioning and Evidence Boundary

## Status

Implemented

## Objective

Define the professional narrative and public-evidence rules that all later portfolio content, UI, metadata, and case studies must follow.

## Approved primary positioning

### Headline

> Full-Stack & AI Solutions Engineer | Enterprise Workflow Architecture | Secure Systems Integration

### Short portfolio summary

> Full-stack and AI solutions engineer experienced in delivering secure enterprise workflows, public digital services, and LLM-enabled automation with TypeScript, React, Next.js, Node.js, Python, Prisma, PostgreSQL, and MongoDB. Hands-on across identity and access management, workflow architecture, systems integration, offline synchronization, document processing, analytics, and automated testing. Uses AI-assisted methods for architecture, implementation, debugging, testing, and documentation, with human oversight and security-focused validation.

This avoids an unverified numerical years-of-experience claim while retaining senior-level scope.

## Approved capability pillars

### Enterprise Workflow Architecture

Multi-role approval routing, operational work queues, escalation, audit trails, reporting, offline workflows, and policy-aware business automation.

### Secure Systems Integration

Identity and access management, scoped authorization, MFA and session security, versioned contracts, idempotent event delivery, private document handling, and third-party integration.

### AI Engineering & AI-Assisted Delivery

LLM/RAG and knowledge-grounded product capabilities, human-reviewed automation, and disciplined use of AI assistants across requirements, design, implementation, debugging, tests, and documentation.

## Terminology contract

- **AI engineering** means building AI capabilities into products, including LLM integration, RAG, vector retrieval, knowledge grounding, prompt design, provider integration, fallback behaviour, and human review.
- **AI-assisted software engineering** means using coding assistants across requirements, architecture, implementation, debugging, tests, and documentation. Human review and executable verification remain final gates.
- **Workflow automation** means translating operations into governed state transitions, authorization, approvals, queues, notifications, escalation, audit trails, and integrations. It does not require an LLM.

These terms must not be presented as interchangeable.

## Ownership language

- Use **architected** when personal responsibility for system boundaries, contracts, data/workflow design, and major technical decisions is evidenced.
- Use **built** or **implemented** for personally delivered functionality supported by code or project evidence.
- Use **led** for documented technical or cross-functional delivery leadership.
- Use **co-developed** when architecture or implementation was materially shared.
- Use **contributed to** when the precise scope was partial or cannot be established safely.

P02 must record the approved verb for each published project.

## Evidence and claim rules

### Permitted when evidence supports them

- Technologies demonstrably present in source or configuration.
- Implemented workflow, security, integration, testing, data, document, offline, and AI patterns.
- Explicitly recorded project status.
- Architectural responsibilities that can be explained and defended in an interview.

### Requires additional evidence

- Numerical outcomes and years-of-experience totals.
- Certification status, issuer, year, and credential identifiers.
- “Production,” “nationwide,” “real-time,” “enterprise-grade,” or formal compliance claims.
- Sole-authorship claims where team contribution cannot be ruled out.
- Technologies present only in plans, unused dependencies, or incomplete prototypes.

### Prohibited

- Presenting planned or production-gated work as complete.
- Claiming AI independently designed or built the systems.
- Wording that implies unreviewed generated code.
- Keyword stuffing without evidence.
- Publishing secrets, private source, internal hostnames, credentials, personal records, or exploitable security details.

## Project-status language

- **Deployed:** live, with deployment independently confirmed.
- **Pilot:** used in a controlled pilot or acceptance exercise.
- **Staging:** integrated in a non-production environment.
- **Active development:** implementation continues and incomplete boundaries are disclosed.
- **Prototype:** demonstrates an approach but is not represented as operational production software.

Do not infer status from a URL or repository alone.

## Confidentiality boundary

Public content may describe sanitized business problems, high-level architecture, technologies, patterns, role boundaries, and non-sensitive outcomes.

Public content must exclude credentials, secrets, internal domains, network topology, exploitable configuration, personal or operational records, private source excerpts, unresolved organizational policy, and unapproved endorsement implications.

Enterprise screenshots remain gated until P03/P34 review. When safe imagery is unavailable, use an intentional confidential-project state rather than a fabricated screenshot.

## Practical use case

This contract gives later content, UI, case-study, security, and metadata slices one consistent and defensible narrative.

## Visible UI change

None. This is a content-governance slice.

## Verification

- Reconciled with the portfolio-wide resume recommendations.
- Checked against the previously reviewed ITF and AI portfolio evidence.
- Contains no secrets or runtime environment values.
- Introduces no runtime source-code changes.

## Rollback

Revert the focused P01 commit. Dependent content slices would then require reassessment.

## Next best implementable slice

P02 — Project inventory and publication classification.

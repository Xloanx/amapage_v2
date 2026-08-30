# P02 — Project Inventory and Publication Classification

## Status

Implemented

## Objective

Create a conservative publication inventory that later content and UI slices can use without guessing project status, contribution, evidence, confidentiality, or display priority.

## Classification vocabulary

### Publication state

- **Publish:** evidence is sufficient for a sanitized public entry.
- **Conditional:** publish only after the named evidence, status, permission, or confidentiality check is complete.
- **Hold:** do not include in the public portfolio until evidence materially improves.
- **Group:** use as an umbrella case study rather than implying it is a single application.

### Display priority

- **Featured:** one of the four default project cards.
- **Secondary:** available in the broader project catalogue or a related case study.
- **Supporting:** referenced within experience/capability evidence rather than shown as a standalone card.
- **Excluded:** omitted from public presentation for now.

### Evidence level

- **Strong:** implementation was inspected in the current codebase and supported by source, schema, tests, or maintained technical documentation.
- **Moderate:** public repository/demo or detailed portfolio/resume evidence exists, but current operational status is not independently established.
- **Limited:** only a broad description or claim is available.

## Approved default featured set

1. **ITF Enterprise Digital Workflow Ecosystem** — demonstrates enterprise architecture, security, systems integration, and technical leadership.
2. **ITF SIWES Automation** — demonstrates complex workflow automation, offline capability, notifications, data exchange, and human-reviewed AI support.
3. **Gamma Stock Advisor** — demonstrates RAG, vector retrieval, scraping/data ingestion, LLM integration, and full-stack AI delivery.
4. **AI-Driven Outreach Platform** — demonstrates LLM workflow chaining, campaign automation, communication integration, and full-stack delivery.

This set balances enterprise, AI, architecture, security, and automation. P14 may change the order for a job-specific portfolio variant, but must not select a lower-evidence project without recording why.

## Project inventory

| Project | Category | Public status | Contribution wording | Evidence | Publication | Priority | Confidentiality / follow-up |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ITF Enterprise Digital Workflow Ecosystem | Enterprise, architecture, security, integration | Active development; components have different staging/readiness states | Architected or co-developed | Strong | Group | Featured | Use sanitized architecture only; do not imply all applications are one deployed production system. |
| ITF SIWES Automation | Enterprise workflow, PWA, AI-enabled operations | Active development | Developed; use “led” only for independently supported leadership claims | Strong | Publish | Featured | No student, institution, employer, bank, verification, support-ticket, or internal configuration data in media. |
| Gamma Stock Advisor | AI engineering, RAG, full-stack | Prototype until current deployment is verified | Built | Moderate | Publish | Featured | Avoid financial-performance claims and “real-time” until freshness/availability is verified; label informational rather than investment advice. |
| AI-Driven Outreach Platform | AI engineering, automation, full-stack | Prototype until current deployment is verified | Built | Moderate | Publish | Featured | Do not publish prospect data, provider credentials, delivery metrics, phone numbers, or messaging content without consent. |
| ITF Workspace | IAM, security, enterprise integration | Active development / integrated-staging readiness; production gates remain | Architected or co-developed | Strong | Publish within ecosystem | Secondary | Do not disclose keys, secrets, internal endpoints, policy thresholds, or portray production KMS/OIDC work as complete. |
| ITF Flow | Correspondence workflow, secure documents, integration | Active development / staging readiness | Built or co-developed | Strong | Publish within ecosystem; standalone case study allowed | Secondary | Sanitize correspondence, signatures, routing identities, attachments, internal email and assurance configuration. |
| ITF Contribution and Reimbursement Platform | Multi-tenant compliance workflow | Active development toward controlled pilot | Designed or co-developed | Strong | Publish | Secondary | Clearly state claims/payment and production-readiness boundaries; exclude employer, payment, evidence, and staff data. |
| PromoIntel | Assessment workflow, data import, reporting | Active development; operational deployment not independently confirmed | Led development or co-developed, subject to ownership confirmation | Strong | Publish | Secondary | Exclude candidate scores, PMS/CBT data, assessor identities, assessment rules, and unapproved organizational outcomes. |
| ITF Public Website | Public digital service, CMS/API, full-stack | Deployment status requires verification | Contributed to | Strong code evidence; operational status unverified | Conditional | Supporting | Verify which frontend is canonical and whether public attribution/imagery is permitted. |
| SolarVantage | AI-assisted engineering tool, full-stack | Prototype until demo status is verified | Built | Moderate | Publish | Secondary | Verify current features and links; distinguish deterministic sizing calculations from LLM advice; avoid safety guarantees. |
| YouTube Summarization System | AI engineering, content processing | Prototype | Co-developed | Moderate | Publish | Secondary | Verify repository/demo; avoid implying ownership of video content or guaranteed summary accuracy. |
| TrackPro | Workflow automation, service management, AI concept | Active development | Developing | Moderate | Conditional | Secondary | Publish only implemented capabilities; remove predictive analytics, sentiment routing, Zapier/n8n, or real-time claims unless verified in code. |
| Multi-Tenant Social-Commerce SaaS | SaaS, commerce, full-stack | Status requires repository/deployment verification | Built, subject to evidence confirmation | Moderate resume evidence | Conditional | Secondary | Verify repository, checkout/payment scope, tenant isolation, deployment, and client/publication permission. |
| Testmate | Education, assessment, mobile/full-stack | Status requires repository/deployment verification | Built, subject to evidence confirmation | Moderate resume evidence | Conditional | Secondary | Verify repository and the claimed 40% adoption outcome before publication. |
| AI-Powered Training Analytics Platform | AI/ML, training analytics | Unverified | Do not assign yet | Limited | Hold | Excluded | Current portfolio claims TensorFlow, AWS deployment, CI/CD, and predictive outcomes without reviewed implementation evidence. |
| SUPA Workflow Application | Enterprise workflow | Status and publication permission require confirmation | Led or contributed to, subject to evidence | Limited in current review | Conditional | Supporting | Verify public naming permission, contribution boundary, status, and safe evidence. |

## Umbrella case-study boundary

The **ITF Enterprise Digital Workflow Ecosystem** is a portfolio narrative that connects related systems; it must not be represented as a single monolithic application or as uniformly deployed.

Its public summary may state that the work spans:

- centralized staff identity and application access;
- correspondence and decision workflow;
- SIWES lifecycle automation;
- employer compliance and reimbursement workflow;
- promotional assessment workflow;
- shared integration, audit, security, document, and notification patterns.

Each component must retain its own status and production boundary.

## Approved project-card content boundary

Every later project card should contain:

- title and concise problem statement;
- category and honest status;
- contribution statement using the approved project-specific verb;
- two to four implemented capabilities;
- evidence-backed technologies only;
- optional repository/demo links after link and availability verification;
- confidential/private state when public evidence is intentionally unavailable.

Cards must not contain multi-paragraph implementation essays. Detailed architecture belongs on case-study routes.

## Link and deployment rule

Repository and demo URLs currently present in `portfolio.json` are candidates, not verified availability evidence. P42/P44 must validate them before final publication. A URL alone does not justify a **Deployed** status.

## Claims removed or held from future public content

Until additional evidence exists, later slices must not carry forward:

- generic claims of AWS deployment, Kubernetes, GCP, MLOps, or CI/CD expertise from project text alone;
- unverified “real-time,” predictive-analytics, adoption, ROI, productivity, or performance claims;
- tools listed only as alternatives, plans, or examples;
- claims that every ITF platform is production complete;
- placeholder projects used only to populate the current carousel.

## Practical use case

P02 gives the typed content model, featured-project grid, case studies, metadata, and confidentiality review a single publication source of truth. It also prevents incomplete projects from being presented with the same certainty as inspected implementations.

## Visible UI change

None. `data/portfolio.json` remains unchanged until the typed and validated content foundation is introduced.

## Verification

- Reconciled current `portfolio.json` entries with the P01 evidence contract.
- Cross-checked classifications against the previously inspected enterprise repositories and portfolio-wide recommendations.
- Used conservative status where deployment or operational use was not independently verified.
- Included no environment values, private source excerpts, credentials, or operational records.
- Runtime verification remains unchanged because this slice modifies documentation only.

## Rollback

Revert the focused P02 commit. P03, P04, P11, P14, P16, P19, P20, and P34 must then be treated as lacking an approved project inventory.

## Next best implementable slice

P03 — Portfolio asset inventory.

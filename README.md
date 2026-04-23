# Support & Service Core

<p align="center">
  <img src="./docs/assets/gutu-mascot.png" alt="Gutu mascot" width="220" />
</p>

Tickets, service execution posture, SLA state, entitlement-friendly routing, and service billing requests for customer support operations.

![Maturity: Hardened](https://img.shields.io/badge/Maturity-Hardened-2563eb) ![Verification: Build+Typecheck+Lint+Test+Contracts+Migrations+Integration](https://img.shields.io/badge/Verification-Build%2BTypecheck%2BLint%2BTest%2BContracts%2BMigrations%2BIntegration-2563eb) ![DB: postgres+sqlite](https://img.shields.io/badge/DB-postgres%2Bsqlite-2563eb) ![Integration Model: Actions+Resources+Jobs+Workflows+UI](https://img.shields.io/badge/Integration%20Model-Actions%2BResources%2BJobs%2BWorkflows%2BUI-2563eb)

## Part Of The Gutu Stack

| Aspect | Value |
| --- | --- |
| Repo kind | First-party plugin |
| Domain group | Operational Data |
| Default category | Business / Support & Service |
| Primary focus | tickets, service orders, sla state |
| Best when | You need a governed domain boundary with explicit contracts and independent release cadence. |
| Composes through | Actions+Resources+Jobs+Workflows+UI |

- Gutu keeps plugins as independent repos with manifest-governed boundaries, compatibility channels, and verification lanes instead of hiding everything behind one giant mutable codebase.
- This plugin is meant to compose through explicit actions, resources, jobs, workflows, and runtime envelopes, not through undocumented hook chains.

## What It Does Now

Owns ticket, service-order, and SLA state so service operations remain explicit and auditable across intake, execution, and billing readiness.

- Exports 7 governed actions: `support.tickets.create`, `support.service-orders.dispatch`, `support.billing.request`, `support.tickets.hold`, `support.tickets.release`, `support.tickets.amend`, `support.tickets.reverse`.
- Owns 3 resource contracts: `support.tickets`, `support.service-orders`, `support.sla-state`.
- Publishes 2 job definitions with explicit queue and retry policy metadata.
- Publishes 1 workflow definition with state-machine descriptions and mandatory steps.
- Adds richer admin workspace contributions on top of the base UI surface.
- Ships explicit SQL migration or rollback helpers alongside the domain model.
- Documents 6 owned entity surface(s): `Ticket`, `Queue`, `SLA Clock`, `Service Order`, `Entitlement Check`, `Resolution Survey`.
- Carries 4 report surface(s) and 4 exception queue(s) for operator parity and reconciliation visibility.
- Tracks ERPNext reference parity against module(s): `Support`, `Maintenance`.
- Operational scenario matrix includes `ticket-intake`, `triage-to-service-order`, `warranty-validation`, `service-to-bill`.
- Governs 3 settings or policy surface(s) for operator control and rollout safety.

## Maturity

**Maturity Tier:** `Hardened`

This tier is justified because unit coverage exists, contract coverage exists, integration coverage exists, migration coverage exists, job definitions are exported, and workflow definitions are exported.

## Verified Capability Summary

- Domain group: **Operational Data**
- Default category: **Business / Support & Service**
- Verification surface: **Build+Typecheck+Lint+Test+Contracts+Migrations+Integration**
- Tests discovered: **5** total files across unit, contract, integration, migration lanes
- Integration model: **Actions+Resources+Jobs+Workflows+UI**
- Database support: **postgres + sqlite**

## Dependency And Compatibility Summary

| Field | Value |
| --- | --- |
| Package | `@plugins/support-service-core` |
| Manifest ID | `support-service-core` |
| Repo | [gutu-plugin-support-service-core](https://github.com/gutula/gutu-plugin-support-service-core) |
| Depends On | `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `workflow-core`, `party-relationships-core`, `traceability-core` |
| Recommended Plugins | `contracts-core`, `business-portals-core` |
| Capability Enhancing | `inventory-core`, `assets-core`, `field-service-core`, `ai-assist-core` |
| Integration Only | None |
| Suggested Packs | `sector-ecommerce`, `sector-education`, `sector-financial-services-compliance`, `sector-healthcare`, `sector-nonprofit`, `sector-professional-services` |
| Standalone Supported | Yes |
| Requested Capabilities | `ui.register.admin`, `api.rest.mount`, `data.write.support`, `events.publish.support` |
| Provided Capabilities | `support.tickets`, `support.service-orders`, `support.sla-state` |
| Runtime | bun>=1.3.12 |
| Database | postgres, sqlite |
| Integration Model | Actions+Resources+Jobs+Workflows+UI |

## Installation Guidance

- Required plugins: `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `workflow-core`, `party-relationships-core`, `traceability-core`
- Recommended plugins: `contracts-core`, `business-portals-core`
- Capability-enhancing plugins: `inventory-core`, `assets-core`, `field-service-core`, `ai-assist-core`
- Integration-only plugins: none
- Suggested packs: `sector-ecommerce`, `sector-education`, `sector-financial-services-compliance`, `sector-healthcare`, `sector-nonprofit`, `sector-professional-services`
- Standalone supported: yes
- Can serve as the ticketing truth alone, but entitlements, portals, and field execution become much smoother once the recommended plugins are present.

## Capability Matrix

| Surface | Count | Details |
| --- | --- | --- |
| Actions | 7 | `support.tickets.create`, `support.service-orders.dispatch`, `support.billing.request`, `support.tickets.hold`, `support.tickets.release`, `support.tickets.amend`, `support.tickets.reverse` |
| Resources | 3 | `support.tickets`, `support.service-orders`, `support.sla-state` |
| Jobs | 2 | `support.projections.refresh`, `support.reconciliation.run` |
| Workflows | 1 | `support-service-lifecycle` |
| UI | Present | base UI surface, admin contributions |
| Owned Entities | 6 | `Ticket`, `Queue`, `SLA Clock`, `Service Order`, `Entitlement Check`, `Resolution Survey` |
| Reports | 4 | `Issue Summary`, `SLA Breach Dashboard`, `Warranty Claim Status`, `Service Billing Backlog` |
| Exception Queues | 4 | `sla-breach-review`, `reopen-review`, `spare-parts-request-backlog`, `warranty-eligibility-review` |
| Operational Scenarios | 4 | `ticket-intake`, `triage-to-service-order`, `warranty-validation`, `service-to-bill` |
| Settings Surfaces | 3 | `Support Settings`, `Service Level Agreement`, `Issue Priority` |
| ERPNext Refs | 2 | `Support`, `Maintenance` |

## Quick Start For Integrators

Use this repo inside a **compatible Gutu workspace** or the **ecosystem certification workspace** so its `workspace:*` dependencies resolve honestly.

```bash
# from a compatible workspace that already includes this plugin's dependency graph
bun install
bun run build
bun run test
bun run docs:check
```

```ts
import { manifest, createSupportTicketAction, BusinessPrimaryResource, jobDefinitions, workflowDefinitions, adminContributions, uiSurface } from "@plugins/support-service-core";

console.log(manifest.id);
console.log(createSupportTicketAction.id);
console.log(BusinessPrimaryResource.id);
```

Use the root repo scripts for day-to-day work **after the workspace is bootstrapped**, or run the nested package directly from `framework/builtin-plugins/support-service-core` if you need lower-level control.

## Current Test Coverage

- Root verification scripts: `bun run build`, `bun run typecheck`, `bun run lint`, `bun run test`, `bun run test:contracts`, `bun run test:unit`, `bun run test:integration`, `bun run test:migrations`, `bun run docs:check`
- Unit files: 1
- Contracts files: 1
- Integration files: 1
- Migrations files: 2

## Known Boundaries And Non-Goals

- Not a full vertical application suite; this plugin only owns the domain slice exported in this repo.
- Not a replacement for explicit orchestration in jobs/workflows when multi-step automation is required.
- Cross-plugin composition should use Gutu command, event, job, and workflow primitives. This repo should not be documented as exposing a generic WordPress-style hook system unless one is explicitly exported.

## Recommended Next Milestones

- Deepen entitlement, escalation, and spare-consumption coverage before service operations depend on the boundary in production.
- Add stronger omnichannel intake and operator recovery paths where support becomes a primary customer workflow.
- Broaden lifecycle coverage with deeper orchestration, reconciliation, and operator tooling where the business flow requires it.
- Add more explicit domain events or follow-up job surfaces when downstream systems need tighter coupling.
- Convert more ERP parity references into first-class runtime handlers where needed, starting from `Issue`, `Issue Type`, `Issue Priority`.

## More Docs

See [DEVELOPER.md](./DEVELOPER.md), [TODO.md](./TODO.md), [SECURITY.md](./SECURITY.md), [CONTRIBUTING.md](./CONTRIBUTING.md). The internal domain sources used to build those docs live under:

- `plugins/gutu-plugin-support-service-core/framework/builtin-plugins/support-service-core/docs/AGENT_CONTEXT.md`
- `plugins/gutu-plugin-support-service-core/framework/builtin-plugins/support-service-core/docs/BUSINESS_RULES.md`
- `plugins/gutu-plugin-support-service-core/framework/builtin-plugins/support-service-core/docs/EDGE_CASES.md`
- `plugins/gutu-plugin-support-service-core/framework/builtin-plugins/support-service-core/docs/FLOWS.md`
- `plugins/gutu-plugin-support-service-core/framework/builtin-plugins/support-service-core/docs/GLOSSARY.md`
- `plugins/gutu-plugin-support-service-core/framework/builtin-plugins/support-service-core/docs/MANDATORY_STEPS.md`

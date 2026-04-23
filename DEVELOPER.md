# Support & Service Core Developer Guide

Tickets, service execution posture, SLA state, entitlement-friendly routing, and service billing requests for customer support operations.

**Maturity Tier:** `Hardened`

## Purpose And Architecture Role

Owns ticket, service-order, and SLA state so service operations remain explicit and auditable across intake, execution, and billing readiness.

### This plugin is the right fit when

- You need **tickets**, **service orders**, **sla state** as a governed domain boundary.
- You want to integrate through declared actions, resources, jobs, workflows, and UI surfaces instead of implicit side effects.
- You need the host application to keep plugin boundaries honest through manifest capabilities, permissions, and verification lanes.

### This plugin is intentionally not

- Not a full vertical application suite; this plugin only owns the domain slice exported in this repo.
- Not a replacement for explicit orchestration in jobs/workflows when multi-step automation is required.

## Repo Map

| Path | Purpose |
| --- | --- |
| `package.json` | Root extracted-repo manifest, workspace wiring, and repo-level script entrypoints. |
| `framework/builtin-plugins/support-service-core` | Nested publishable plugin package. |
| `framework/builtin-plugins/support-service-core/src` | Runtime source, actions, resources, services, and UI exports. |
| `framework/builtin-plugins/support-service-core/tests` | Unit, contract, integration, and migration coverage where present. |
| `framework/builtin-plugins/support-service-core/docs` | Internal domain-doc source set kept in sync with this guide. |
| `framework/builtin-plugins/support-service-core/db/schema.ts` | Database schema contract when durable state is owned. |
| `framework/builtin-plugins/support-service-core/src/postgres.ts` | SQL migration and rollback helpers when exported. |

## Manifest Contract

| Field | Value |
| --- | --- |
| Package Name | `@plugins/support-service-core` |
| Manifest ID | `support-service-core` |
| Display Name | Support & Service Core |
| Domain Group | Operational Data |
| Default Category | Business / Support & Service |
| Version | `0.1.0` |
| Kind | `plugin` |
| Trust Tier | `first-party` |
| Review Tier | `R1` |
| Isolation Profile | `same-process-trusted` |
| Framework Compatibility | ^0.1.0 |
| Runtime Compatibility | bun>=1.3.12 |
| Database Compatibility | postgres, sqlite |

## Dependency Graph And Capability Requests

| Field | Value |
| --- | --- |
| Depends On | `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `workflow-core`, `party-relationships-core`, `traceability-core` |
| Recommended Plugins | `contracts-core`, `business-portals-core` |
| Capability Enhancing | `inventory-core`, `assets-core`, `field-service-core`, `ai-assist-core` |
| Integration Only | None |
| Suggested Packs | `sector-ecommerce`, `sector-education`, `sector-financial-services-compliance`, `sector-healthcare`, `sector-nonprofit`, `sector-professional-services` |
| Standalone Supported | Yes |
| Requested Capabilities | `ui.register.admin`, `api.rest.mount`, `data.write.support`, `events.publish.support` |
| Provides Capabilities | `support.tickets`, `support.service-orders`, `support.sla-state` |
| Owns Data | `support.tickets`, `support.service-orders`, `support.sla-state`, `support.billing-requests` |

### Dependency interpretation

- Direct plugin dependencies describe package-level coupling that must already be present in the host graph.
- Requested capabilities tell the host what platform services or sibling plugins this package expects to find.
- Provided capabilities and owned data tell integrators what this package is authoritative for.

## Public Integration Surfaces

| Type | ID / Symbol | Access / Mode | Notes |
| --- | --- | --- | --- |
| Action | `support.tickets.create` | Permission: `support.tickets.write` | Create Support Ticket<br>Idempotent<br>Audited |
| Action | `support.service-orders.dispatch` | Permission: `support.service-orders.write` | Dispatch Service Order<br>Non-idempotent<br>Audited |
| Action | `support.billing.request` | Permission: `support.billing.request` | Request Service Billing<br>Non-idempotent<br>Audited |
| Action | `support.tickets.hold` | Permission: `support.tickets.write` | Place Record On Hold<br>Non-idempotent<br>Audited |
| Action | `support.tickets.release` | Permission: `support.tickets.write` | Release Record Hold<br>Non-idempotent<br>Audited |
| Action | `support.tickets.amend` | Permission: `support.tickets.write` | Amend Record<br>Non-idempotent<br>Audited |
| Action | `support.tickets.reverse` | Permission: `support.tickets.write` | Reverse Record<br>Non-idempotent<br>Audited |
| Resource | `support.tickets` | Portal disabled | Ticket intake, triage, and resolution records.<br>Purpose: Own customer issue truth without hiding execution state in email-only workflows.<br>Admin auto-CRUD enabled<br>Fields: `title`, `recordState`, `approvalState`, `postingState`, `fulfillmentState`, `updatedAt` |
| Resource | `support.service-orders` | Portal disabled | Dispatchable service tasks and field or back-office execution records.<br>Purpose: Track service execution separately from intake and billing boundaries.<br>Admin auto-CRUD enabled<br>Fields: `label`, `status`, `requestedAction`, `updatedAt` |
| Resource | `support.sla-state` | Portal disabled | SLA timers, breach posture, and escalation-friendly service state.<br>Purpose: Make service timing and breach management explicit and auditable.<br>Admin auto-CRUD enabled<br>Fields: `severity`, `status`, `reasonCode`, `updatedAt` |

### Job Catalog

| Job | Queue | Retry | Timeout |
| --- | --- | --- | --- |
| `support.projections.refresh` | `support-projections` | Retry policy not declared | No timeout declared |
| `support.reconciliation.run` | `support-reconciliation` | Retry policy not declared | No timeout declared |


### Workflow Catalog

| Workflow | Actors | States | Purpose |
| --- | --- | --- | --- |
| `support-service-lifecycle` | `agent`, `dispatcher`, `service-lead` | `draft`, `pending_approval`, `active`, `reconciled`, `closed`, `canceled` | Keep support intake, service execution, and SLA state coordinated without crossing ownership boundaries. |


### UI Surface Summary

| Surface | Present | Notes |
| --- | --- | --- |
| UI Surface | Yes | A bounded UI surface export is present. |
| Admin Contributions | Yes | Additional admin workspace contributions are exported. |
| Zone/Canvas Extension | No | No dedicated zone extension export. |

## Hooks, Events, And Orchestration

This plugin should be integrated through **explicit commands/actions, resources, jobs, workflows, and the surrounding Gutu event runtime**. It must **not** be documented as a generic WordPress-style hook system unless such a hook API is explicitly exported.

- No standalone plugin-owned lifecycle event feed is exported today.
- Job surface: `support.projections.refresh`, `support.reconciliation.run`.
- Workflow surface: `support-service-lifecycle`.
- Recommended composition pattern: invoke actions, read resources, then let the surrounding Gutu command/event/job runtime handle downstream automation.

## Storage, Schema, And Migration Notes

- Database compatibility: `postgres`, `sqlite`
- Schema file: `framework/builtin-plugins/support-service-core/db/schema.ts`
- SQL helper file: `framework/builtin-plugins/support-service-core/src/postgres.ts`
- Migration lane present: Yes

The plugin ships explicit SQL helper exports. Use those helpers as the truth source for database migration or rollback expectations.

## Failure Modes And Recovery

- Action inputs can fail schema validation or permission evaluation before any durable mutation happens.
- If downstream automation is needed, the host must add it explicitly instead of assuming this plugin emits jobs.
- There is no separate lifecycle-event feed to rely on today; do not build one implicitly from internal details.
- Schema regressions are expected to show up in the migration lane and should block shipment.

## Mermaid Flows

### Primary Lifecycle

```mermaid
flowchart LR
  caller["Host or operator"] --> action["support.tickets.create"]
  action --> validation["Schema + permission guard"]
  validation --> service["Support & Service Core service layer"]
  service --> state["support.tickets"]
  service --> jobs["Follow-up jobs / queue definitions"]
  service --> workflows["Workflow state transitions"]
  state --> ui["Admin contributions"]
```

### Workflow State Machine

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> pending_approval
  draft --> active
  draft --> reconciled
  draft --> closed
  draft --> canceled
```


## Integration Recipes

### 1. Host wiring

```ts
import { manifest, createSupportTicketAction, BusinessPrimaryResource, jobDefinitions, workflowDefinitions, adminContributions, uiSurface } from "@plugins/support-service-core";

export const pluginSurface = {
  manifest,
  createSupportTicketAction,
  BusinessPrimaryResource,
  jobDefinitions,
  workflowDefinitions,
  adminContributions,
  uiSurface
};
```

Use this pattern when your host needs to register the plugin’s declared exports without reaching into internal file paths.

### 2. Action-first orchestration

```ts
import { manifest, createSupportTicketAction } from "@plugins/support-service-core";

console.log("plugin", manifest.id);
console.log("action", createSupportTicketAction.id);
```

- Prefer action IDs as the stable integration boundary.
- Respect the declared permission, idempotency, and audit metadata instead of bypassing the service layer.
- Treat resource IDs as the read-model boundary for downstream consumers.

### 3. Cross-plugin composition

- Register the workflow definitions with the host runtime instead of re-encoding state transitions outside the plugin.
- Drive follow-up automation from explicit workflow transitions and resource reads.
- Pair workflow decisions with notifications or jobs in the outer orchestration layer when humans must be kept in the loop.

## Test Matrix

| Lane | Present | Evidence |
| --- | --- | --- |
| Build | Yes | `bun run build` |
| Typecheck | Yes | `bun run typecheck` |
| Lint | Yes | `bun run lint` |
| Test | Yes | `bun run test` |
| Unit | Yes | 1 file(s) |
| Contracts | Yes | 1 file(s) |
| Integration | Yes | 1 file(s) |
| Migrations | Yes | 2 file(s) |

### Verification commands

- `bun run build`
- `bun run typecheck`
- `bun run lint`
- `bun run test`
- `bun run test:contracts`
- `bun run test:unit`
- `bun run test:integration`
- `bun run test:migrations`
- `bun run docs:check`

## Current Truth And Recommended Next

### Current truth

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

### Current gaps

- No extra gaps were discovered beyond the plugin’s declared boundaries.

### Recommended next

- Deepen entitlement, escalation, and spare-consumption coverage before service operations depend on the boundary in production.
- Add stronger omnichannel intake and operator recovery paths where support becomes a primary customer workflow.
- Broaden lifecycle coverage with deeper orchestration, reconciliation, and operator tooling where the business flow requires it.
- Add more explicit domain events or follow-up job surfaces when downstream systems need tighter coupling.
- Convert more ERP parity references into first-class runtime handlers where needed, starting from `Issue`, `Issue Type`, `Issue Priority`.

### Later / optional

- Outbound connectors, richer analytics, or portal-facing experiences once the core domain contracts harden.

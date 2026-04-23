# Support & Service Core TODO

**Maturity Tier:** `Hardened`

## Shipped Now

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

## Current Gaps

- No additional gaps were identified beyond the plugin’s stated non-goals.

## Recommended Next

- Deepen entitlement, escalation, and spare-consumption coverage before service operations depend on the boundary in production.
- Add stronger omnichannel intake and operator recovery paths where support becomes a primary customer workflow.
- Broaden lifecycle coverage with deeper orchestration, reconciliation, and operator tooling where the business flow requires it.
- Add more explicit domain events or follow-up job surfaces when downstream systems need tighter coupling.
- Convert more ERP parity references into first-class runtime handlers where needed, starting from `Issue`, `Issue Type`, `Issue Priority`.

## Later / Optional

- Outbound connectors, richer analytics, or portal-facing experiences once the core domain contracts harden.

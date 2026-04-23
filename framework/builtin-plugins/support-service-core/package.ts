import { definePackage } from "@platform/kernel";

export default definePackage({
  "id": "support-service-core",
  "kind": "plugin",
  "version": "0.1.0",
  "contractVersion": "1.0.0",
  "sourceRepo": "gutu-plugin-support-service-core",
  "displayName": "Support & Service Core",
  "domainGroup": "Operational Data",
  "defaultCategory": {
    "id": "business",
    "label": "Business",
    "subcategoryId": "support_service",
    "subcategoryLabel": "Support & Service"
  },
  "description": "Tickets, service execution posture, SLA state, entitlement-friendly routing, and service billing requests for customer support operations.",
  "extends": [],
  "dependsOn": [
    "auth-core",
    "org-tenant-core",
    "role-policy-core",
    "audit-core",
    "workflow-core",
    "party-relationships-core",
    "traceability-core"
  ],
  "dependencyContracts": [
    {
      "packageId": "auth-core",
      "class": "required",
      "rationale": "Required for Support & Service Core to keep its boundary governed and explicit."
    },
    {
      "packageId": "org-tenant-core",
      "class": "required",
      "rationale": "Required for Support & Service Core to keep its boundary governed and explicit."
    },
    {
      "packageId": "role-policy-core",
      "class": "required",
      "rationale": "Required for Support & Service Core to keep its boundary governed and explicit."
    },
    {
      "packageId": "audit-core",
      "class": "required",
      "rationale": "Required for Support & Service Core to keep its boundary governed and explicit."
    },
    {
      "packageId": "workflow-core",
      "class": "required",
      "rationale": "Required for Support & Service Core to keep its boundary governed and explicit."
    },
    {
      "packageId": "party-relationships-core",
      "class": "required",
      "rationale": "Required for Support & Service Core to keep its boundary governed and explicit."
    },
    {
      "packageId": "traceability-core",
      "class": "required",
      "rationale": "Required for Support & Service Core to keep its boundary governed and explicit."
    },
    {
      "packageId": "contracts-core",
      "class": "optional",
      "rationale": "Recommended with Support & Service Core for smoother production adoption and operator experience."
    },
    {
      "packageId": "business-portals-core",
      "class": "optional",
      "rationale": "Recommended with Support & Service Core for smoother production adoption and operator experience."
    },
    {
      "packageId": "inventory-core",
      "class": "capability-enhancing",
      "rationale": "Improves Support & Service Core with deeper downstream automation, visibility, or workflow coverage."
    },
    {
      "packageId": "assets-core",
      "class": "capability-enhancing",
      "rationale": "Improves Support & Service Core with deeper downstream automation, visibility, or workflow coverage."
    },
    {
      "packageId": "field-service-core",
      "class": "capability-enhancing",
      "rationale": "Improves Support & Service Core with deeper downstream automation, visibility, or workflow coverage."
    },
    {
      "packageId": "ai-assist-core",
      "class": "capability-enhancing",
      "rationale": "Improves Support & Service Core with deeper downstream automation, visibility, or workflow coverage."
    }
  ],
  "recommendedPlugins": [
    "contracts-core",
    "business-portals-core"
  ],
  "capabilityEnhancingPlugins": [
    "inventory-core",
    "assets-core",
    "field-service-core",
    "ai-assist-core"
  ],
  "integrationOnlyPlugins": [],
  "suggestedPacks": [
    "sector-ecommerce",
    "sector-education",
    "sector-financial-services-compliance",
    "sector-healthcare",
    "sector-nonprofit",
    "sector-professional-services"
  ],
  "standaloneSupported": true,
  "installNotes": [
    "Can serve as the ticketing truth alone, but entitlements, portals, and field execution become much smoother once the recommended plugins are present."
  ],
  "optionalWith": [
    "contracts-core",
    "business-portals-core"
  ],
  "conflictsWith": [],
  "providesCapabilities": [
    "support.tickets",
    "support.service-orders",
    "support.sla-state"
  ],
  "requestedCapabilities": [
    "ui.register.admin",
    "api.rest.mount",
    "data.write.support",
    "events.publish.support"
  ],
  "ownsData": [
    "support.tickets",
    "support.service-orders",
    "support.sla-state",
    "support.billing-requests"
  ],
  "extendsData": [],
  "publicCommands": [
    "support.tickets.create",
    "support.service-orders.dispatch",
    "support.billing.request",
    "support.tickets.hold",
    "support.tickets.release",
    "support.tickets.amend",
    "support.tickets.reverse"
  ],
  "publicQueries": [
    "support.queue-summary",
    "support.sla-summary"
  ],
  "publicEvents": [
    "support.ticket-created.v1",
    "support.service-dispatched.v1",
    "support.billing-requested.v1"
  ],
  "domainCatalog": {
    "erpnextModules": [
      "Support",
      "Maintenance"
    ],
    "erpnextDoctypes": [
      "Issue",
      "Issue Type",
      "Issue Priority",
      "Service Level Agreement",
      "Warranty Claim",
      "Maintenance Visit"
    ],
    "ownedEntities": [
      "Ticket",
      "Queue",
      "SLA Clock",
      "Service Order",
      "Entitlement Check",
      "Resolution Survey"
    ],
    "reports": [
      "Issue Summary",
      "SLA Breach Dashboard",
      "Warranty Claim Status",
      "Service Billing Backlog"
    ],
    "exceptionQueues": [
      "sla-breach-review",
      "reopen-review",
      "spare-parts-request-backlog",
      "warranty-eligibility-review"
    ],
    "operationalScenarios": [
      "ticket-intake",
      "triage-to-service-order",
      "warranty-validation",
      "service-to-bill"
    ],
    "settingsSurfaces": [
      "Support Settings",
      "Service Level Agreement",
      "Issue Priority"
    ],
    "edgeCases": [
      "pause-resume SLA",
      "reopened tickets after closure",
      "customer-wait state",
      "ticket to spare issue without stock confirmation"
    ]
  },
  "slotClaims": [],
  "trustTier": "first-party",
  "reviewTier": "R1",
  "isolationProfile": "same-process-trusted",
  "compatibility": {
    "framework": "^0.1.0",
    "runtime": "bun>=1.3.12",
    "db": [
      "postgres",
      "sqlite"
    ]
  }
});

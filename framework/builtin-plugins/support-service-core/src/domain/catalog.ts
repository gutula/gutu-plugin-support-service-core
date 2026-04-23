export const domainCatalog = {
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
} as const;

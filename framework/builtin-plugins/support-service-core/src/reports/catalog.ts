export const reportDefinitions = [
  {
    "id": "support-service-core.report.01",
    "label": "Issue Summary",
    "owningPlugin": "support-service-core",
    "source": "erpnext-parity",
    "exceptionQueues": [
      "sla-breach-review",
      "reopen-review",
      "spare-parts-request-backlog",
      "warranty-eligibility-review"
    ]
  },
  {
    "id": "support-service-core.report.02",
    "label": "SLA Breach Dashboard",
    "owningPlugin": "support-service-core",
    "source": "erpnext-parity",
    "exceptionQueues": [
      "sla-breach-review",
      "reopen-review",
      "spare-parts-request-backlog",
      "warranty-eligibility-review"
    ]
  },
  {
    "id": "support-service-core.report.03",
    "label": "Warranty Claim Status",
    "owningPlugin": "support-service-core",
    "source": "erpnext-parity",
    "exceptionQueues": [
      "sla-breach-review",
      "reopen-review",
      "spare-parts-request-backlog",
      "warranty-eligibility-review"
    ]
  },
  {
    "id": "support-service-core.report.04",
    "label": "Service Billing Backlog",
    "owningPlugin": "support-service-core",
    "source": "erpnext-parity",
    "exceptionQueues": [
      "sla-breach-review",
      "reopen-review",
      "spare-parts-request-backlog",
      "warranty-eligibility-review"
    ]
  }
] as const;

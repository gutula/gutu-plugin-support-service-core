export const exceptionQueueDefinitions = [
  {
    "id": "sla-breach-review",
    "label": "Sla Breach Review",
    "severity": "medium",
    "owner": "agent",
    "reconciliationJobId": "support.reconciliation.run"
  },
  {
    "id": "reopen-review",
    "label": "Reopen Review",
    "severity": "medium",
    "owner": "agent",
    "reconciliationJobId": "support.reconciliation.run"
  },
  {
    "id": "spare-parts-request-backlog",
    "label": "Spare Parts Request Backlog",
    "severity": "medium",
    "owner": "agent",
    "reconciliationJobId": "support.reconciliation.run"
  },
  {
    "id": "warranty-eligibility-review",
    "label": "Warranty Eligibility Review",
    "severity": "medium",
    "owner": "agent",
    "reconciliationJobId": "support.reconciliation.run"
  }
] as const;

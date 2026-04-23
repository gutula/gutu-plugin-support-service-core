export const scenarioDefinitions = [
  {
    "id": "ticket-intake",
    "owningPlugin": "support-service-core",
    "workflowId": "support-service-lifecycle",
    "actionIds": [
      "support.tickets.create",
      "support.service-orders.dispatch",
      "support.billing.request"
    ],
    "downstreamTargets": {
      "create": [],
      "advance": [
        "traceability.links.record"
      ],
      "reconcile": [
        "inventory.transfers.request",
        "traceability.reconciliation.queue"
      ]
    }
  },
  {
    "id": "triage-to-service-order",
    "owningPlugin": "support-service-core",
    "workflowId": "support-service-lifecycle",
    "actionIds": [
      "support.tickets.create",
      "support.service-orders.dispatch",
      "support.billing.request"
    ],
    "downstreamTargets": {
      "create": [],
      "advance": [
        "traceability.links.record"
      ],
      "reconcile": [
        "inventory.transfers.request",
        "traceability.reconciliation.queue"
      ]
    }
  },
  {
    "id": "warranty-validation",
    "owningPlugin": "support-service-core",
    "workflowId": "support-service-lifecycle",
    "actionIds": [
      "support.tickets.create",
      "support.service-orders.dispatch",
      "support.billing.request"
    ],
    "downstreamTargets": {
      "create": [],
      "advance": [
        "traceability.links.record"
      ],
      "reconcile": [
        "inventory.transfers.request",
        "traceability.reconciliation.queue"
      ]
    }
  },
  {
    "id": "service-to-bill",
    "owningPlugin": "support-service-core",
    "workflowId": "support-service-lifecycle",
    "actionIds": [
      "support.tickets.create",
      "support.service-orders.dispatch",
      "support.billing.request"
    ],
    "downstreamTargets": {
      "create": [],
      "advance": [
        "traceability.links.record"
      ],
      "reconcile": [
        "inventory.transfers.request",
        "traceability.reconciliation.queue"
      ]
    }
  }
] as const;

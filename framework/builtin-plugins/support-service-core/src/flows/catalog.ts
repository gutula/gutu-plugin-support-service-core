import {
  advancePrimaryRecord,
  createPrimaryRecord,
  reconcilePrimaryRecord,
  type AdvancePrimaryRecordInput,
  type CreatePrimaryRecordInput,
  type ReconcilePrimaryRecordInput
} from "../services/main.service";

export const businessFlowDefinitions = [
  {
    "id": "support.tickets.create",
    "label": "Create Support Ticket",
    "phase": "create",
    "methodName": "createSupportTicket"
  },
  {
    "id": "support.service-orders.dispatch",
    "label": "Dispatch Service Order",
    "phase": "advance",
    "methodName": "dispatchServiceOrder"
  },
  {
    "id": "support.billing.request",
    "label": "Request Service Billing",
    "phase": "reconcile",
    "methodName": "requestServiceBilling"
  }
] as const;

export async function createSupportTicket(input: CreatePrimaryRecordInput) {
  return createPrimaryRecord(input);
}

export async function dispatchServiceOrder(input: AdvancePrimaryRecordInput) {
  return advancePrimaryRecord(input);
}

export async function requestServiceBilling(input: ReconcilePrimaryRecordInput) {
  return reconcilePrimaryRecord(input);
}

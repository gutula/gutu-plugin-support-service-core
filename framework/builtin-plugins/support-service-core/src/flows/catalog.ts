import {
  advancePrimaryRecord,
  amendPrimaryRecord,
  createPrimaryRecord,
  placePrimaryRecordOnHold,
  reconcilePrimaryRecord,
  releasePrimaryRecordHold,
  reversePrimaryRecord,
  type AdvancePrimaryRecordInput,
  type AmendPrimaryRecordInput,
  type CreatePrimaryRecordInput,
  type PlacePrimaryRecordOnHoldInput,
  type ReconcilePrimaryRecordInput,
  type ReleasePrimaryRecordHoldInput,
  type ReversePrimaryRecordInput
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
  },
  {
    "id": "support.tickets.hold",
    "label": "Place Record On Hold",
    "phase": "hold",
    "methodName": "placeRecordOnHold"
  },
  {
    "id": "support.tickets.release",
    "label": "Release Record Hold",
    "phase": "release",
    "methodName": "releaseRecordHold"
  },
  {
    "id": "support.tickets.amend",
    "label": "Amend Record",
    "phase": "amend",
    "methodName": "amendRecord"
  },
  {
    "id": "support.tickets.reverse",
    "label": "Reverse Record",
    "phase": "reverse",
    "methodName": "reverseRecord"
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

export async function placeRecordOnHold(input: PlacePrimaryRecordOnHoldInput) {
  return placePrimaryRecordOnHold(input);
}

export async function releaseRecordHold(input: ReleasePrimaryRecordHoldInput) {
  return releasePrimaryRecordHold(input);
}

export async function amendRecord(input: AmendPrimaryRecordInput) {
  return amendPrimaryRecord(input);
}

export async function reverseRecord(input: ReversePrimaryRecordInput) {
  return reversePrimaryRecord(input);
}

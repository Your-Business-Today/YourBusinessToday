import type { BadgeTone } from "$lib/components/site/badgeTones";
import type {
  WorkOrderInvoicing,
  WorkOrderPayment,
  WorkOrderStage,
} from "$lib/legacyArchives/jbb/workOrders/workOrderStatus";

/** The colour of each purchasing stage, as the portal's pills read it. */
export const stageTones: Record<WorkOrderStage, BadgeTone> = {
  "Awaiting approval": "warning",
  Approved: "progress",
  "With Accounts": "progress",
  Invoiced: "positive",
  Paid: "positive",
  Rejected: "negative",
  Cancelled: "negative",
};

/** The colour of each invoicing standing. */
export const invoicingTones: Record<WorkOrderInvoicing, BadgeTone> = {
  "Not invoiced": "neutral",
  "Part invoiced": "progress",
  "Fully invoiced": "positive",
  "Over-invoiced": "negative",
};

/** The colour of each payment standing. */
export const paymentTones: Record<WorkOrderPayment, BadgeTone> = {
  "Not linked": "neutral",
  Unpaid: "neutral",
  "Part paid": "progress",
  Paid: "positive",
  "No bill due": "neutral",
  "Opening balance": "neutral",
};

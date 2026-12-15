/** One kept row of the export, its columns as the portal's export wrote them. */
export type KeptRow = Record<string, string>;

/** The kept rows a project's financials are worked out from. */
export interface FinancialsExport {
	projectId: string;
	valuationLines: KeptRow[];
	claims: KeptRow[];
	claimLines: KeptRow[];
	ledgerLines: KeptRow[];
	costSplits: KeptRow[];
	timesheetCovers: KeptRow[];
	workOrderLinks: KeptRow[];
	workOrders: KeptRow[];
	workOrderLines: KeptRow[];
	costProgress: KeptRow[];
	timesheets: KeptRow[];
	settlementVariances: KeptRow[];
	workers: KeptRow[];
	costCentres: KeptRow[];
	costCentreGroups: KeptRow[];
	costCentreGroupMembers: KeptRow[];
	packages: KeptRow[];
	packageOrders: KeptRow[];
	packageSalesLines: KeptRow[];
	packageCostLines: KeptRow[];
	subcontractors: KeptRow[];
}

/** The numbers the portal stored its statuses and line types as. */
export const KeptCodes = {
	declinedLine: '3',
	tbcLine: '4',
	allocated: '1',
	approvedTimesheet: '1',
	submittedTimesheet: '0',
	draftOrder: '0',
	cancelledOrder: '3',
	rejectedOrder: '4',
	supplierCredit: 'ACCPAYCREDIT'
} as const;

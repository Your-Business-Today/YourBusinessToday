/** The export's tables the Financials page reads, by the names the portal's export gave them. */
export const FinancialsTables = {
	projects: 'Projects',
	valuationLines: 'ValuationLineItems',
	claims: 'ValuationClaims',
	claimLines: 'ClaimLines',
	ledgerLines: 'XeroLedgerLines',
	costSplits: 'XeroCostSplits',
	timesheetCovers: 'XeroLineTimesheetCovers',
	workOrderLinks: 'XeroLineWorkOrderLinks',
	workOrders: 'WorkOrders',
	workOrderLines: 'WorkOrderLines',
	costProgress: 'CostCentreCostProgress',
	timesheets: 'Timesheets',
	settlementVariances: 'LabourSettlementVariances',
	workers: 'Workers',
	costCentres: 'CostCenters',
	costCentreGroups: 'CostCentreGroups',
	costCentreGroupMembers: 'CostCentreGroupMembers',
	packages: 'ReconciliationPackages',
	packageOrders: 'ReconciliationPackageOrders',
	packageSalesLines: 'ReconciliationPackageSalesLines',
	packageCostLines: 'ReconciliationPackageCostLines',
	subcontractors: 'Subcontractors'
} as const;

/** The tables whose rows each name their project, read for the one project alone. */
export const ProjectScopedTables: ReadonlySet<string> = new Set([
	FinancialsTables.projects,
	FinancialsTables.valuationLines,
	FinancialsTables.claims,
	FinancialsTables.workOrders,
	FinancialsTables.costProgress,
	FinancialsTables.timesheets,
	FinancialsTables.settlementVariances,
	FinancialsTables.packages,
	FinancialsTables.packageOrders,
	FinancialsTables.packageSalesLines,
	FinancialsTables.packageCostLines
]);

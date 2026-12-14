/** The export's tables the compliance pages read, by the names the portal's export gave them. */
export const ComplianceTables = {
	companies: 'Subcontractors',
	documents: 'ComplianceDocuments',
	trades: 'Trades',
	companyTrades: 'SubcontractorTrades',
	workOrders: 'WorkOrders',
	projects: 'Projects',
	formSubmissions: 'FormSubmissions'
} as const;

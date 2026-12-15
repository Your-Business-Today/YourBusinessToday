/** The export's tables the valuation pages read, by the names the portal's export gave them. */
export const ValuationTables = {
	claims: 'ValuationClaims',
	claimLines: 'ClaimLines',
	lineItems: 'ValuationLineItems',
	invoices: 'ValuationInvoices',
	certificates: 'PaymentCertificates',
	projects: 'Projects'
} as const;

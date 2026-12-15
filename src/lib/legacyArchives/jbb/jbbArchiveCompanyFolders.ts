import { row, type ArchiveFolder } from './jbbArchiveRows';

/** The old portal's company-wide folders, in its own order and under its own labels. */
export const jbbArchiveCompanyFolders: ArchiveFolder[] = [
	{
		label: 'Internal',
		rows: [
			row('Todo', '/todos'),
			row('Messages', '/messages'),
			row('Calendar', '/calendar'),
			row('Directory', '/directory'),
			row('Communications', '/internal/communications'),
			row('Registers', '/registers'),
			row('Policies', '/policies'),
			row('Site manual', '/manual'),
			row('Forms', '/forms'),
			row('Right to work', '/forms/right-to-work'),
			row('Training', '/forms/training'),
			row('Workstations', '/forms/workstations'),
			row('Emergency contacts', '/emergency-contacts')
		]
	},
	{
		label: 'Time',
		rows: [
			row('Labour overview', '/labour/overview'),
			row('Week planner', '/labour/planner'),
			row('Labour', '/projects/{project}/labour'),
			row('Workers', '/labour/workers')
		]
	},
	{
		label: 'Finance',
		rows: [
			row('Valuation Reports', '/projects/{project}/valuation'),
			row('Financials', '/projects/{project}/financials'),
			row('Payment Certificates', '/finance/payment-certificates'),
			row('Cost Codes', '/cost-codes'),
			row('Rates', '/rate-library')
		]
	},
	{
		label: 'Financial Reports',
		rows: [
			row('Project Cashflow', '/projects/{project}/cashflow'),
			row('Weekly Cashflow', '/finance/weekly-cashflow/as-at'),
			row('Profit Summary', '/finance/profit-summary')
		]
	},
	{
		label: 'Audit',
		rows: [
			row('Project Activity', '/projects/{project}/activity'),
			row('Reconciliation Audit', '/projects/{project}/reconciliation-audit'),
			row('System Audit Trail', '/audit')
		]
	},
	{
		label: 'Sales',
		rows: [
			row('Leads', '/sales/leads'),
			row('Pipeline', '/sales/pipeline'),
			row('Strategies', '/sales/strategies'),
			row('Marketing', '/sales/marketing')
		]
	}
];

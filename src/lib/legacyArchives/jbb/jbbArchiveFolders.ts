/** One row of the old portal's side bar: its label and its path, `{project}` standing for the project picked. */
export type ArchiveRow = { label: string; portalPath: string };

/** One folder of the old portal's side bar, as the archive draws it. */
export type ArchiveFolder = { label: string; rows: ArchiveRow[] };

export const projectPlaceholder = '{project}';

const row = (label: string, portalPath: string): ArchiveRow => ({ label, portalPath });

/**
 * The old portal's side bar (jewel-portal `jpms/Services/Navigation/SidebarFolders.cs`) with every screen that only ran
 * the site taken out, in its own order and under its own labels. `docs/legacy-archive/jbb-views.md` says why each
 * screen is kept or left out. A coherent list of the portal's own labels, kept whole rather than split.
 */
export const jbbArchiveFolders: ArchiveFolder[] = [
	{
		label: 'Project',
		rows: [
			row('RFIs', '/projects/{project}/requests'),
			row('Variation Orders', '/projects/{project}/variations'),
			row("Architect's Instructions", '/projects/{project}/architect-instructions'),
			row('Documents', '/projects/{project}/documents'),
			row('Programme', '/projects/{project}/programme'),
			row('Calendar', '/projects/{project}/calendar'),
			row('To-do', '/projects/{project}/todos'),
			row('Progress', '/projects/{project}/progress'),
			row('Site Photos', '/site-photos'),
			row('Defects', '/projects/{project}/defects'),
			row('Inventory', '/projects/{project}/inventory'),
			row('Bill of Quantities', '/projects/{project}/boq'),
			row('Site Instructions', '/projects/{project}/site-instructions'),
			row('Building Control', '/projects/{project}/building-control'),
			row('H&S', '/projects/{project}/hs'),
			row('Communications', '/projects/{project}/communications'),
			row('Useful Information', '/projects/{project}/useful-information'),
			row('Project Settings', '/projects/{project}/settings')
		]
	},
	{
		label: 'Subcontractor',
		rows: [
			row('Bid Package Invites', '/projects/{project}/bid-package-invites'),
			row('Work Orders', '/projects/{project}/work-orders'),
			row('Communications', '/subcontractors/communications'),
			row('Chasers', '/subcontractors/communications/chaser'),
			row('Info Requests', '/subcontractors/communications/info-request'),
			row('H&S', '/subcontractors/communications/h-s')
		]
	},
	{
		label: 'Supplier',
		rows: [
			row('Communications', '/suppliers/communications'),
			row('Materials', '/suppliers/communications/materials'),
			row('Finishes', '/suppliers/communications/finishes')
		]
	},
	{
		label: 'Internal',
		rows: [
			row('Todo', '/todos'),
			row('Calendar', '/calendar'),
			row('Directory', '/directory'),
			row('Communications', '/internal/communications'),
			row('Registers', '/registers'),
			row('Policies', '/policies'),
			row('Site manual', '/manual'),
			row('Forms', '/forms'),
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
		rows: [row('Leads', '/sales/leads'), row('Pipeline', '/sales/pipeline'), row('Strategies', '/sales/strategies'), row('Marketing', '/sales/marketing')]
	}
];

import { row, type ArchiveFolder } from './jbbArchiveRows';

/** The old portal's folders for one job and the firms working on it, in its own order and under its own labels. */
export const jbbArchiveJobFolders: ArchiveFolder[] = ([] = [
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
			row('Site notes', '/site-notes'),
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
	}
]);

import type { LegalSection } from '$lib/data/legalDocument';
import { openFact } from './openFact';

export const trustRecordsAndIntegrationsSections: LegalSection[] = [
	{
		heading: 'Sensitive staff records',
		paragraphs: [
			'Some portals keep records about your own staff: incidents, absence, right to work checks and driving licence checks.'
		],
		listItems: [
			'Who sees them: only the roles your business gives them to.',
			`How long they are kept: ${openFact('the keeping period for each kind of record')}`
		]
	},
	{
		heading: 'Connections to other systems',
		paragraphs: [
			'Where your portal connects to another system, it does so with access your business grants, and your business can take it away.'
		],
		listItems: [
			'Xero: a custom connection to your own Xero, which one of your people authorises. The portal reads invoices and bills, and raises quotes and draft invoices. You end it in Xero, under Settings, then Connected apps.',
			'Microsoft 365: an app your own administrator registers in your Microsoft 365. The portal reads, files and sends email in the mailboxes you name, reads the SharePoint sites you name, opens a file when your people give it a sharing link, and adds bookings to calendars where you switch that on. You end it by deleting the app in Microsoft Entra.',
			'Dwellant: no portal holds a Dwellant login today. Work orders are read in a browser on a computer in your office, under your own Dwellant login. You end it by changing that login’s password.',
			'OneTrace: a key from your own OneTrace account. The portal reads job sheets, and creates and updates clients, projects, jobs and materials. You end it by cancelling the key in OneTrace.'
		]
	}
];

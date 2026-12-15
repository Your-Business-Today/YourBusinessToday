import type { MadeUpRow } from '../standIn/madeUpData';

const stationsPassed = ['take-enquiry', 'write-quote', 'accept-quote', 'raise-invoice'];

/** The one workflow the made-up maps name, as a version's row of it reads: from the enquiry to the invoice. */
export function enquiryToInvoiceRow(versionId: string): MadeUpRow {
	return {
		version_id: versionId,
		workflow_key: 'enquiry-to-invoice',
		name: 'Enquiry to invoice',
		started_by: 'A customer sends an enquiry.',
		outcome: 'The invoice is raised.',
		station_keys: stationsPassed,
		position: 0
	};
}

import { madeUpOrganisationId } from './madeUpStaffMember';
import { madeUpCustomerIds } from './madeUpBooksMoneyIn';
import { madeUpSubcontractorId } from './madeUpBooksCis';
import { booksInUse } from './madeUpBooksWorld';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

export const madeUpOfficeMailbox = 'office@harbourlane.example';

/** The one mailbox the made-up organisation has named for triage. */
export const madeUpMailboxes: MadeUpData['tables'] = {
	organisation_mailboxes: [
		{ id: '49494949-4949-4949-8949-000000000001', organisation_id: madeUpOrganisationId, mailbox: madeUpOfficeMailbox, named_at: '2026-12-01T09:00:00Z' }
	]
};

const filedEmail = (number: number, column: string, recordId: string, from: string, subject: string, summary: string): MadeUpRow => ({
	id: `50505050-5050-4050-8050-${String(number).padStart(12, '0')}`,
	[column]: recordId,
	organisation_id: madeUpOrganisationId,
	person_id: null,
	people: null,
	mailbox: madeUpOfficeMailbox,
	gmail_message_id: `18c2f0a9b1d3e4f${number}`,
	gmail_thread_id: `18c2f0a9b1d3e4e${number}`,
	direction: 'received',
	from_address: from,
	to_addresses: [madeUpOfficeMailbox],
	subject,
	sent_at: '2026-12-10T09:30:00Z',
	summary,
	filed_at: '2026-12-10T10:00:00Z'
});

/** An email triaged from the office mailbox onto a customer, and one onto a subcontractor. */
export const madeUpTriagedEmails: MadeUpData['tables'] = {
	filed_emails: [
		filedEmail(1, 'books_customer_id', madeUpCustomerIds.elmRow, 'hannah@example.test', 'Remittance for invoice 2', 'Says invoice 2 is paid by bank transfer on Friday.'),
		filedEmail(2, 'books_supplier_id', madeUpSubcontractorId, 'hb@example.test', 'Brickwork valuation', 'Sends the December valuation for the garden wall.')
	]
};

/** Books in use, with the office mailbox's emails triaged onto a customer and a subcontractor. */
export function booksInUseWithTriagedEmails(): MadeUpData {
	return madeUpTogether(booksInUse(), { tables: madeUpTriagedEmails });
}

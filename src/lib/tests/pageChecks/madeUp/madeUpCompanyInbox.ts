import { madeUpOrganisationId } from './madeUpStaffMember';
import { deadlinesHolding } from './madeUpDeadlines';
import { madeUpCompanyAddress, madeUpHandle, madeUpHeldSender, madeUpMailHandle } from './madeUpCompanyMail';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

export const madeUpInboxEmailId = '65656565-6565-4565-8565-000000000001';
export const madeUpInboxSubject = 'Invoice 12 for the garden wall';
export const madeUpInboxWords = 'Hello Harbour Lane, invoice 12 for the garden wall is attached. Payment is due in 30 days.';
export const madeUpAttachmentName = 'invoice-12.pdf';

const invoice: MadeUpRow = {
	id: '66666666-6666-4666-8666-000000000001',
	position: 1,
	filename: madeUpAttachmentName,
	content_type: 'application/pdf',
	byte_count: 48213,
	storage_path: `${madeUpOrganisationId}/${madeUpInboxEmailId}/1-${madeUpAttachmentName}`
};

const madeUpInbox: MadeUpRow[] = [
	{
		id: madeUpInboxEmailId,
		handle: madeUpHandle,
		organisation_id: madeUpOrganisationId,
		from_email: madeUpHeldSender,
		to_emails: [madeUpCompanyAddress],
		subject: madeUpInboxSubject,
		text_body: madeUpInboxWords,
		received_at: '2026-12-18T10:15:00Z',
		received_company_email_attachments: [invoice]
	}
];

/** The made-up company with its handle chosen and one email in its Inbox, carrying an invoice. */
export function companyInboxHolding(): MadeUpData {
	return deadlinesHolding({ ...madeUpMailHandle, received_company_emails: madeUpInbox });
}

/** The made-up company with its handle chosen and nothing arrived yet. */
export function emptyCompanyInboxHolding(): MadeUpData {
	return deadlinesHolding({ ...madeUpMailHandle });
}

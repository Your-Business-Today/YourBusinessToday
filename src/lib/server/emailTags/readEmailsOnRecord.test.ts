import { describe, expect, it } from 'vitest';
import { emailTagWorldOf } from './emailTagWorld.fixture';
import { readEmailsOnRecord } from './readEmailsOnRecord';
import { readEmailsOnPage } from './emailsOnPage';

function filedEmailRow(id: string, sentAt: string, supplierId: string | null) {
	return {
		id,
		organisation_id: 'acme',
		books_supplier_id: supplierId,
		person_id: null,
		mailbox: 'office@acme.example',
		gmail_message_id: `message-${id}`,
		gmail_thread_id: `thread-${id}`,
		direction: 'received',
		from_address: 'sales@pipes.example',
		to_addresses: [],
		subject: `Subject of ${id}`,
		sent_at: sentAt,
		summary: 'What it says.',
		filed_at: sentAt,
		people: null
	};
}

const filedOnSupplier = filedEmailRow('email-1', '2026-12-01T09:00:00Z', 'supplier-1');
const taggedToSupplier = filedEmailRow('email-2', '2026-12-05T09:00:00Z', null);
const elsewhere = filedEmailRow('email-3', '2026-12-09T09:00:00Z', null);

function madeUpWorld() {
	return {
		filed_emails: [filedOnSupplier, taggedToSupplier, elsewhere],
		filed_email_tags: [
			{ id: 'tag-1', books_supplier_id: 'supplier-1', is_attachment: false, filed_emails: taggedToSupplier },
			{ id: 'tag-2', document_id: 'document-1', is_attachment: true, filed_emails: filedOnSupplier }
		]
	};
}

describe('the emails on a record', () => {
	it('lists those filed against it and those tagged to it as one list, the latest first', async () => {
		const emails = await readEmailsOnRecord(emailTagWorldOf(madeUpWorld()), { kind: 'supplier', id: 'supplier-1' });
		expect(emails.map((email) => [email.id, email.tagId])).toEqual([
			['email-2', 'tag-1'],
			['email-1', null]
		]);
	});

	it('lists only tagged emails on a document, marking the one it came attached to', async () => {
		const emails = await readEmailsOnRecord(emailTagWorldOf(madeUpWorld()), { kind: 'document', id: 'document-1' });
		expect(emails).toHaveLength(1);
		expect(emails[0]).toMatchObject({ id: 'email-1', tagId: 'tag-2', isAttachment: true });
	});
});

describe("a page's Emails section", () => {
	it("offers to tag only the organisation's filed emails that are not on the page already", async () => {
		const { tagging } = await readEmailsOnPage(emailTagWorldOf(madeUpWorld()), 'acme', { kind: 'supplier', id: 'supplier-1' });
		const [onlyTaggableEmail] = tagging.taggableEmails;
		expect(tagging.taggableEmails).toHaveLength(1);
		expect(onlyTaggableEmail.id).toBe('email-3');
		expect(onlyTaggableEmail.label).toBe('9 Dec 2026, sales@pipes.example: Subject of email-3');
	});
});

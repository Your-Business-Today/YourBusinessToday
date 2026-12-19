import { describe, expect, it } from 'vitest';
import { emailTagWorldOf, type EmailTagWorld } from './emailTagWorld.fixture';
import { tagEmail, type EmailTagGiven } from './tagEmail';
import { untagEmail } from './untagEmail';
import { emailTagRefusals } from '$lib/data/emailTags/emailTagRules';

const acmeId = 'acme';
const otherId = 'other';

function madeUpWorld(): EmailTagWorld {
	return {
		filed_emails: [
			{ id: 'email-1', organisation_id: acmeId, subject: 'Boiler quote' },
			{ id: 'email-2', organisation_id: otherId, subject: 'Not ours' }
		],
		project_documents: [
			{ id: 'document-1', organisation_id: acmeId, title: 'Boiler quote Q-104' },
			{ id: 'document-2', organisation_id: otherId, title: 'Their contract' }
		],
		business_brain_pages: [{ id: 'page-1', organisation_id: acmeId, title: 'How we quote boilers' }],
		books_suppliers: [{ id: 'supplier-1', organisation_id: acmeId, name: 'Pipe Supplies' }],
		filed_email_tags: []
	};
}

const toDocument: EmailTagGiven = { organisationId: acmeId, filedEmailId: 'email-1', target: { kind: 'document', id: 'document-1' }, isAttachment: true };

describe('tagging a filed email', () => {
	it('tags one email to a document, a Brain page and a supplier, each in its own column', async () => {
		const world = madeUpWorld();
		const supabase = emailTagWorldOf(world);
		const document = await tagEmail(supabase, toDocument, 'person-1');
		await tagEmail(supabase, { ...toDocument, target: { kind: 'brain_page', id: 'page-1' }, isAttachment: false }, 'person-1');
		await tagEmail(supabase, { ...toDocument, target: { kind: 'supplier', id: 'supplier-1' }, isAttachment: false }, 'person-1');
		expect(document).toEqual({ tagId: 'filed_email_tags-1', subject: 'Boiler quote', targetName: 'Boiler quote Q-104', isAlreadyTagged: false });
		expect(world.filed_email_tags).toHaveLength(3);
		expect(world.filed_email_tags[0]).toMatchObject({ organisation_id: acmeId, filed_email_id: 'email-1', document_id: 'document-1', is_attachment: true, tagged_by_account_id: 'person-1' });
		expect(world.filed_email_tags[1]).toMatchObject({ brain_page_id: 'page-1', is_attachment: false });
		expect(world.filed_email_tags[2]).toMatchObject({ books_supplier_id: 'supplier-1' });
	});

	it('keeps the tag already there when the same email is tagged to the same thing again', async () => {
		const world = madeUpWorld();
		const supabase = emailTagWorldOf(world);
		const first = await tagEmail(supabase, toDocument, 'person-1');
		const second = await tagEmail(supabase, toDocument, 'person-2');
		expect(second).toEqual({ ...first, isAlreadyTagged: true });
		expect(world.filed_email_tags).toHaveLength(1);
	});

	it("refuses another organisation's email, another organisation's document, and an attachment that is not a document", async () => {
		const world = madeUpWorld();
		const supabase = emailTagWorldOf(world);
		expect(await tagEmail(supabase, { ...toDocument, filedEmailId: 'email-2' }, 'person-1')).toEqual({ refusal: emailTagRefusals.noSuchEmail });
		expect(await tagEmail(supabase, { ...toDocument, target: { kind: 'document', id: 'document-2' } }, 'person-1')).toEqual({ refusal: emailTagRefusals.noSuchTarget });
		expect(await tagEmail(supabase, { ...toDocument, target: { kind: 'supplier', id: 'supplier-1' } }, 'person-1')).toEqual({ refusal: emailTagRefusals.attachmentIsADocument });
		expect(world.filed_email_tags).toHaveLength(0);
	});
});

describe('taking a tag off', () => {
	it('removes the tag and leaves the email filed, and says so when no such tag is kept', async () => {
		const world = madeUpWorld();
		const supabase = emailTagWorldOf(world);
		const tagging = await tagEmail(supabase, toDocument, 'person-1');
		const tagId = 'tagId' in tagging ? tagging.tagId : '';
		expect(await untagEmail(supabase, tagId)).toBe(true);
		expect(await untagEmail(supabase, tagId)).toBe(false);
		expect(world.filed_email_tags).toHaveLength(0);
		expect(world.filed_emails).toHaveLength(2);
	});
});

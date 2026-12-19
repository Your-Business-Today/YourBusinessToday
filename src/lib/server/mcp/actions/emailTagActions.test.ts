import { beforeEach, describe, expect, it, vi } from 'vitest';
import { emailTagActions } from './emailTagActions';
import { emailTagRefusals } from '$lib/data/emailTags/emailTagRules';
import { noSuchOrganisation } from '../organisationAccess';
import type { McpCaller } from '../resolveMcpCaller';

const caller = { accountId: 'person-1', supabase: {}, isStaff: false } as unknown as McpCaller;
const acme = { id: '11111111-1111-1111-1111-111111111111', name: 'Acme Plumbing' };
const filedEmailId = '22222222-2222-2222-2222-222222222222';
const documentId = '33333333-3333-3333-3333-333333333333';
const tagId = '44444444-4444-4444-4444-444444444444';
const tagInput = { organisationId: acme.id, filedEmailId, recordKind: 'document', recordId: documentId, isAttachment: true };

const { reaching, tagging, untagging, naming, reading } = vi.hoisted(() => ({ reaching: vi.fn(), tagging: vi.fn(), untagging: vi.fn(), naming: vi.fn(), reading: vi.fn() }));
vi.mock('../organisationAccess', async (original) => ({ ...(await original<typeof import('../organisationAccess')>()), reachableOrganisation: reaching }));
vi.mock('$lib/server/emailTags/tagEmail', () => ({ tagEmail: tagging }));
vi.mock('$lib/server/emailTags/untagEmail', () => ({ untagEmail: untagging }));
vi.mock('$lib/server/emailTags/emailTagHomes', () => ({ findTagTargetName: naming }));
vi.mock('$lib/server/emailTags/readEmailsOnRecord', () => ({ readEmailsOnRecord: reading }));

const run = (name: string, input: Record<string, unknown>) => emailTagActions.find((action) => action.name === name)!.run(caller, input);

const emailOnRecord = {
	id: filedEmailId,
	personId: null,
	personName: '',
	mailbox: 'office@acme.example',
	messageId: 'm1',
	threadId: 't1',
	direction: 'received',
	from: 'sales@pipes.example',
	to: [],
	subject: 'Boiler quote',
	sentAt: '2026-12-16T09:30:00Z',
	summary: 'Quote for the boiler at 4 High Street.',
	filedAt: '2026-12-16T10:00:00Z',
	tagId,
	isAttachment: true
};

describe('the email tag actions', () => {
	beforeEach(() => {
		vi.clearAllMocks();
		reaching.mockResolvedValue(acme);
	});

	it('tags a filed email to a document as its attachment, and says when it was tagged already', async () => {
		tagging.mockResolvedValue({ tagId, subject: 'Boiler quote', targetName: 'Quote Q-104', isAlreadyTagged: false });
		expect(await run('tag_filed_email', tagInput)).toBe(`Tagged "Boiler quote" to document Quote Q-104 — tag ${tagId}`);
		const tagGiven = { organisationId: acme.id, filedEmailId, target: { kind: 'document', id: documentId }, isAttachment: true };
		expect(tagging).toHaveBeenCalledWith(caller.supabase, tagGiven, 'person-1');
		tagging.mockResolvedValue({ tagId, subject: 'Boiler quote', targetName: 'Quote Q-104', isAlreadyTagged: true });
		expect(await run('tag_filed_email', tagInput)).toContain('Already tagged, so nothing changed');
	});

	it('refuses an organisation the caller is not on, an unknown kind, an id that is no id and a flag that is no yes or no, before anything is written', async () => {
		expect(await run('tag_filed_email', { ...tagInput, recordKind: 'task' })).toBe(emailTagRefusals.kind);
		expect(await run('tag_filed_email', { ...tagInput, recordId: 'Q-104' })).toContain('The recordId must be an id');
		expect(await run('tag_filed_email', { ...tagInput, filedEmailId: '' })).toContain('The filedEmailId must be an id');
		expect(await run('tag_filed_email', { ...tagInput, isAttachment: 'yes' })).toBe('isAttachment is true or false.');
		reaching.mockResolvedValue(null);
		expect(await run('tag_filed_email', tagInput)).toBe(noSuchOrganisation);
		expect(tagging).not.toHaveBeenCalled();
	});

	it('passes on why the command kept nothing', async () => {
		tagging.mockResolvedValue({ refusal: emailTagRefusals.noSuchTarget });
		expect(await run('tag_filed_email', tagInput)).toBe(emailTagRefusals.noSuchTarget);
	});

	it('takes a tag off, and says when no such tag is kept', async () => {
		untagging.mockResolvedValue(true);
		expect(await run('untag_filed_email', { tagId })).toBe('Tag taken off. The email is still filed where it was.');
		untagging.mockResolvedValue(false);
		expect(await run('untag_filed_email', { tagId })).toBe(emailTagRefusals.noSuchTag);
		expect(await run('untag_filed_email', { tagId: 'tag' })).toContain('The tagId must be an id');
	});

	it('lists the emails on a document with what keeps each there, and refuses a thing the organisation does not hold', async () => {
		naming.mockResolvedValue('Quote Q-104');
		reading.mockResolvedValue([emailOnRecord]);
		const answer = String(await run('list_emails_on_record', { organisationId: acme.id, recordKind: 'document', recordId: documentId }));
		expect(answer).toContain('Emails on Quote Q-104, the latest first:');
		expect(answer).toContain(`this came attached to it — filed email ${filedEmailId}, tag ${tagId}`);
		reading.mockResolvedValue([]);
		expect(await run('list_emails_on_record', { organisationId: acme.id, recordKind: 'document', recordId: documentId })).toContain('No email is filed against or tagged to Quote Q-104');
		naming.mockResolvedValue(null);
		expect(await run('list_emails_on_record', { organisationId: acme.id, recordKind: 'document', recordId: documentId })).toBe(emailTagRefusals.noSuchTarget);
	});
});

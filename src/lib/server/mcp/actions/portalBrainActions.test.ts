import { beforeEach, describe, expect, it, vi } from 'vitest';
import { noSuchPageOfYours, portalBrainActions } from './portalBrainActions';
import { notAClientContact } from '../clientContactAccess';
import type { McpCaller } from '../resolveMcpCaller';

const acmeId = '11111111-1111-4111-8111-111111111111';
const pageId = '33333333-3333-4333-8333-333333333333';
const contact = { accountId: 'contact-1', supabase: {} } as unknown as McpCaller;
const standing = `For Acme Ltd (clientId ${acmeId}).`;

const { portal, brain } = vi.hoisted(() => ({
	portal: { visitor: null as Record<string, unknown> | null },
	brain: { index: null as Record<string, unknown> | null, page: null as Record<string, unknown> | null, readFor: [] as string[][] }
}));

vi.mock('$lib/server/portal/getPortalVisitor', () => ({ getPortalVisitor: async () => portal.visitor }));
vi.mock('$lib/server/portal/leadView/readClientBrain', () => ({
	readBrainOfClient: async () => brain.index,
	readBrainPageOfClient: async (clientId: string, askedPageId: string) => {
		brain.readFor.push([clientId, askedPageId]);
		return brain.page;
	}
}));

const visitor = { clientId: acmeId, organisationName: 'Acme Ltd', organisations: [{ clientId: acmeId, name: 'Acme Ltd' }] };
const entry = { pageId, partKind: 'process', kind: 'note', title: 'How Acme quotes', summary: 'From enquiry to price.', updatedAt: '2026-12-01T09:00:00Z' };
const page = {
	pageId, partKind: 'process', kind: 'note', title: 'How Acme quotes', summary: 'From enquiry to price.', body: 'Every enquiry is priced within a day.',
	facts: {}, source: null, parentPageId: null, updatedAt: '2026-12-01T09:00:00Z'
};

function run(name: string, input: Record<string, unknown> = {}) {
	const action = portalBrainActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(contact, input);
}

describe("a client contact's own brain through the connector", () => {
	beforeEach(() => {
		portal.visitor = visitor;
		brain.index = { entries: [entry], pageCount: 1 };
		brain.page = page;
		brain.readFor = [];
	});

	it('lists every page of their brain with the id that reads it', async () => {
		const listing = await run('list_my_knowledge_pages');
		expect(listing).toContain(standing);
		expect(listing).toContain('# The business brain of Acme Ltd: one page');
		expect(listing).toContain(`**How Acme quotes** (note, page id ${pageId}`);
		expect(listing).toContain('Read a page with read_my_knowledge_page and its page id.');
	});

	it('says the brain is empty before the business has an organisation or a page', async () => {
		brain.index = null;
		expect(await run('list_my_knowledge_pages')).toContain('The business brain of Acme Ltd holds no pages here yet.');
	});

	it('reads one page whole, from their own business only', async () => {
		const read = await run('read_my_knowledge_page', { pageId });
		expect(read).toContain('# How Acme quotes');
		expect(read).toContain('Every enquiry is priced within a day.');
		expect(read).toContain('No source was named for these words.');
		expect(brain.readFor).toEqual([[acmeId, pageId]]);
	});

	it('refuses an id that is no id, and a page their brain does not hold', async () => {
		expect(await run('read_my_knowledge_page', { pageId: 'the quoting page' })).toContain('The pageId must be an id');
		expect(brain.readFor).toEqual([]);
		brain.page = null;
		expect(await run('read_my_knowledge_page', { pageId })).toBe(noSuchPageOfYours);
	});

	it('lets in nobody who is not a contact', async () => {
		portal.visitor = null;
		expect(await run('list_my_knowledge_pages')).toBe(notAClientContact);
		expect(await run('read_my_knowledge_page', { pageId })).toBe(notAClientContact);
	});
});

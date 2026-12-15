import { describe, expect, it, vi } from 'vitest';
import { sourceKind, type SourceKind } from '$lib/data/sourceKind';

const websiteSourceId = '11111111-1111-4111-8111-111111111111';
const mailboxSourceId = '33333333-3333-4333-8333-333333333333';
const kindsFiledBefore: Record<string, SourceKind> = { [websiteSourceId]: sourceKind.public, [mailboxSourceId]: sourceKind.ownSystems };

vi.mock('./readFiledSourceKind', () => ({
	readFiledSourceKind: async (organisationId: string, sourceId: string) => kindsFiledBefore[sourceId] ?? sourceKind.ownSystems
}));

const { filesOwnSystemsMaterial } = await import('./sourceKindsFiled');

const organisationId = '22222222-2222-4222-8222-222222222222';
const aPage = { part: 'expertise', kind: 'fact', title: 'What they sell', body: 'Fire doors.' };

describe('what a filing brings in, as the first terms ask it', () => {
	it.each([
		['a page from a website, named public', { ...aPage, sourceTitle: 'Their website', sourceKind: sourceKind.public }, false],
		['a page a person told us, named told', { ...aPage, sourceTitle: 'Call with the owner', sourceKind: sourceKind.told }, false],
		['a page from their mailbox', { ...aPage, sourceTitle: 'Mail thread', sourceKind: sourceKind.ownSystems }, true],
		['a page whose source names no kind', { ...aPage, sourceTitle: 'Mail thread' }, true],
		['a page whose kind is not a kind', { ...aPage, sourceTitle: 'Their website', sourceKind: 'open' }, true],
		['a filing that names no source at all', { ...aPage }, true],
		['a page on a public source filed before', { ...aPage, sourceId: websiteSourceId }, false],
		['a page on an own-systems source filed before', { ...aPage, sourceId: mailboxSourceId }, true],
		['a page on a source nobody filed', { ...aPage, sourceId: 'not-a-source' }, true],
		['an earlier own-systems source relabelled public', { ...aPage, sourceId: mailboxSourceId, sourceKind: sourceKind.public }, true],
		['a map drawn from what was told', { stage: 'before', lines: [], sourceKind: sourceKind.told }, false],
		['a map that names no kind', { stage: 'before', lines: [] }, true]
	])('%s', async (filing, input, isOfOwnSystems) => {
		expect(await filesOwnSystemsMaterial(organisationId, input)).toBe(isOfOwnSystems);
	});

	it('holds a list back when any page of it is from their own systems', async () => {
		const publicPage = { ...aPage, sourceTitle: 'Their website', sourceKind: sourceKind.public };
		const mailPage = { ...aPage, sourceTitle: 'Mail thread', sourceKind: sourceKind.ownSystems };
		expect(await filesOwnSystemsMaterial(organisationId, { pages: [publicPage, publicPage] })).toBe(false);
		expect(await filesOwnSystemsMaterial(organisationId, { pages: [publicPage, mailPage] })).toBe(true);
	});

	it('reads a list of pages on one shared source by that source', async () => {
		const shared = { sourceTitle: 'Companies House', sourceKind: sourceKind.public, pages: [aPage, aPage] };
		expect(await filesOwnSystemsMaterial(organisationId, shared)).toBe(false);
		expect(await filesOwnSystemsMaterial(organisationId, { ...shared, sourceKind: sourceKind.ownSystems })).toBe(true);
	});
});

import { describe, expect, it } from 'vitest';
import { brainCheckKind, brainCheckLimits } from '$lib/data/brainCheck';
import { brainCheckCandidates } from './brainCheckCandidates';
import { keptKeyOf, type BrainCheckHeld, type CheckedPage } from './brainCheckHeld';
import { validateCheckKeep } from './validateCheckKeep';

const today = new Date('2026-12-15T12:00:00Z');
const fullBody = 'The office prices each job from the rate card, adds travel by the mile and sends the quote the same day. '.repeat(2);

function pageOf(pageId: string, title: string, changes: Partial<CheckedPage> = {}): CheckedPage {
	const healthy = { pageId, title, slug: pageId, body: fullBody, hasSource: true, wasTold: false, lastCheckedOn: '2026-12-01', updatedAt: '2026-11-01T09:00:00Z' };
	return { ...healthy, ...changes };
}

function heldOf(pages: CheckedPage[], kept: string[] = []): BrainCheckHeld {
	return { pages, kept: new Set(kept), today };
}

const kindsFound = (held: BrainCheckHeld) => brainCheckCandidates(held).map(({ kind }) => kind);

describe('the brain check', () => {
	it('finds nothing in a brain of full, sourced, lately checked pages', () => {
		expect(brainCheckCandidates(heldOf([pageOf('a', 'Quoting'), pageOf('b', 'Invoicing')]))).toEqual([]);
	});

	it('lists each fault a page shows by itself', () => {
		const cases: [Partial<CheckedPage>, string][] = [
			[{ hasSource: false }, brainCheckKind.noSource],
			[{ wasTold: true, lastCheckedOn: null, updatedAt: '2026-12-01T09:00:00Z' }, brainCheckKind.toldNeverVerified],
			[{ lastCheckedOn: null, updatedAt: '2026-05-01T09:00:00Z' }, brainCheckKind.stale],
			[{ body: 'Ask Sam.' }, brainCheckKind.thin],
			[{ body: 'x'.repeat(brainCheckLimits.longestBody + 1) }, brainCheckKind.oversized]
		];
		for (const [changes, kind] of cases) expect(kindsFound(heldOf([pageOf('a', 'Quoting', changes)]))).toEqual([kind]);
	});

	it('counts a page checked lately as looked at, however long ago it was revised', () => {
		const checked = pageOf('a', 'Quoting', { lastCheckedOn: '2026-12-10', updatedAt: '2025-01-01T09:00:00Z' });
		expect(brainCheckCandidates(heldOf([checked]))).toEqual([]);
	});

	it('names pages whose titles differ only by number or a joining word as one candidate, first in the list', () => {
		const held = heldOf([pageOf('a', 'Quote'), pageOf('b', 'The quotes'), pageOf('c', 'Invoicing', { body: 'Soon.' })]);
		const [first, second] = brainCheckCandidates(held);
		expect(first.kind).toBe(brainCheckKind.nearDuplicate);
		expect(first.pages.map(({ pageId }) => pageId)).toEqual(['a', 'b']);
		expect(second.kind).toBe(brainCheckKind.thin);
	});

	it('leaves out a page kept as it is, for the kind it was kept against and no other', () => {
		const thinAndUnsourced = pageOf('a', 'Quote', { body: 'Ask Sam.', hasSource: false });
		const held = heldOf([thinAndUnsourced, pageOf('b', 'Quotes')], [keptKeyOf('a', brainCheckKind.thin), keptKeyOf('a', brainCheckKind.nearDuplicate)]);
		expect(kindsFound(held)).toEqual([brainCheckKind.noSource]);
	});
});

describe('keeping a candidate as it is', () => {
	const pageId = '11111111-1111-4111-8111-111111111111';

	it('takes a page, a kind the check names and a reason that fits its column', () => {
		expect(validateCheckKeep({ pageId, kind: 'thin', reason: ' It is a signpost. ' })).toEqual({ pageId, kind: 'thin', reason: 'It is a signpost.' });
	});

	it('refuses an id that is not one, a kind the check does not name, and a reason missing or too long', () => {
		expect(validateCheckKeep({ pageId: 'quote', kind: 'thin', reason: 'Fine' })).toContain('pageId');
		expect(validateCheckKeep({ pageId, kind: 'tidy', reason: 'Fine' })).toContain('near_duplicate');
		expect(validateCheckKeep({ pageId, kind: 'thin' })).toContain('reason');
		expect(validateCheckKeep({ pageId, kind: 'thin', reason: 'r'.repeat(brainCheckLimits.longestKeepReason + 1) })).toContain('reason');
	});
});

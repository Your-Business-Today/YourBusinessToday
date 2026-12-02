import { describe, expect, it, vi } from 'vitest';
import { describeTally, fileGatheredStories } from './fileGatheredStories';
import type { SupabaseClient } from '@supabase/supabase-js';

const story = (link: string, headline = 'New guidance on fire doors') => ({
	organisationId: 'org-a',
	story: { headline, link, publishedOn: '2026-12-01', watchedThingId: null, matchReason: '', note: 'gov.uk guidance' }
});

function databaseThatFiles(newRows: number) {
	const upsert = vi.fn(() => ({ select: async () => ({ data: Array.from({ length: newRows }, (_, index) => ({ id: `story-${index}` })), error: null }) }));
	const supabase = { from: vi.fn(() => ({ upsert })) } as unknown as SupabaseClient;
	return { supabase, upsert };
}

describe('filing the stories a night gathered', () => {
	it('files each story once per organisation and link, and counts those already there', async () => {
		const { supabase, upsert } = databaseThatFiles(1);
		const tally = await fileGatheredStories(supabase, 'gov_uk', [story('https://www.gov.uk/a'), story('https://www.gov.uk/b')]);
		expect(tally).toEqual({ filed: 1, alreadyFiled: 1, didNotFit: 0 });
		expect(upsert).toHaveBeenCalledWith(expect.arrayContaining([expect.objectContaining({ organisation_id: 'org-a', source: 'gov_uk', link: 'https://www.gov.uk/a' })]), {
			onConflict: 'organisation_id,link',
			ignoreDuplicates: true
		});
	});

	it('leaves out a story whose headline is longer than its column, rather than cutting it short', async () => {
		const { supabase, upsert } = databaseThatFiles(0);
		const tally = await fileGatheredStories(supabase, 'gov_uk', [story('https://www.gov.uk/a', 'x'.repeat(301))]);
		expect(tally).toEqual({ filed: 0, alreadyFiled: 0, didNotFit: 1 });
		expect(upsert).not.toHaveBeenCalled();
	});

	it('says the night in one line', () => {
		expect(describeTally('2026-12-01', 40, { filed: 2, alreadyFiled: 1, didNotFit: 0 })).toBe('2026-12-01: 40 read, 2 filed, 1 already in the news.');
		expect(describeTally('2026-12-01', 40, { filed: 2, alreadyFiled: 0, didNotFit: 1 })).toBe('2026-12-01: 40 read, 2 filed, 0 already in the news, 1 did not fit and were left out.');
	});
});

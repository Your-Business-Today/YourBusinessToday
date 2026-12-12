import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { PickMoreStages } from './pickMoreProspects';

vi.mock('./pickMoreProspects', () => ({
	pickMoreProspects: async (_supabase: unknown, _stopReadingAt: number, stages: PickMoreStages) => {
		await stages.picking(44);
		return { screenRead: null, newlyPickedCount: 2, isCompaniesHouseConfigured: true };
	}
}));

const { pickMoreNowSource } = await import('./pickMoreNowSource');

describe('pickMoreNowSource', () => {
	it('keeps its stage on the run as it goes and ends with what the Pipeline shows', async () => {
		const marked: [string, number][] = [];
		const progress = async (marker: string, rowsWritten: number) => void marked.push([marker, rowsWritten]);
		const outcome = await pickMoreNowSource.run({} as SupabaseClient, { resumeMarker: '', wasLastRunFinished: true }, progress);
		expect(marked).toEqual([
			['reading', 0],
			['picking', 44]
		]);
		expect(outcome).toMatchObject({ rowsWritten: 2, resumeMarker: 'finished', isFinished: true });
		expect(outcome.note).toContain('2 new firms picked.');
	});
});

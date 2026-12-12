import { describePickMoreOnPage } from '$lib/data/pickedProspects/pickMoreAnswer';
import { pickMoreProspects } from './pickMoreProspects';
import { pickMoreReadingMilliseconds, pickMoreStages } from '$lib/data/pickedProspects/pickMoreTiming';
import type { WatchSource } from '$lib/server/watch/watchSource';

export const pickMoreNowSourceName = 'pick_more_now';

/** Pick more now, run in the background through the watch door: its stage is kept on the run as it goes, so the page can show how far it has got. */
export const pickMoreNowSource: WatchSource = {
	name: pickMoreNowSourceName,
	summary: 'reads more of the cash screen whose turn it is and picks from it, when a person asks for more firms now',
	run: async (supabase, _start, progress) => {
		await progress(pickMoreStages.reading, 0);
		const stagesPassed = { picking: (companiesRead: number) => progress(pickMoreStages.picking, companiesRead) };
		const report = await pickMoreProspects(supabase, Date.now() + pickMoreReadingMilliseconds, stagesPassed);
		return { rowsWritten: report.newlyPickedCount, resumeMarker: pickMoreStages.finished, note: describePickMoreOnPage(report), isFinished: true };
	}
};

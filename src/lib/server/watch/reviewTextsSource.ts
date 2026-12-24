import { blankOldCallOuts, sendReviewTexts } from '$lib/server/phoneLines/callOuts/sendReviewTexts';
import type { WatchSource } from './watchSource';

export const reviewTextsSourceName = 'review_texts';

/** Knocked by Vercel's crons three times in the day: asks callers whose call-out is finished for a review, and blanks the details of old call-outs. */
export const reviewTextsSource: WatchSource = {
	name: reviewTextsSourceName,
	summary: 'texts callers who agreed to it a request for a review the day after their call-out is finished, and blanks the details of call-outs over thirty days old',
	run: async (supabase) => {
		const now = new Date();
		const sentCount = await sendReviewTexts(supabase, now);
		await blankOldCallOuts(supabase, now);
		return { rowsWritten: sentCount, resumeMarker: '', note: `${sentCount} review texts sent`, isFinished: true };
	}
};

import { describeDailyPace, validateDailyPace } from '$lib/data/approaches/sendingPace';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { writeDailyPace } from './approachSending';

/** What setting the pace came to, in a sentence, and whether it was refused. */
export type PaceOutcome = { isRefused: boolean; message: string };

/** Sets the most a day the hourly sending keeps to, or none when left empty, for the Pipeline and the connector alike: the caller has checked that staff asked. */
export async function setDailyPace(asked: string): Promise<PaceOutcome> {
	const pace = validateDailyPace(asked);
	if (typeof pace === 'string') return { isRefused: true, message: pace };
	await writeDailyPace(supabaseServiceClient(), pace.dailyPace);
	return { isRefused: false, message: describeDailyPace(pace.dailyPace) };
}

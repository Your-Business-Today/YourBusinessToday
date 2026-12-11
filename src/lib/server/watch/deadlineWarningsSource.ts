import { warnOfDueDeadlines } from '$lib/server/companyDeadlines/warnOfDueDeadlines';
import type { WatchSource } from './watchSource';

export const deadlineWarningsSourceName = 'deadline_warnings';

/** Knocked by Vercel's crons each morning: warns each organisation's managers of the deadlines due within 14 days, once each. */
export const deadlineWarningsSource: WatchSource = {
	name: deadlineWarningsSourceName,
	summary: 'puts a to-do on each manager of an organisation with Deadlines on for every deadline due within 14 days that is not marked done, once',
	run: (supabase) => warnOfDueDeadlines(supabase)
};

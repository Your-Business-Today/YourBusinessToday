import { warnOfDueDeadlines } from '$lib/server/companyDeadlines/warnOfDueDeadlines';
import type { WatchSource } from './watchSource';

export const deadlineWarningsSourceName = 'deadline_warnings';

/** Knocked by Vercel's crons each morning: warns each organisation's managers of the deadlines due within 14 days, and each register row's owner of its expiry, once each. */
export const deadlineWarningsSource: WatchSource = {
	name: deadlineWarningsSourceName,
	summary: 'puts a to-do on each manager of an organisation with Deadlines on for every deadline due within 14 days that is not marked done, and on the owner of each register row 30 days before it expires, once each',
	run: (supabase) => warnOfDueDeadlines(supabase)
};

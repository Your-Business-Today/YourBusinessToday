import { refreshDueCompanyDates } from '$lib/server/companyDeadlines/refreshDueCompanyDates';
import type { WatchSource } from './watchSource';

export const companyDatesSourceName = 'company_dates';

/** Knocked by Vercel's crons each morning: reads again the Companies House dates of every organisation with Deadlines on. */
export const companyDatesSource: WatchSource = {
	name: companyDatesSourceName,
	summary: 'reads the next accounts and confirmation statement dates of every organisation with Deadlines on from Companies House, the longest unread first',
	run: refreshDueCompanyDates
};

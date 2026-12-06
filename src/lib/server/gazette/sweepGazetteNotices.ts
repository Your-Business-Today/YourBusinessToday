import type { SupabaseClient } from '@supabase/supabase-js';
import { daysToSweep } from '$lib/server/companiesHouse/accounts/daysToSweep';
import { listInsolvencyNotices } from './listInsolvencyNotices';
import { matchRegisterCompanies } from '$lib/server/register/matchRegisterCompanies';
import { readCompanyNumberOfNotice } from './readCompanyNumberOfNotice';
import { recordGazetteNotice } from './recordGazetteNotice';
import { fileGatheredStories } from '$lib/server/news/gathering/fileGatheredStories';
import { findNewsWatchers } from '$lib/server/news/gathering/newsWatchers';
import { gazetteStoriesFor } from '$lib/server/news/gathering/gazetteNewsStories';
import { watchedCompaniesOf, type CompanyWatch } from '$lib/server/news/gathering/watchedCompanies';
import type { GazetteNotice } from './gazetteNoticeRecord';
import type { WatchOutcome } from '$lib/server/watch/watchRunLog';
import type { WatchProgress, WatchStart } from '$lib/server/watch/watchSource';

const timeBudgetMilliseconds = 200_000;
const mostNoticesOpened = 8;
const millisecondsPerDay = 86_400_000;

type WatchedCompanies = Map<string, CompanyWatch[]>;

/** Each day's corporate insolvency notices since the last day read, matched by number to register companies and to the companies Business News watches. */
export async function sweepGazetteNotices(supabase: SupabaseClient, start: WatchStart, progress: WatchProgress): Promise<WatchOutcome> {
	const tomorrow = new Date(Date.now() + millisecondsPerDay);
	const stopAt = Date.now() + timeBudgetMilliseconds;
	let marker = start.resumeMarker;
	let rowsWritten = 0;
	const notes: string[] = [];
	const watchedCompanies = watchedCompaniesOf(await findNewsWatchers(supabase));
	for (const day of daysToSweep(start.resumeMarker, tomorrow)) {
		const isOutOfTime = Date.now() > stopAt;
		if (isOutOfTime) return { rowsWritten, resumeMarker: marker, note: `Out of time after ${marker}.`, isFinished: false };
		rowsWritten += await sweepDay(supabase, day, notes, watchedCompanies);
		marker = day;
		await progress(marker, rowsWritten);
	}
	return { rowsWritten, resumeMarker: marker, note: notes.join(' ') || 'Nothing new to read.', isFinished: true };
}

async function sweepDay(supabase: SupabaseClient, day: string, notes: string[], watchedCompanies: WatchedCompanies): Promise<number> {
	const notices = await withCompanyNumbers(await listInsolvencyNotices(day));
	const numbered = notices.filter((notice) => notice.companyNumber !== '');
	const companies = await matchRegisterCompanies(supabase, numbered.map((notice) => notice.companyNumber));
	const inPatches = numbered.filter((notice) => companies.has(notice.companyNumber));
	for (const notice of inPatches) {
		const company = companies.get(notice.companyNumber);
		if (company !== undefined) await recordGazetteNotice(supabase, notice, company);
	}
	const news = await fileGatheredStories(supabase, 'gazette', gazetteStoriesFor(watchedCompanies, numbered));
	const unnumbered = notices.length - numbered.length;
	notes.push(`${day}: ${inPatches.length} of ${notices.length} notices named register companies, ${news.filed} went into Business News${unnumbered === 0 ? '' : `, ${unnumbered} carried no number`}.`);
	return inPatches.length + news.filed;
}

/** A notice whose text names no company number is asked for its own data, a few per run, so the pacing holds. */
async function withCompanyNumbers(notices: GazetteNotice[]): Promise<GazetteNotice[]> {
	let opened = 0;
	const numbered: GazetteNotice[] = [];
	for (const notice of notices) {
		const needsOpening = notice.companyNumber === '' && opened < mostNoticesOpened;
		if (!needsOpening) {
			numbered.push(notice);
			continue;
		}
		opened += 1;
		numbered.push({ ...notice, companyNumber: await readCompanyNumberOfNotice(notice.noticeId) });
	}
	return numbered;
}

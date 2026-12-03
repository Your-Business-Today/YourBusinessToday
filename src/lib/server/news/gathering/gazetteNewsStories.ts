import { gazetteNoticeDetails, gazetteNoticeStatusNotes } from '$lib/data/gazetteNotices';
import { storiesForWatches, type CompanyWatch } from './watchedCompanies';
import type { GatheredStory } from './fileGatheredStories';
import type { GazetteNotice } from '$lib/server/gazette/gazetteNoticeRecord';

/** One story for each organisation watching a company a notice names, linked to the notice itself. */
export function gazetteStoriesFor(watchedCompanies: Map<string, CompanyWatch[]>, notices: GazetteNotice[]): GatheredStory[] {
	return notices.flatMap((notice) => {
		const watches = watchedCompanies.get(notice.companyNumber) ?? [];
		return storiesForWatches(watches, {
			headline: (name) => `${gazetteNoticeStatusNotes[notice.kind]}: ${name}`,
			link: notice.noticeUrl,
			publishedOn: notice.publishedOn || null,
			note: (name) => `The Gazette published ${gazetteNoticeDetails[notice.kind](name)}.`
		});
	});
}

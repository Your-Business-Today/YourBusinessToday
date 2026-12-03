import type { NewsWatcher } from './newsWatchers';
import type { GatheredStory } from './fileGatheredStories';

const companyKind = 'company';
export const companiesHouseSite = 'https://find-and-update.company-information.service.gov.uk';

/** One organisation watching a company, and what it calls the company. */
export type CompanyWatch = { organisationId: string; watchedThingId: string; companyNumber: string; name: string };

/** A story about a company, before it is told to each organisation watching it. */
export type CompanyStory = { headline: (name: string) => string; link: string; publishedOn: string | null; note: (name: string) => string };

/** Every company on a watch list, by its number, with each organisation watching it. */
export function watchedCompaniesOf(watchers: NewsWatcher[]): Map<string, CompanyWatch[]> {
	const byNumber = new Map<string, CompanyWatch[]>();
	for (const { organisationId, watchList } of watchers) {
		for (const thing of watchList.filter((watched) => watched.kind === companyKind)) {
			const watches = byNumber.get(thing.value) ?? [];
			watches.push({ organisationId, watchedThingId: thing.id, companyNumber: thing.value, name: thing.label || thing.value });
			byNumber.set(thing.value, watches);
		}
	}
	return byNumber;
}

/** The story told to each organisation watching the company, in the words it calls the company by. */
export function storiesForWatches(watches: CompanyWatch[], story: CompanyStory): GatheredStory[] {
	return watches.map((watch) => ({
		organisationId: watch.organisationId,
		story: {
			headline: story.headline(watch.name),
			link: story.link,
			publishedOn: story.publishedOn,
			watchedThingId: watch.watchedThingId,
			matchReason: `company: ${watch.companyNumber}`,
			note: story.note(watch.name)
		}
	}));
}

/** The company's own page on Companies House's public site. */
export function companyPageOf(companyNumber: string): string {
	return `${companiesHouseSite}/company/${encodeURIComponent(companyNumber)}`;
}

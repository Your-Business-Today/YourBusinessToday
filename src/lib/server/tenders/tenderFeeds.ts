/** A public contracts feed that publishes OCDS release packages, read a day at a time with no key. */
export type TenderFeed = {
	name: string;
	firstPageOf: (day: string, nextDay: string) => URL;
	noticeLinkOf: (release: Record<string, unknown>) => string | null;
};

const findATenderOrigin = 'https://www.find-tender.service.gov.uk';
const contractsFinderOrigin = 'https://www.contractsfinder.service.gov.uk';
const contractsFinderOcidPrefix = /^ocds-b5fd17-/;
const releasesPerPage = '100';
const tenderStage = 'tender';

/** Find a Tender, for contracts over the thresholds: its notice page is named by the release's notice id. */
export const findATender: TenderFeed = {
	name: 'Find a Tender',
	firstPageOf: (day, nextDay) => pageOf(`${findATenderOrigin}/api/1.0/ocdsReleasePackages`, { updatedFrom: `${day}T00:00:00`, updatedTo: `${nextDay}T00:00:00` }),
	noticeLinkOf: (release) => linkOrNull(findATenderOrigin, '/Notice/', release.id)
};

/** Contracts Finder, for contracts under the thresholds: its notice page is named by the id in the release's OCID. */
export const contractsFinder: TenderFeed = {
	name: 'Contracts Finder',
	firstPageOf: (day, nextDay) => pageOf(`${contractsFinderOrigin}/Published/Notices/OCDS/Search`, { publishedFrom: day, publishedTo: nextDay }),
	noticeLinkOf: (release) => linkOrNull(contractsFinderOrigin, '/Notice/', typeof release.ocid === 'string' ? release.ocid.replace(contractsFinderOcidPrefix, '') : null)
};

export const tenderFeeds = [findATender, contractsFinder];

function pageOf(address: string, window: Record<string, string>): URL {
	const url = new URL(address);
	for (const [name, value] of Object.entries(window)) url.searchParams.set(name, value);
	url.searchParams.set('stages', tenderStage);
	url.searchParams.set('limit', releasesPerPage);
	return url;
}

function linkOrNull(origin: string, path: string, id: unknown): string | null {
	if (typeof id !== 'string' || id.trim() === '') return null;
	return `${origin}${path}${encodeURIComponent(id.trim())}`;
}

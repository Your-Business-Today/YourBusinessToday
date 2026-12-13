import { alderRowId } from '../madeUp/madeUpJbbArchiveProjects';
import { jbbArchiveProgressHolding } from '../madeUp/madeUpJbbArchiveProgress';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const progressIsRead = 'Each update is a record kept as it was; its photographs open to be looked at and nothing is changed.';
const poolIsRead = 'Each photograph is kept as the pool left it; it opens to be looked at, and is never filed, archived or removed here.';

const awaitingVisit = (address: string) => ({
	name: 'before the export has arrived',
	address,
	isSignedIn: true,
	isEmpty: true,
	madeUp: jbbArchiveAwaitingHolding,
	mustShow: ["The portal's export has not arrived yet"],
	mustOffer: ["Back to the archive's home"]
});

export const jbbArchiveProgressAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/progress',
	agreed:
		"A project's Progress page as the portal kept it: its progress reports, and every update newest first with its date, " +
		'author, words, who was on site, the weather and its photographs.',
	visits: [
		{
			name: "a project's progress",
			address: `/archive/jbb/projects/${alderRowId}/progress`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveProgressHolding,
			mustShow: [
				'Alder Row: progress',
				'Made-up November report',
				'2 updates',
				'Made-up slab poured',
				'Made-up drizzle',
				'made-up-slab.jpg',
				'On site: Made-up Morgan Lee'
			],
			mustOffer: [],
			rowsAreOnlyRead: progressIsRead
		}
	]
};

export const jbbArchiveSiteNotesAgreement: PageAgreement = {
	route: '/archive/jbb/site-notes',
	agreed: "Every day's site notes the portal kept, across its sites: the date of works, the site, who wrote them and who was on site.",
	visits: [
		{
			name: 'every day of site notes',
			address: '/archive/jbb/site-notes',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveProgressHolding,
			mustShow: ['Site notes', '1 day of site notes across 1 site.', 'Alder Row', 'robin@made-up.example'],
			mustOffer: [],
			rowsAreOnlyRead: progressIsRead
		},
		awaitingVisit('/archive/jbb/site-notes')
	]
};

const poolVisit = (name: string, address: string, mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveProgressHolding,
	mustShow: ['Site Photos', '3 photographs in the pool', ...mustShow],
	mustOffer: ['Unfiled 1', 'Filed 1', 'Archived 1', 'All 3'],
	rowsAreOnlyRead: poolIsRead
});

export const jbbArchiveSitePhotosAgreement: PageAgreement = {
	route: '/archive/jbb/site-photos',
	agreed: 'The site photo pool as the portal kept it: each photograph, unfiled, filed onto a day or archived with its reason.',
	visits: [
		poolVisit('the unfiled photographs', '/archive/jbb/site-photos', ['made-up-waiting.jpg']),
		poolVisit('the filed photographs', '/archive/jbb/site-photos?view=filed', ['made-up-filed.jpg', 'MUB-2026-001']),
		poolVisit('the archived photographs', '/archive/jbb/site-photos?view=archived', ['made-up-screenshot.png', 'Screenshot']),
		awaitingVisit('/archive/jbb/site-photos')
	]
};

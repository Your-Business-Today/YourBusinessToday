import type { BadgeTone } from '$lib/components/site/badgeTones';
import { counted } from '../requests/requestRegister';
import { SitePhotoStandings, type ArchivedSitePhoto, type SitePhotoStanding } from './archivedSitePhoto';

/** The views of the site photo pool, as its filter tabs offered them. */
const allPhotos = 'all';
export type SitePhotoView = SitePhotoStanding | typeof allPhotos;

const viewLabels: Record<SitePhotoView, string> = { unfiled: 'Unfiled', filed: 'Filed', archived: 'Archived', all: 'All' };
const views = Object.keys(viewLabels) as SitePhotoView[];
const viewParameter = 'view';
const defaultView: SitePhotoView = SitePhotoStandings.unfiled;
const poolAddress = '/archive/jbb/site-photos';

/** The view the address asks for; the pool opened on the photographs waiting to be filed. */
export function sitePhotoViewAskedFor(url: URL): SitePhotoView {
	const asked = url.searchParams.get(viewParameter) as SitePhotoView | null;
	return asked !== null && views.includes(asked) ? asked : defaultView;
}

/** The photographs one view shows. */
export function photosInView(photos: ArchivedSitePhoto[], view: SitePhotoView): ArchivedSitePhoto[] {
	if (view === allPhotos) return photos;
	return photos.filter((photo) => photo.standing === view);
}

/** The filter tabs with each view's count. */
export function sitePhotoTabsOf(photos: ArchivedSitePhoto[]) {
	return views.map((view) => ({
		key: view,
		label: viewLabels[view],
		count: photosInView(photos, view).length,
		href: view === defaultView ? poolAddress : `${poolAddress}?${viewParameter}=${view}`
	}));
}

/** The line over the pool: "12 photographs in the pool · 3 waiting to be filed." */
export function poolSummaryOf(photos: ArchivedSitePhoto[]): string {
	const waiting = photosInView(photos, SitePhotoStandings.unfiled).length;
	return `${counted(photos.length, 'photograph')} in the pool · ${waiting} waiting to be filed.`;
}

/** The badge each standing wears on its pool card. */
export const sitePhotoStandingBadges: Record<SitePhotoStanding, { label: string; tone: BadgeTone }> = {
	unfiled: { label: 'Unfiled', tone: 'warning' },
	filed: { label: 'Filed', tone: 'positive' },
	archived: { label: 'Archived', tone: 'neutral' }
};

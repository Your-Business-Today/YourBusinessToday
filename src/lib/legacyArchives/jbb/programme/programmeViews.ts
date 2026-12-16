import { archiveHref } from '../jbbArchiveSite';

/** The views the portal's Programme tab switched between; Relevant Events were mailbox emails the export did not keep. */
export const ProgrammeViews = { programme: 'programme', claims: 'claims', criticalRfis: 'critical-rfis' } as const;

const programmeViewKeys = Object.values(ProgrammeViews);

/** One of the programme page's views. */
export type ProgrammeViewKey = (typeof ProgrammeViews)[keyof typeof ProgrammeViews];

/** The counts the view tabs carry, each only when above none. */
export type ProgrammeViewCounts = { claims: number; openCriticalRfis: number };

const viewLabels: Record<ProgrammeViewKey, string> = {
	[ProgrammeViews.programme]: 'Programme',
	[ProgrammeViews.claims]: 'Claims',
	[ProgrammeViews.criticalRfis]: 'Critical Path RFIs'
};

/** The view an address asks for; the programme itself when it asks for none the page knows. */
export function programmeViewOf(asked: string | null): ProgrammeViewKey {
	const known = programmeViewKeys.find((key) => key === asked);
	return known ?? ProgrammeViews.programme;
}

/** The tabs across the programme page. */
export function programmeViewTabsOf(projectId: string, counts: ProgrammeViewCounts) {
	const pageHref = archiveHref(`/projects/${projectId}/programme`);
	const tabCounts: Record<ProgrammeViewKey, number | null> = {
		[ProgrammeViews.programme]: null,
		[ProgrammeViews.claims]: shownCount(counts.claims),
		[ProgrammeViews.criticalRfis]: shownCount(counts.openCriticalRfis)
	};
	return programmeViewKeys.map((key) => ({ key, label: viewLabels[key], count: tabCounts[key], href: hrefOfView(pageHref, key) }));
}

const shownCount = (count: number): number | null => (count > 0 ? count : null);

const hrefOfView = (pageHref: string, key: ProgrammeViewKey): string => (key === ProgrammeViews.programme ? pageHref : `${pageHref}?view=${key}`);

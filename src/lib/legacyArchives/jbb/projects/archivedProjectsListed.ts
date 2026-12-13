import { archivedProjectOf, inWorkOrder, type ArchivedProject } from './archivedProject';
import { nextValuationDue } from './valuationSchedule';
import { valuationDueStanding, type ValuationDueStanding } from './valuationDue';

/** A project as the Projects list shows it: the project, its next valuation and where that stood at the export. */
export type ArchivedProjectListing = ArchivedProject & { nextDueOn: string | null; dueStanding: ValuationDueStanding };

/** The newest moment each project's claims were locked, by project id. */
export function newestLockByProject(claims: Record<string, string>[]): Map<string, string> {
	const newest = new Map<string, string>();
	for (const claim of claims) holdNewer(newest, claim.ProjectId ?? '', claim.LockedAt ?? '');
	return newest;
}

/** Every archived project with its next valuation read as at the export, in the portal's work order. */
export function archivedProjectListings(projectRows: Record<string, string>[], claimRows: Record<string, string>[], asAt: string) {
	const locks = newestLockByProject(claimRows);
	const listings = projectRows.map((fields) => listingOf(archivedProjectOf(fields), locks, asAt));
	return inWorkOrder(listings);
}

/** One project's listing, given the newest lock of its claims. */
export function listingOf(project: ArchivedProject, locks: Map<string, string>, asAt: string): ArchivedProjectListing {
	const { fields } = project;
	const lastLockedAt = locks.get(project.projectId) ?? '';
	const nextDue = nextValuationDue(fields.NextExpectedValuationDate ?? '', fields.ValuationCycle ?? '', lastLockedAt);
	const nextDueOn = nextDue === null ? null : nextDue.toISOString();
	return { ...project, nextDueOn, dueStanding: valuationDueStanding(project, nextDue, asAt) };
}

function holdNewer(newest: Map<string, string>, projectId: string, lockedAt: string) {
	if (lockedAt === '') return;
	const held = newest.get(projectId) ?? '';
	if (lockedAt > held) newest.set(projectId, lockedAt);
}

import type { BadgeTone } from '$lib/components/site/badgeTones';
import { keptDateOf } from '../variations/variationReadings';
import type { ArchivedDocument } from './archivedDocument';
import type { ArchivedRevision } from './archivedRevision';

/** A pill on the register or the revision history: its words and its tone. */
export type DocumentBadge = { label: string; tone: BadgeTone };

const approvedBadge: DocumentBadge = { label: 'Approved', tone: 'positive' };

/** The register's Status column: how many revisions wait for approval or were archived, else Approved. */
export function statusBadgesOf(document: ArchivedDocument): DocumentBadge[] {
	const badges: DocumentBadge[] = [];
	if (document.unapprovedCount > 0) badges.push({ label: `${document.unapprovedCount} pending`, tone: 'warning' });
	if (document.archivedCount > 0) badges.push({ label: `${document.archivedCount} archived`, tone: 'neutral' });
	if (badges.length === 0 && document.approvedText !== null) badges.push(approvedBadge);
	return badges;
}

/** The register's Pipeline column: whether the latest revision's metadata was extracted and its change analysis run. */
export function registerPipelineBadgesOf(document: ArchivedDocument): DocumentBadge[] {
	const latest = document.latestRevision;
	return [
		latest?.metadataExtractedAt ? { label: 'Metadata ✓', tone: 'positive' } : { label: 'Not extracted', tone: 'warning' },
		latest?.analysedAt ? { label: 'Analysed ✓', tone: 'positive' } : { label: 'Not analysed', tone: 'warning' }
	];
}

/** A revision's own pipeline pills, each dated when its stage ran. */
export function revisionPipelineBadgesOf(revision: ArchivedRevision): DocumentBadge[] {
	return [
		stageBadgeOf(revision.metadataExtractedAt, 'Metadata extracted', 'Metadata not extracted'),
		stageBadgeOf(revision.analysedAt, 'Analysed', 'Not analysed')
	];
}

/** A revision's approval pill, with Ambiguous beside it where the portal could not place it. */
export function revisionStatusBadgesOf(revision: ArchivedRevision): DocumentBadge[] {
	const badges: DocumentBadge[] = [{ label: revision.statusName, tone: revision.statusTone }];
	if (revision.isAmbiguous) badges.push({ label: 'Ambiguous', tone: 'warning' });
	return badges;
}

function stageBadgeOf(ranAt: string, doneWords: string, pendingWords: string): DocumentBadge {
	if (ranAt === '') return { label: pendingWords, tone: 'warning' };
	return { label: `${doneWords} ${keptDateOf(ranAt)}`, tone: 'positive' };
}

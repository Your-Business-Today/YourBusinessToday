import type { BadgeTone } from '$lib/components/site/badgeTones';

/** The portal's approval statuses of a revision, by the number its export kept. */
export const RevisionApproval = { unapproved: '0', approved: '1', archived: '2' } as const;

/** The portal's extraction statuses, by the number its export kept. */
export const ExtractionStatus = { succeeded: '2' } as const;

/** The words the portal's document pages used where a value was blank. */
export const DocumentWords = {
	blank: '—',
	untitled: 'Untitled document',
	noRevision: 'No revision',
	approvedWithoutRevision: 'Approved',
	noneApprovedYet: 'none yet',
	ungrouped: 'Ungrouped',
	keptTrue: 'true'
} as const;

type Wording = { name: string; tone: BadgeTone };

const approvalWordings: Record<string, Wording> = {
	[RevisionApproval.unapproved]: { name: 'Unapproved', tone: 'warning' },
	[RevisionApproval.approved]: { name: 'Approved · latest', tone: 'positive' },
	[RevisionApproval.archived]: { name: 'Archived', tone: 'neutral' }
};

/** A revision's approval as the portal's revision list named it. */
export function approvalWordingOf(keptStatus: string): Wording {
	return approvalWordings[keptStatus] ?? approvalWordings[RevisionApproval.unapproved];
}

/** "Rev A", or "No revision" for a blank label, as the portal wrote a revision. */
export function revisionTextOf(revisionLabel: string): string {
	const label = revisionLabel.trim();
	return label === '' ? DocumentWords.noRevision : `Rev ${label}`;
}

import { wordsFor } from '../projects/archivedProjectWords';

/** The kinds of timeline entry the pipeline reads, by the number the export keeps. */
export const ActivityKinds = { directorsTold: '13', nextAction: '14' } as const;

const kindNames: Record<string, string> = {
	'0': 'Note',
	'1': 'Call',
	'2': 'Email',
	'3': 'Meeting',
	'4': 'Site visit',
	'5': 'Proposal',
	'6': 'Stage change',
	'7': 'Letter / brochure',
	'8': 'Imagine',
	'9': 'Proposal sent',
	'10': 'Proposal accepted',
	'11': 'Estimate',
	'12': 'Website enquiry',
	'13': 'Directors told',
	'14': 'Next action'
};

const accentKinds = ['6', '10', '12'];
const infoKinds = ['8', '9', '11'];

/** A timeline entry's kind, in the portal's words. */
export const activityKindNameOf = (kind: string): string => wordsFor(kindNames, kind);

/** The colour the timeline gave a kind: the lead's milestones, what was sent or priced, the directors' chase, the rest quietly. */
export function activityKindClassesOf(kind: string): string {
	if (accentKinds.includes(kind)) return 'text-action';
	if (infoKinds.includes(kind)) return 'text-information';
	if (kind === ActivityKinds.directorsTold) return 'text-caution';
	return 'text-ink-subtle';
}

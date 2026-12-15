import type { BadgeTone } from '$lib/components/site/badgeTones';
import { wordsFor } from '../projects/archivedProjectWords';

/** The stages of a variation, by the number the portal's export gives them. */
export const VariationStatuses = {
	quoting: '0',
	issued: '1',
	approved: '2',
	rejected: '3',
	awaitingInstruction: '4'
} as const;

/** The stages the register counted as still open. */
export const openStatuses: string[] = [VariationStatuses.quoting, VariationStatuses.issued, VariationStatuses.awaitingInstruction];

/** The stages in the order the register's chips listed them. */
export const statusesInChipOrder: string[] = [
	VariationStatuses.quoting,
	VariationStatuses.issued,
	VariationStatuses.awaitingInstruction,
	VariationStatuses.approved,
	VariationStatuses.rejected
];

const statusNames: Record<string, string> = {
	'0': 'Quoting',
	'1': 'Issued',
	'2': 'Approved',
	'3': 'Rejected',
	'4': 'Awaiting AI'
};

const statusTones: Record<string, BadgeTone> = {
	'1': 'progress',
	'2': 'positive',
	'3': 'negative',
	'4': 'warning'
};

/** A stage's name, as the status pill read it. */
export const statusNameOf = (status: string): string => wordsFor(statusNames, status);

/** The colour of a stage's pill. */
export const statusToneOf = (status: string): BadgeTone => statusTones[status] ?? 'neutral';

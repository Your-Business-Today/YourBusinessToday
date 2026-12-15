import type { BadgeTone } from '$lib/components/site/badgeTones';

/** One of the four states a to-do read as, and the pill the portal gave it. */
export type TodoState = { label: string; tone: BadgeTone };

/** The portal's to-do states: In progress and Not required read from the item's stamps, never stored. */
export const TodoStates = {
	open: { label: 'Open', tone: 'progress' },
	inProgress: { label: 'In progress', tone: 'warning' },
	done: { label: 'Done', tone: 'positive' },
	notRequired: { label: 'Not required', tone: 'neutral' }
} as const satisfies Record<string, TodoState>;

const roleNames = [
	'Administrator',
	'Managing director',
	'Finance director',
	'Project manager',
	'Quantity surveyor',
	'Site manager',
	'H&S officer',
	'Office compliance coordinator',
	'Architect',
	'Client',
	'Subcontractor',
	'Foreman',
	'Site operative',
	'Accounts',
	'Office admin',
	'Sales & marketing',
	'Miscellaneous'
];

const activityKindNames = [
	'Created',
	'Started',
	'Chased',
	'Note',
	'Reassigned',
	'Moved',
	'Due date changed',
	'Completed',
	'Reopened',
	'Email sent',
	'Edited',
	'Not required'
];

/** The role a kept role number names, as the portal's pickers named it; the number itself where the portal had no such role. */
export function roleNameOf(kept: string | undefined): string {
	return nameAt(roleNames, kept);
}

/** What a kept activity kind was, as the item's timeline named it. */
export function activityKindNameOf(kept: string | undefined): string {
	return nameAt(activityKindNames, kept);
}

function nameAt(names: string[], kept: string | undefined): string {
	const keptNumber = (kept ?? '').trim();
	if (keptNumber === '') return '';
	return names[Number(keptNumber)] ?? keptNumber;
}

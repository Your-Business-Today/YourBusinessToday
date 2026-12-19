import { projectVerdictLabels, type ProjectVerdict } from './projectVerdict';
import type { BadgeTone } from '$lib/components/site/badgeTones';

/** Where one line of a person's board stands: a live project's verdict, or why it is not being worked. */
export type BoardStanding = ProjectVerdict | 'onHold' | 'idea' | 'done';

export const boardStandings = { onHold: 'onHold', idea: 'idea', done: 'done' } as const;

/** The standings of a project nobody is working now: what comes next is not asked of them. */
export const unworkedBoardStandings: readonly BoardStanding[] = Object.values(boardStandings);

export const boardStandingLabels: Record<BoardStanding, string> = {
	...projectVerdictLabels,
	onHold: 'On hold',
	idea: 'Idea',
	done: '✓ Done'
};

/** What most needs a look comes first: a bug, then a wait, then work that has stopped moving. */
export const boardStandingOrder: BoardStanding[] = ['bugsOpen', 'waitingOnPeople', 'stalled', 'onTrack', 'onHold', 'idea', 'done'];

export const boardStandingTones: Record<BoardStanding, BadgeTone> = {
	bugsOpen: 'negative',
	waitingOnPeople: 'warning',
	stalled: 'warning',
	onTrack: 'progress',
	onHold: 'neutral',
	idea: 'notStarted',
	done: 'positive'
};

export const boardLineKinds = { project: 'project', idea: 'idea' } as const;

export type BoardLineKind = (typeof boardLineKinds)[keyof typeof boardLineKinds];

/** One project or idea on a person's board: where it stands, who it waits on, what comes next, and what is wrong with it. */
export type BoardLine = {
	kind: BoardLineKind;
	id: string;
	name: string;
	companyName: string;
	standing: BoardStanding;
	waitsOn: string;
	nextStep: string;
	warning: string;
	href: string;
};

export const myBoardPath = '/my-board';

export const myBoardLabel = 'My board';

/** The board's lines, what most needs a look first, each keeping its place in the person's own order within its standing. */
export function inBoardOrder(lines: BoardLine[]): BoardLine[] {
	const placeOf = (line: BoardLine) => boardStandingOrder.indexOf(line.standing);
	return [...lines].sort((left, right) => placeOf(left) - placeOf(right));
}

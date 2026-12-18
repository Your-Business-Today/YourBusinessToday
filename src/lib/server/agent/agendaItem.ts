import type { GoalHorizon } from '$lib/data/goalHorizon';

/**
 * What the YBT agent can raise with a person, one at a time: an ask of each kind, what was said to
 * them and not yet seen, a task in their name, a to-do they promised on a task, one on their own list, or someone to chase. Never work to
 * build: building is Claude's, picked up from the queue, and never a person's.
 */
export type AgendaKind = 'information' | 'setup' | 'said' | 'task' | 'promise' | 'todo' | 'chase' | 'goal';

export const agendaKinds = {
	information: 'information',
	setup: 'setup',
	said: 'said',
	task: 'task',
	promise: 'promise',
	todo: 'todo',
	chase: 'chase',
	goal: 'goal'
} as const;

/**
 * The order the agent works through, after every bug and the quick answers: information, setup,
 * what was said to them, tasks, promises, to-dos and chasing; a long term goal to make current comes after everything.
 */
export const agendaKindOrder: AgendaKind[] = ['information', 'setup', 'said', 'task', 'promise', 'todo', 'chase', 'goal'];

/** The kinds that ask only a quick answer of the person, a yes, a no or a fact, so they come first. */
export const quickAnswerKinds: AgendaKind[] = ['information', 'setup'];

export const agendaKindLabels: Record<AgendaKind, string> = {
	information: 'Information to give',
	setup: 'Something to set up',
	said: 'Said to you, not seen yet',
	task: 'A task in your name',
	promise: 'Something you promised',
	todo: 'On your own list',
	chase: 'Someone to chase',
	goal: 'A long term goal to make current'
};

/** The kinds the person owes themselves: raised on every active project they are on, or on hold or closed when asked. */
export const owedKinds: AgendaKind[] = ['information', 'setup', 'said', 'task', 'promise', 'todo'];

/** What an item is said on: a goal or a task. */
export const subjectKinds = { goal: 'goal', task: 'task' } as const;

/** The goal an item's work counts toward, and whether that is current or long term. */
export type AgendaGoal = { id: string; title: string; horizon: GoalHorizon };

/** One thing to raise. Its key names it across chats, so a snooze or an answer finds it again. */
export type AgendaItem = {
	key: string;
	kind: AgendaKind;
	isBug: boolean;
	projectId: string | null;
	projectName: string | null;
	subjectKind: 'goal' | 'task' | null;
	subjectId: string | null;
	subjectTitle: string;
	ask: string;
	askedById: string | null;
	since: string | null;
	goal: AgendaGoal | null;
	taskPriority: number | null;
	storyPoints: number | null;
};

const keySeparator = ':';

/** The key of an item: its kind of record and the record's id, such as message:… or task:…. */
export function agendaKey(recordKind: string, recordId: string): string {
	return `${recordKind}${keySeparator}${recordId}`;
}

/** The record an item's key names: the to-do, message, task or person after its kind. */
export function agendaRecordId(key: string): string {
	return key.slice(key.indexOf(keySeparator) + 1);
}

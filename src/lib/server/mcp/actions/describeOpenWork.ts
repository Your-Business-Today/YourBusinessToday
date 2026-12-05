import { breakdowns, countLines, listedWork } from './openWorkLines';
import { countOf } from '$lib/data/countOf';
import { countOpenWork, type OpenWorkCount } from '$lib/data/openWorkCount';
import type { GlobalTask } from '$lib/server/projects/getGlobalTaskPage';
import type { ScopedOrganisation } from '$lib/server/owed/companyScope';
import type { WaitingQuestion } from '$lib/server/conversations/waitingQuestion';
import type { Todo } from '$lib/server/todos/todoRecord';

/** Everything one person has open, as read for the question "how many / what does X have", and the company it was counted in. */
export type OpenWork = {
	name: string;
	isCaller: boolean;
	organisation: ScopedOrganisation | null;
	projectCount: number;
	assigned: GlobalTask[];
	followUps: GlobalTask[];
	named: GlobalTask[];
	questions: WaitingQuestion[];
	todos: Todo[];
};

export const howToAnswer =
	'This is the real count of every open item whose next move is theirs, nothing ranked away. A task ' +
	'is theirs when an open ask on it waits on them; else, unless it is a build, which is Claude’s, ' +
	'when an ask of theirs on it was answered, when it is assigned to them, or when they raised it and ' +
	'nobody is assigned. Give the person these numbers as they are. Never answer a count from ' +
	'what_do_i_need_to_do (one item) or read_team_work (internal jobs only).';

/** The counts first, then every open task and ask, so a total can be checked line by line. */
export function describeOpenWork(work: OpenWork): string {
	return [howToAnswer, '', ...openWorkBlock(work)].join('\n');
}

/** One scope's open work: its count and the company it was counted at, where it was counted, and every item. */
export function openWorkBlock(work: OpenWork): string[] {
	const count = openWorkCountOf(work);
	const atCompany = work.organisation === null ? '' : ` at ${organisationName(work)}`;
	return [
		`# ${whoHas(work)} ${countOf(count.total, 'open item')}${atCompany}`,
		scopeLine(work),
		...countLines(count, work.isCaller),
		...breakdowns(count),
		...listedWork(work)
	];
}

export function whoHas(work: OpenWork): string {
	return work.isCaller ? 'You have' : `${work.name} has`;
}

export function openWorkCountOf(work: OpenWork): OpenWorkCount {
	const { assigned, followUps, named, questions, todos } = work;
	const askKinds = questions.map((question) => question.askKind);
	return countOpenWork({ assigned, followUps, named, askKinds, todoCount: todos.length });
}

function scopeLine(work: OpenWork): string {
	const projects = countOf(work.projectCount, 'project');
	const ofCompany = work.organisation === null ? '' : ` of ${organisationName(work)}`;
	if (work.isCaller) return `Counted across every project${ofCompany} you are on (${projects}).`;
	return `Counted across the ${projects}${ofCompany} you can see; work of theirs on projects you are not on is not counted.`;
}

function organisationName(work: OpenWork): string {
	const { organisation } = work;
	return organisation?.name ?? '';
}

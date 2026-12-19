import { accountNameLookup } from '$lib/data/accountNames';
import { boardLineKinds, boardStandings, unworkedBoardStandings, type BoardLine, type BoardStanding } from '$lib/data/boardStanding';
import { countOf } from '$lib/data/countOf';
import { ideasPath } from '$lib/data/ideas/ideasPage';
import { onHoldProjectStatus, projectStatusLabels, type ProjectStatus } from '$lib/data/projectStatus';
import type { Account } from '$lib/server/accounts/accountRecord';
import type { Idea } from '$lib/data/ideas/idea';
import type { Project } from '$lib/server/projects/projectRecord';
import type { ProjectState } from '$lib/server/projects/projectState';

/** Everything the board reads of one project: the project, its company, whether it waits as an idea, and how it stands. */
export type ProjectOnBoard = {
	project: Project;
	companyName: string;
	isHeldAsIdea: boolean;
	state: ProjectState;
	openTaskCount: number;
	people: Account[];
};

const finishedStatuses: readonly ProjectStatus[] = ['complete', 'closed'];

/** One project's line: an idea, done, on hold or its verdict, who it waits on, what comes next, and a finished project still holding open work. */
export function boardLineOfProject(onBoard: ProjectOnBoard): BoardLine {
	const { project } = onBoard;
	const { nextStep } = onBoard.state;
	const standing = standingOf(onBoard);
	const isWorked = !unworkedBoardStandings.includes(standing);
	return {
		kind: boardLineKinds.project,
		id: project.id,
		name: project.name,
		companyName: onBoard.companyName,
		standing,
		waitsOn: waitsOnOf(onBoard),
		nextStep: isWorked ? (nextStep?.title ?? '') : '',
		warning: warningOf(onBoard, standing),
		href: `/projects/${project.id}`
	};
}

/** An idea the person had that was never a project: kept on the board so it does not drop out of sight. */
export function boardLineOfIdea(idea: Idea): BoardLine {
	return {
		kind: boardLineKinds.idea,
		id: idea.id,
		name: idea.summary,
		companyName: '',
		standing: boardStandings.idea,
		waitsOn: '',
		nextStep: '',
		warning: '',
		href: ideasPath
	};
}

function standingOf({ project, state, isHeldAsIdea }: ProjectOnBoard): BoardStanding {
	if (isHeldAsIdea) return boardStandings.idea;
	if (finishedStatuses.includes(project.status)) return boardStandings.done;
	if (project.status === onHoldProjectStatus) return boardStandings.onHold;
	return state.verdict;
}

function waitsOnOf({ state, people }: ProjectOnBoard): string {
	const nameOf = accountNameLookup(people);
	const waits = state.blocking.map(({ accountId, taskIds }) => `${nameOf(accountId)} (${countOf(taskIds.length, 'task')})`);
	return waits.join(', ');
}

function warningOf({ project, openTaskCount }: ProjectOnBoard, standing: BoardStanding): string {
	const isFinishedWithOpenWork = standing === boardStandings.done && openTaskCount > 0;
	if (!isFinishedWithOpenWork) return '';
	return `${projectStatusLabels[project.status]}, but ${countOf(openTaskCount, 'task')} still open`;
}

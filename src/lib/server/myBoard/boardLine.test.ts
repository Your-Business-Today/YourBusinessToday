import { describe, expect, it } from 'vitest';
import { boardLineOfIdea, boardLineOfProject, type ProjectOnBoard } from './boardLine';
import { inBoardOrder } from '$lib/data/boardStanding';
import type { Account } from '$lib/server/accounts/accountRecord';
import type { Idea } from '$lib/data/ideas/idea';
import type { Project } from '$lib/server/projects/projectRecord';
import type { ProjectState } from '$lib/server/projects/projectState';

const quietState: ProjectState = { verdict: 'stalled', openBugs: [], blocking: [], goals: [], mergedThisWeekCount: 0, bugsFixedThisWeekCount: 0, nextStep: null };
const waitingState: ProjectState = {
	...quietState,
	verdict: 'waitingOnPeople',
	blocking: [{ accountId: 'jeremy', taskIds: ['terms', 'cards'], oldestSince: '2026-12-01T09:00:00Z' }],
	nextStep: { projectId: 'portal', taskId: 'logo', title: 'Add the logo', isBug: false }
};
const jeremy = { id: 'jeremy', name: 'Jeremy Hale' } as Account;

const onBoard = (status: Project['status'], fields: Partial<ProjectOnBoard> = {}): ProjectOnBoard => ({
	project: { id: 'portal', name: 'Harbour Lane Portal', status } as Project,
	companyName: 'Harbour Lane',
	isHeldAsIdea: false,
	state: waitingState,
	openTaskCount: 0,
	people: [jeremy],
	...fields
});

describe('a line on a person’s board', () => {
	it('gives a project being worked its verdict, who it waits on and the next step', () => {
		expect(boardLineOfProject(onBoard('building'))).toMatchObject({
			standing: 'waitingOnPeople',
			waitsOn: 'Jeremy Hale (2 tasks)',
			nextStep: 'Add the logo',
			warning: '',
			href: '/projects/portal'
		});
	});

	it('keeps a finished project with a tick, and flags one closed with tasks still open', () => {
		expect(boardLineOfProject(onBoard('complete'))).toMatchObject({ standing: 'done', nextStep: '', warning: '' });
		expect(boardLineOfProject(onBoard('closed', { openTaskCount: 3 }))).toMatchObject({ standing: 'done', warning: 'Closed, but 3 tasks still open' });
	});

	it('shows a project on hold, and one moved to Ideas as an idea', () => {
		expect(boardLineOfProject(onBoard('on_hold')).standing).toBe('onHold');
		expect(boardLineOfProject(onBoard('on_hold', { isHeldAsIdea: true })).standing).toBe('idea');
	});

	it('keeps an idea that was never a project, marked Idea', () => {
		const idea = { id: 'golf', summary: 'A golf game, tee to flag' } as Idea;
		expect(boardLineOfIdea(idea)).toMatchObject({ kind: 'idea', name: 'A golf game, tee to flag', standing: 'idea', href: '/ideas' });
	});

	it('puts what most needs a look first', () => {
		const lines = [boardLineOfProject(onBoard('complete')), boardLineOfProject(onBoard('building', { state: quietState }))];
		expect(inBoardOrder(lines).map((line) => line.standing)).toEqual(['stalled', 'done']);
	});
});

import { describe, expect, it } from 'vitest';
import { describeMyBoard } from './describeMyBoard';
import type { BoardLine } from '$lib/data/boardStanding';

const portal: BoardLine = {
	kind: 'project', id: 'portal', name: 'Harbour Lane Portal', companyName: 'Harbour Lane', standing: 'waitingOnPeople',
	waitsOn: 'Jeremy Hale (2 tasks)', nextStep: 'Add the logo', warning: '', href: '/projects/portal'
};
const shop: BoardLine = { ...portal, id: 'shop', name: 'Swap Shop', companyName: '', standing: 'done', waitsOn: '', nextStep: '', warning: 'Closed, but one task still open' };
const golf: BoardLine = { ...shop, kind: 'idea', id: 'golf', name: 'Golf game', standing: 'idea', warning: '', href: '/ideas' };

describe('read_my_board', () => {
	it('gives one line a project or idea, with what it waits on, the next step and what is wrong', () => {
		expect(describeMyBoard([portal, golf, shop]).split('\n')).toEqual([
			'# Your board: 2 projects, one idea not yet a project',
			'- Harbour Lane Portal (Harbour Lane): Waiting on people; waits on Jeremy Hale (2 tasks); next: "Add the logo" (project id: portal)',
			'- Golf game: Idea (idea id: golf)',
			'- Swap Shop: ✓ Done; ⚠ Closed, but one task still open (project id: shop)'
		]);
	});

	it('says so when the board is empty', () => {
		expect(describeMyBoard([])).toContain('Your board is empty');
	});
});

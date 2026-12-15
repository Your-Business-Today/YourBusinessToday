import { describe, expect, it, vi } from 'vitest';
import { workingDoctrine } from './workingDoctrine';
import { todoWriteActions } from './actions/todoWriteActions';
import { taskWriteActions } from './actions/taskWriteActions';
import { dayToDayDataRule } from './ownerDoctrine';

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));

function guidanceOf(actions: { name: string; guidance?: string }[], name: string): string {
	const action = actions.find((candidate) => candidate.name === name);
	return action?.guidance ?? '';
}

describe('the owner’s standing rules in the working doctrine', () => {
	it('keeps day-to-day data and small company jobs on the doer’s own to-do list', () => {
		expect(workingDoctrine).toContain(dayToDayDataRule);
		expect(guidanceOf(todoWriteActions, 'add_todo')).toContain(dayToDayDataRule);
		expect(guidanceOf(taskWriteActions, 'create_task')).toContain(dayToDayDataRule);
	});

	it('sends a job that runs a product to the product’s own to-do list, never a YBT board', () => {
		expect(dayToDayDataRule).toContain('goes on that product’s own to-do list or task system');
		expect(dayToDayDataRule).toContain('never on a YBT project board');
		expect(dayToDayDataRule).toContain('copied into the product in full first');
		expect(guidanceOf(taskWriteActions, 'create_task')).toContain('a job a person does to set the project up');
	});

	it('starts what a Claude can do, generates in the asker’s Claude and keeps setup off one account', () => {
		expect(workingDoctrine).toContain('Never ask whether what is done is enough');
		expect(workingDoctrine).toContain('without asking, and say what went');
		expect(workingDoctrine).toContain('Never run that work on GitHub');
		expect(workingDoctrine).toContain('A status summary leaves out done work');
		expect(workingDoctrine).toContain('never in one Claude account');
	});

	it('keeps a reply to what was asked and what waits on a person to what a read shows', () => {
		expect(workingDoctrine).toContain('Answer what was asked, then stop');
		expect(workingDoctrine).toContain('Never close with a list of what else is open');
		expect(workingDoctrine).toContain('only when a read made in this session says so');
		expect(workingDoctrine).toContain('say what is open and what needs the person, within what they asked about');
		expect(workingDoctrine).toContain('what is still left of this task');
	});

	it('gets round a blocked route itself and never asks whether to do what a Claude can do', () => {
		expect(workingDoctrine).toContain('A blocked route is Claude’s to get round');
		expect(workingDoctrine).toContain('never to refresh or reconnect a connector on a guess');
		expect(workingDoctrine).toContain('Never ask whether to do what a Claude can do');
		expect(workingDoctrine).toContain('A brief handed to another Claude holds what its work needs and nothing else');
	});

	it('raises a fault found outside the task as its own FIX and leaves the rest unsaid', () => {
		expect(workingDoctrine).toContain('a fault is raised at once as its own FIX');
		expect(guidanceOf(taskWriteActions, 'create_task')).toContain('a fault noticed outside the task is raised at once as its own FIX');
	});

	it('reads one task, not the inbox, in a session started for a named task', () => {
		expect(workingDoctrine).toContain('A session started for one named task reads that task alone');
	});

	it('says territory, never patch', () => {
		expect(workingDoctrine).toContain('a territory, never a patch');
	});
});

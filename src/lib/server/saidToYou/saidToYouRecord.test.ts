import { describe, expect, it } from 'vitest';
import { parseSaidLine, saidToYouBySubject } from './saidToYouRecord';

const row = (fields: Record<string, unknown>) => ({
	id: 'm1',
	reason: 'addressed',
	goal_id: null,
	task_id: 'pre-onboarding',
	subject_title: "A new client's pre-onboarding answers build a checked first brain",
	task_status: 'done',
	project_id: 'ybt',
	project_name: 'YourBusinessToday',
	author_account_id: 'james',
	body: 'Nigel, James’s answers to your two questions: yes to the 12 tap cards.',
	created_at: '2026-12-17T01:51:41Z',
	...fields
});

describe('what was said to a person, gathered by goal or task', () => {
	it('keeps the 17 Dec answer on a build task that the thread said nobody was waiting on', () => {
		const line = parseSaidLine(row({}));
		expect(line).toMatchObject({ reason: 'addressed', subjectKind: 'task', subjectId: 'pre-onboarding', taskStatus: 'done' });
		const [said] = saidToYouBySubject([line!]);
		expect(said).toMatchObject({ latestId: 'm1', count: 1, body: row({}).body });
	});

	it('shows the newest word on each goal or task, under the weightiest reason, and counts the rest', () => {
		const lines = [
			row({ id: 'early-answer', reason: 'answer', created_at: '2026-12-16T09:00:00Z' }),
			row({ id: 'later-greeting', body: 'Nigel, closed: all three parts are done.', created_at: '2026-12-18T00:49:14Z' }),
			row({ id: 'on-goal', task_id: null, goal_id: 'brain-goal', task_status: null, created_at: '2026-12-17T10:00:00Z' })
		].map((said) => parseSaidLine(said)!);
		const gathered = saidToYouBySubject(lines);
		expect(gathered.map((said) => [said.subjectId, said.latestId, said.reason, said.count])).toEqual([
			['pre-onboarding', 'later-greeting', 'answer', 2],
			['brain-goal', 'on-goal', 'addressed', 1]
		]);
		expect(gathered[1]).toMatchObject({ subjectKind: 'goal', taskStatus: null });
	});

	it('reads a task given to the person, and leaves out a row of no known reason', () => {
		expect(parseSaidLine(row({ reason: 'given', body: '' }))).toMatchObject({ reason: 'given', body: '' });
		expect(parseSaidLine(row({ reason: 'gossip' }))).toBeNull();
	});
});

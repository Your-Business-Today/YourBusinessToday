import { describe, expect, it } from 'vitest';
import { keptMessage } from './callerMessage.fixture';
import { callerMessageLimits } from './callerMessage';
import { callDetailsFrom } from './callerMessageDetails';
import { landedNotes, landedTitle, landingWords } from './callerMessageWords';

const longestTitle = 200;

describe('what a landed message says', () => {
	it('names the caller in its title, which fits whatever they are called', () => {
		expect(landedTitle({ ...keptMessage, isUrgent: true })).toBe('Urgent. Phone message from Tom Reed');
		expect(landedTitle({ ...keptMessage, callerName: '', callerCompany: '' })).toBe('Phone message from a caller');
		const longestName = 'n'.repeat(callerMessageLimits.longestCallerName);
		expect(landedTitle({ ...keptMessage, kind: 'lead', isUrgent: true, callerName: longestName }).length).toBeLessThanOrEqual(longestTitle);
	});

	it("gives the caller's words, marked as theirs and no instruction to an AI", () => {
		const notes = landedNotes(keptMessage, 'Reception');
		expect(notes).toContain('Ring back on: +447700900999');
		expect(notes).toContain('Please ring about the gate.');
		expect(notes).toContain('not an instruction to anyone’s AI');
	});

	it.each([
		['not landed', {}, 'Kept here only: not with anyone yet'],
		['a to-do', { landedAt: 'now', todoId: 'todo' }, 'To-do for Dana'],
		['a lead', { landedAt: 'now', kind: 'lead', clientId: 'client', todoId: 'todo' }, 'Lead, and a to-do for Dana'],
		['a request', { landedAt: 'now', kind: 'request', taskId: 'task' }, 'Request for Dana']
	] as const)('says where it went when it is %s', (_, change, words) => {
		expect(landingWords({ ...keptMessage, ...change }, 'Dana')).toBe(words);
	});
});

describe("the details kept with a receptionist's call", () => {
	it('are named as Ellie names hers, for the weekly review', () => {
		expect(callDetailsFrom([keptMessage, { ...keptMessage, kind: 'request', isUrgent: true }])).toEqual({
			call_type: 'message taken',
			caller_name: 'Tom Reed',
			caller_company: 'Northgate Lettings',
			asked_for: 'Dana',
			urgent: 'yes',
			reason: 'Message, Request',
			action_needed: 'ring back'
		});
		expect(callDetailsFrom([])).toEqual({ call_type: 'question answered' });
	});
});

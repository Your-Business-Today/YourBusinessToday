import { describe, expect, it } from 'vitest';
import type { CallOut } from './callOut';
import { callOutMoveRefusal, callOutRefusals, validateCallOutMove, type CallOutStep } from './callOutMove';

const ended = '2026-12-24T10:00:00Z';

function callOutWith(standing: Partial<CallOut>): CallOut {
	return { acceptedBy: null, finishedAt: null, cancelledAt: null, ...standing } as CallOut;
}

describe('the step an engineer gives', () => {
	it.each([
		['accept', { step: 'accept' }, { step: 'accept', hasComplaint: false }],
		['finish with a complaint, as the page ticks it', { step: 'finish', hasComplaint: 'on' }, { step: 'finish', hasComplaint: true }],
		['finish with none, as the connector says it', { step: 'finish', hasComplaint: 'false' }, { step: 'finish', hasComplaint: false }],
		['a step nobody knows', { step: 'pause' }, callOutRefusals.stepNotKnown],
		['no step', {}, callOutRefusals.stepNotKnown],
		['a complaint that is not yes or no', { step: 'finish', hasComplaint: 'maybe' }, callOutRefusals.hasComplaintNotYesOrNo]
	])('is read: %s', (_, given, move) => {
		expect(validateCallOutMove(given)).toEqual(move);
	});
});

describe('what John Reed may do with a call-out', () => {
	const rows: [string, Partial<CallOut>, CallOutStep, string | null][] = [
		['accept one nobody has', {}, 'accept', null],
		['take over one Sam Cole accepted', { acceptedBy: 'Sam Cole' }, 'accept', null],
		['accept his own twice', { acceptedBy: 'John Reed' }, 'accept', callOutRefusals.alreadyYours],
		['finish his own', { acceptedBy: 'John Reed' }, 'finish', null],
		['finish one nobody has', {}, 'finish', callOutRefusals.finishNeedsAcceptance],
		["finish Sam Cole's", { acceptedBy: 'Sam Cole' }, 'finish', callOutRefusals.finishNeedsAcceptance],
		['cancel one nobody has', {}, 'cancel', null],
		['cancel one Sam Cole accepted', { acceptedBy: 'Sam Cole' }, 'cancel', null],
		['accept a cancelled one', { cancelledAt: ended }, 'accept', callOutRefusals.alreadyEnded],
		['cancel a finished one', { acceptedBy: 'John Reed', finishedAt: ended }, 'cancel', callOutRefusals.alreadyEnded]
	];
	it.each(rows)('%s', (_, standing, step, refusal) => {
		expect(callOutMoveRefusal(callOutWith(standing), step, 'John Reed')).toBe(refusal);
	});
});

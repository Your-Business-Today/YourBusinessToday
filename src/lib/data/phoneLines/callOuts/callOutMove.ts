import { CallOutStandings, standingOf, type CallOut } from './callOut';

/** What an engineer does with a call-out from their link. */
export const CallOutSteps = { accept: 'accept', finish: 'finish', cancel: 'cancel' } as const;

export type CallOutStep = (typeof CallOutSteps)[keyof typeof CallOutSteps];

export const callOutSteps: CallOutStep[] = Object.values(CallOutSteps);

export const callOutMoveFields = { step: 'step', hasComplaint: 'hasComplaint' } as const;

/** A step to take, and on finishing, whether the caller has a complaint, so that no review is asked for. */
export type CallOutMove = { step: CallOutStep; hasComplaint: boolean };

export const callOutRefusals = {
	stepNotKnown: 'The step must be accept, finish or cancel.',
	hasComplaintNotYesOrNo: 'Whether the caller has a complaint must be true or false.',
	alreadyEnded: 'This call-out has already ended, so nothing was changed.',
	alreadyYours: 'You have already accepted this call-out.',
	finishNeedsAcceptance: 'Only the engineer who accepted a call-out can finish it. Accept it first.',
	movedMeanwhile: 'Someone else changed this call-out just now. Look at where it stands, then try again.'
} as const;

const yesOrNo: Record<string, boolean> = { '': false, false: false, true: true, on: true };

/** The step given, checked, or the sentence saying what does not fit. */
export function validateCallOutMove(given: Record<string, string>): CallOutMove | string {
	const step = callOutSteps.find((known) => known === given[callOutMoveFields.step]);
	if (step === undefined) return callOutRefusals.stepNotKnown;
	const hasComplaint = yesOrNo[given[callOutMoveFields.hasComplaint] ?? ''];
	if (hasComplaint === undefined) return callOutRefusals.hasComplaintNotYesOrNo;
	return { step, hasComplaint };
}

/** Why an engineer cannot take the step on the call-out as it stands, or null when they can. */
export function callOutMoveRefusal(callOut: CallOut, step: CallOutStep, engineerName: string): string | null {
	const standing = standingOf(callOut);
	const hasEnded = standing === CallOutStandings.finished || standing === CallOutStandings.cancelled;
	if (hasEnded) return callOutRefusals.alreadyEnded;
	const isTheirs = callOut.acceptedBy === engineerName;
	if (step === CallOutSteps.accept && isTheirs) return callOutRefusals.alreadyYours;
	if (step === CallOutSteps.finish && !isTheirs) return callOutRefusals.finishNeedsAcceptance;
	return null;
}

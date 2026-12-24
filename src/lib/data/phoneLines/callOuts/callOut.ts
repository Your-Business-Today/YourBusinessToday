/** Where a call-out stands: nobody has it yet, an engineer has accepted it, or it ended one way or the other. */
export const CallOutStandings = { waiting: 'waiting', accepted: 'accepted', finished: 'finished', cancelled: 'cancelled' } as const;

export type CallOutStanding = (typeof CallOutStandings)[keyof typeof CallOutStandings];

/** A call-out the voice agent took, as the engineers' page and the connector read it. The message and number are blank once no longer kept. */
export type CallOut = {
	id: string;
	phoneLineId: string;
	agentCallId: string;
	lineNumber: string;
	companyName: string;
	message: string;
	callerNumber: string | null;
	takenAt: string;
	acceptedBy: string | null;
	finishedAt: string | null;
	cancelledAt: string | null;
};

/** An engineer texted about a call-out, with the token of the link that is theirs alone. */
export type CallOutEngineer = { token: string; name: string; number: string };

export function standingOf(callOut: Pick<CallOut, 'acceptedBy' | 'finishedAt' | 'cancelledAt'>): CallOutStanding {
	if (callOut.cancelledAt !== null) return CallOutStandings.cancelled;
	if (callOut.finishedAt !== null) return CallOutStandings.finished;
	return callOut.acceptedBy === null ? CallOutStandings.waiting : CallOutStandings.accepted;
}

/** Where a call-out stands, as a sentence for the engineers. */
export function standingWords(callOut: CallOut): string {
	const sentences: Record<CallOutStanding, string> = {
		[CallOutStandings.waiting]: 'Nobody has accepted this call-out yet.',
		[CallOutStandings.accepted]: `${callOut.acceptedBy} has accepted this call-out.`,
		[CallOutStandings.finished]: `${callOut.acceptedBy} finished this call-out.`,
		[CallOutStandings.cancelled]: 'This call-out was cancelled.'
	};
	return sentences[standingOf(callOut)];
}

export const callOutPagePath = '/call-outs/';

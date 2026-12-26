import type { CallerMessageKind } from './callerMessage';

/** A caller's message as the people on the company read it: who rang, who for, their words, where it landed, and the kept call it was taken on. */
export type CompanyMessage = {
	id: string;
	takenAt: string;
	lineCode: string;
	kind: CallerMessageKind;
	who: string;
	askedFor: string;
	callbackNumber: string;
	message: string;
	isUrgent: boolean;
	landing: string;
	keptCallId: string | null;
};

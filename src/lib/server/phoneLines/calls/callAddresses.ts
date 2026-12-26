import type { ReceptionistDoors } from '$lib/data/phoneLines/receptionist/receptionistTools';

/** The doors the phone network knocks on as a call goes, under /api/phone-lines/calls/<step>. */
export const CallSteps = {
	incoming: 'incoming',
	screening: 'screening',
	answered: 'answered',
	afterRinging: 'after-ringing',
	passingEnded: 'passing-ended',
	voicemailLeft: 'voicemail-left'
} as const;

export type CallStep = (typeof CallSteps)[keyof typeof CallSteps];

export const lineCodeParameter = 'line';

/** The full address of a call step on this site, naming the line where the step needs it. */
export function callStepAddress(origin: string, step: CallStep, lineCode?: string): string {
	const address = new URL(`/api/phone-lines/calls/${step}`, origin);
	if (lineCode !== undefined) address.searchParams.set(lineCodeParameter, lineCode);
	return address.href;
}

/** Where a line's receptionist looks a caller's question up, leaves a caller's message and asks for a caller to be put through. */
export function receptionistDoorsOn(origin: string, lineId: string): ReceptionistDoors {
	const addressOf = (door: string) => new URL(`/api/phone-lines/receptionist/${door}/${lineId}`, origin).href;
	return { search: addressOf('search'), message: addressOf('message'), putThrough: addressOf('put-through') };
}

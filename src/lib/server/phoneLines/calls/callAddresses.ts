/** The doors the phone network knocks on as a call goes, under /api/phone-lines/calls/<step>. */
export const CallSteps = {
	incoming: 'incoming',
	screening: 'screening',
	answered: 'answered',
	afterRinging: 'after-ringing',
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

/** Where a line's receptionist looks a caller's question up on this site. */
export function receptionistSearchAddress(origin: string, lineId: string): string {
	return new URL(`/api/phone-lines/receptionist/search/${lineId}`, origin).href;
}

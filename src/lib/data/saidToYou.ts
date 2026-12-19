/**
 * What has been said to a person and waits for them to see it: an answer after their own ask, a message
 * that opens with their name, or a task someone gave them. It stays until they speak on that goal or
 * task, or mark it seen, so nothing said to them goes quiet because the thread says nobody is waiting.
 * Finished work is left out, as the bell leaves it out: a done task, and a goal that is met or dropped.
 */
export type SaidToYouReason = 'answer' | 'addressed' | 'given';

export const saidToYouReasons = { answer: 'answer', addressed: 'addressed', given: 'given' } as const;

export const saidToYouReasonLabels: Record<SaidToYouReason, string> = {
	answer: 'An answer to your ask',
	addressed: 'Said to you by name',
	given: 'A task given to you'
};

/** How far back what was said is read: older words were said before anyone kept this list. */
export const saidToYouLookBackDays = 14;

export const saidToYouHeading = 'Said to you, not seen yet';

export const nothingSaidToYou = 'Nothing said to you is waiting to be seen.';

export function parseSaidToYouReason(value: unknown): SaidToYouReason | null {
	return Object.values(saidToYouReasons).find((reason) => reason === value) ?? null;
}

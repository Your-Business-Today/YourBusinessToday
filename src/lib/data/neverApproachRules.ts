/** Why someone must never be approached: they asked us to delete what we held, or they said no. */
export type NeverApproachReason = 'asked_to_be_forgotten' | 'said_no';

export const neverApproachReasons: NeverApproachReason[] = ['asked_to_be_forgotten', 'said_no'];

export const neverApproachReasonLabels: Record<NeverApproachReason, string> = {
	asked_to_be_forgotten: 'asked us to delete what we held about them',
	said_no: 'said no to an approach'
};

export function parseNeverApproachReason(value: unknown): NeverApproachReason | null {
	return neverApproachReasons.find((reason) => reason === value) ?? null;
}

export const neverApproachReasonRefusal = `The reason is one of ${neverApproachReasons.join(', ')}.`;

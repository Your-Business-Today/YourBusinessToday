import { checkRequiredWords } from '$lib/data/fieldChecks';
import { documentSigningLimits as limits } from '$lib/data/documentSigningRules';

/** What a signer gives as they sign: the name they sign with, their position and who they sign for. */
export type SignatureGiven = { signedName: string; signedPosition: string; signingFor: string };

export const signedNameRefusal = `your name is what you sign with: required, at most ${limits.longestSignedName} characters`;
export const signedPositionRefusal = `your position, such as Director: required, at most ${limits.longestSignedPosition} characters`;
export const signingForRefusal = `who you sign for, a company or yourself: required, at most ${limits.longestSigningFor} characters`;
export const declineReasonRefusal = `why you decline: required, at most ${limits.longestDeclineReason} characters`;
export const consentRefusal = 'tick that you agree to sign electronically, and that your typed name is your signature';
export const authorityRefusal = 'tick that you are authorised to sign for who you named';

const ticked = 'on';

/** A signature as the signer gave it, checked against its columns, or the refusal of the first part that does not fit. */
export function validateSignatureGiven(input: Record<string, unknown>): SignatureGiven | string {
	const signedName = checkRequiredWords(input.signedName, limits.longestSignedName, signedNameRefusal);
	if ('refusal' in signedName) return signedName.refusal;
	const signedPosition = checkRequiredWords(input.signedPosition, limits.longestSignedPosition, signedPositionRefusal);
	if ('refusal' in signedPosition) return signedPosition.refusal;
	const signingFor = checkRequiredWords(input.signingFor, limits.longestSigningFor, signingForRefusal);
	if ('refusal' in signingFor) return signingFor.refusal;
	if (input.agreesToSignElectronically !== ticked) return consentRefusal;
	if (input.isAuthorised !== ticked) return authorityRefusal;
	return { signedName: signedName.value, signedPosition: signedPosition.value, signingFor: signingFor.value };
}

/** A decline's reason checked against its column, or the refusal. */
export function validateDeclineReason(value: unknown): { reason: string } | string {
	const reason = checkRequiredWords(value, limits.longestDeclineReason, declineReasonRefusal);
	if ('refusal' in reason) return reason.refusal;
	return { reason: reason.value };
}

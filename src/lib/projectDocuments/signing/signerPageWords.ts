import { signerStandings, type RequestStanding, type SignerStanding } from './signingStanding';

const endedRequestWords: Partial<Record<RequestStanding, string>> = {
	withdrawn: 'The sender has withdrawn this request, so it can no longer be signed.',
	expired: 'This link has expired, so the document can no longer be signed here. Ask the sender for a new one.',
	declined: 'Someone asked to sign has declined, so this request has ended.',
	completed: 'Everyone has signed this document.'
};

const answeredWords: Partial<Record<SignerStanding, string>> = {
	signed: 'You have signed this document.',
	declined: 'You declined to sign this document.'
};

/** What a signer's page tells them about where the request stands, or null when they can go on and sign. */
export function signerPageNotice(requestStanding: RequestStanding, signerStanding: SignerStanding): string | null {
	const answered = answeredWords[signerStanding];
	if (answered !== undefined) return answered;
	const ended = endedRequestWords[requestStanding];
	if (ended !== undefined) return ended;
	if (signerStanding === signerStandings.waitingTurn) return 'Someone before you in the order still has to sign. You will be emailed when it is your turn.';
	return null;
}

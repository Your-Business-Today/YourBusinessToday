import { describe, expect, it } from 'vitest';
import { isSignersTurn, requestStandingOf, signerStandingOf, signersAtTheirTurn } from './signingStanding';
import { signingOrders, type SigningOrder } from '$lib/data/documentSigningRules';
import type { DocumentSigner, DocumentSigningRequest } from './documentSigning';

const today = '2026-12-12';
const moment = '2026-12-12T10:00:00Z';

function signer(position: number, changes: Partial<DocumentSigner> = {}): DocumentSigner {
	const blank = { invitedAt: null, lastRemindedAt: null, reminderCount: 0, openedAt: null, signedAt: null, declinedAt: null, declineReason: null, evidence: null };
	return { id: `signer-${position}`, requestId: 'request', position, name: `Signer ${position}`, email: `s${position}@example.com`, ...blank, ...changes };
}

function request(signingOrder: SigningOrder, signers: DocumentSigner[], changes: Partial<DocumentSigningRequest> = {}): DocumentSigningRequest {
	const sent = { versionNumber: 1, message: null, expiresOn: '2026-12-31', sentBy: null, sentAt: moment, withdrawnAt: null, completedAt: null, signedVersionNumber: null };
	return { id: 'request', documentId: 'document', signingOrder, signers, ...sent, ...changes };
}

describe('where a request to sign stands', () => {
	it('is open until everyone signs, then completed', () => {
		expect(requestStandingOf(request(signingOrders.allAtOnce, [signer(1), signer(2, { signedAt: moment })]), today)).toBe('open');
		expect(requestStandingOf(request(signingOrders.allAtOnce, [signer(1, { signedAt: moment })]), today)).toBe('completed');
	});

	it('ends when withdrawn, declined or past its last day, withdrawal first', () => {
		const declined = signer(1, { declinedAt: moment, declineReason: 'No' });
		expect(requestStandingOf(request(signingOrders.allAtOnce, [declined], { withdrawnAt: moment }), today)).toBe('withdrawn');
		expect(requestStandingOf(request(signingOrders.allAtOnce, [declined]), today)).toBe('declined');
		expect(requestStandingOf(request(signingOrders.allAtOnce, [signer(1)], { expiresOn: '2026-12-11' }), today)).toBe('expired');
		expect(requestStandingOf(request(signingOrders.allAtOnce, [signer(1)], { expiresOn: today }), today)).toBe('open');
	});
});

describe('whose turn it is', () => {
	it('is everyone at once, or the first not yet signed in order', () => {
		const signers = [signer(1, { signedAt: moment }), signer(2), signer(3)];
		expect(signersAtTheirTurn(request(signingOrders.allAtOnce, signers), today).map(({ position }) => position)).toEqual([2, 3]);
		expect(signersAtTheirTurn(request(signingOrders.inOrder, signers), today).map(({ position }) => position)).toEqual([2]);
	});

	it('is nobody once the request has ended', () => {
		const withdrawn = request(signingOrders.allAtOnce, [signer(1)], { withdrawnAt: moment });
		expect(isSignersTurn(withdrawn, signer(1), today)).toBe(false);
	});

	it('names a signer waiting, not yet sent, sent, opened, signed or declined', () => {
		const waiting = request(signingOrders.inOrder, [signer(1, { invitedAt: moment }), signer(2)]);
		expect(signerStandingOf(waiting, waiting.signers[1], today)).toBe('waiting_turn');
		expect(signerStandingOf(waiting, waiting.signers[0], today)).toBe('not_answered');
		expect(signerStandingOf(waiting, signer(1), today)).toBe('not_sent');
		expect(signerStandingOf(waiting, signer(1, { invitedAt: moment, openedAt: moment }), today)).toBe('opened');
		expect(signerStandingOf(waiting, signer(1, { signedAt: moment }), today)).toBe('signed');
	});
});

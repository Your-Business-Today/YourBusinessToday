import { PDFDocument } from 'pdf-lib';
import { describe, expect, it } from 'vitest';
import { drawSignedCopy } from './drawSignedCopy';
import { fingerprintOf } from './versionBytes';
import type { DocumentSigner } from '$lib/projectDocuments/signing/documentSigning';
import type { SigningCertificate } from '$lib/projectDocuments/signing/signingCertificate';

const moment = '2026-12-12T10:00:00Z';
const fingerprint = fingerprintOf(new TextEncoder().encode('# Terms'));

const signer: DocumentSigner = {
	id: 'signer',
	requestId: 'request',
	position: 1,
	name: 'Jane Doe',
	email: 'jane@example.com',
	invitedAt: moment,
	lastRemindedAt: null,
	reminderCount: 0,
	openedAt: moment,
	signedAt: moment,
	declinedAt: null,
	declineReason: null,
	evidence: {
		signedName: 'Jane Doe',
		signedPosition: 'Director',
		signingFor: 'Acme Ltd',
		agreedToSignElectronicallyAt: moment,
		answeredFromAddress: '203.0.113.7',
		answeredInBrowser: 'Mozilla/5.0',
		signedFingerprint: fingerprint
	}
};

const certificate: SigningCertificate = {
	documentTitle: 'Terms',
	ownerName: 'Your Business Today',
	versionNumber: 2,
	versionFingerprint: fingerprint,
	senderName: 'James',
	sentAt: moment,
	completedAt: moment,
	signers: [signer]
};

describe('drawSignedCopy', () => {
	it('fingerprints bytes as SHA-256 in hex', () => {
		expect(fingerprint).toMatch(/^[0-9a-f]{64}$/);
	});

	it('draws a written version with its certificate', async () => {
		const bytes = await drawSignedCopy({ bytes: new Uint8Array(), markdown: '# Terms\n\nWe agree.', mimeType: 'text/markdown' }, certificate);
		const pdf = await PDFDocument.load(bytes);
		expect(pdf.getPageCount()).toBeGreaterThanOrEqual(1);
	});

	it('puts the certificate after the pages of an uploaded PDF', async () => {
		const original = await PDFDocument.create();
		original.addPage();
		original.addPage();
		const bytes = await drawSignedCopy({ bytes: await original.save(), markdown: null, mimeType: 'application/pdf' }, certificate);
		const pdf = await PDFDocument.load(bytes);
		expect(pdf.getPageCount()).toBeGreaterThan(2);
	});

	it('gives the certificate alone for a file it cannot add pages to', async () => {
		const bytes = await drawSignedCopy({ bytes: new Uint8Array([1, 2]), markdown: null, mimeType: 'application/msword' }, certificate);
		const pdf = await PDFDocument.load(bytes);
		expect(pdf.getPageCount()).toBeGreaterThanOrEqual(1);
	});
});

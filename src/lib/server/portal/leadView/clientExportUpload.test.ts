import { beforeEach, describe, expect, it, vi } from 'vitest';
import { byteCountRefusal, filenameRefusal } from '$lib/data/businessBrainFileRules';
import { clientExportRefusals } from '$lib/data/clientExport/clientExportWords';
import { grantClientExportUpload, recordClientExportUpload } from './clientExportUpload';

const acmeId = '11111111-1111-4111-8111-111111111111';
const organisationId = '22222222-2222-4222-8222-222222222222';
const fileId = '33333333-3333-4333-8333-333333333333';
const sender = { clientId: acmeId, accountId: 'contact-1' };
const writeUp = { filename: 'how-we-work.docx', mimeType: 'application/msword', byteCount: 48_000 };
const granted = { fileId, uploadUrl: 'https://storage.example/upload', expiresAt: '2026-12-15T16:00:00Z' };

const { home, files } = vi.hoisted(() => ({
	home: { organisationId: null as string | null, termsHold: null as string | null },
	files: { granting: vi.fn(), sent: null as unknown, recording: vi.fn() }
}));

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('$lib/server/onboarding/findOrganisationOfClient', () => ({ findOrganisationOfClient: async () => home.organisationId }));
vi.mock('$lib/server/leadFirstTerms/firstTermsHold', () => ({ refusalUntilFirstTermsAccepted: async () => home.termsHold }));
vi.mock('$lib/server/businessBrain/grantBusinessBrainFileUpload', () => ({ grantBusinessBrainFileUpload: files.granting }));
vi.mock('$lib/server/businessBrain/findBusinessBrainFiles', () => ({ findSentFile: async () => files.sent }));
vi.mock('$lib/server/businessBrain/recordBusinessBrainFile', () => ({
	businessBrainFileRecordings: { recorded: 'recorded', notArrived: 'not_arrived', lapsed: 'lapsed', alreadyRecorded: 'already_recorded' },
	recordBusinessBrainFile: files.recording
}));

describe("a business's export sent from its own login", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		home.organisationId = organisationId;
		home.termsHold = null;
		files.sent = { id: fileId };
		files.granting.mockResolvedValue(granted);
		files.recording.mockResolvedValue({ status: 'recorded', byteCount: 48_000 });
	});

	it('opens a link into the business own organisation, kept under the contact who sent it', async () => {
		expect(await grantClientExportUpload(sender, writeUp)).toEqual(granted);
		expect(files.granting).toHaveBeenCalledWith(expect.anything(), { organisationId, accountId: 'contact-1' }, writeUp);
	});

	it('refuses a file that does not fit what the brain keeps, naming what is wrong', async () => {
		expect(await grantClientExportUpload(sender, { ...writeUp, filename: '' })).toEqual({ refusal: filenameRefusal });
		expect(await grantClientExportUpload(sender, { ...writeUp, byteCount: Number.NaN })).toEqual({ refusal: byteCountRefusal });
		expect(await grantClientExportUpload(sender, { ...writeUp, byteCount: 26 * 1024 * 1024 })).toEqual({ refusal: byteCountRefusal });
		expect(files.granting).not.toHaveBeenCalled();
	});

	it('holds a lead back until the first terms are accepted, at the grant and at the record', async () => {
		home.termsHold = 'Acme Ltd has not accepted the first terms.';
		const held = { refusal: clientExportRefusals.heldUntilFirstTerms };
		expect(await grantClientExportUpload(sender, writeUp)).toEqual(held);
		expect(await recordClientExportUpload(sender, fileId)).toEqual(held);
		expect(files.granting).not.toHaveBeenCalled();
		expect(files.recording).not.toHaveBeenCalled();
	});

	it('sends nothing for a business with no organisation yet', async () => {
		home.organisationId = null;
		expect(await grantClientExportUpload(sender, writeUp)).toEqual({ refusal: clientExportRefusals.notSetUpYet });
	});

	it('keeps the file that arrived, and says so again when asked twice', async () => {
		expect(await recordClientExportUpload(sender, fileId)).toBeNull();
		files.recording.mockResolvedValue({ status: 'already_recorded' });
		expect(await recordClientExportUpload(sender, fileId)).toBeNull();
	});

	it('keeps nothing that did not arrive, was started by someone else, or is named by no id', async () => {
		files.recording.mockResolvedValue({ status: 'not_arrived' });
		expect(await recordClientExportUpload(sender, fileId)).toEqual({ refusal: clientExportRefusals.notArrived });
		files.sent = null;
		expect(await recordClientExportUpload(sender, fileId)).toEqual({ refusal: clientExportRefusals.notYourUpload });
		expect(await recordClientExportUpload(sender, 'the write-up')).toMatchObject({ refusal: expect.stringContaining('The fileId must be an id') });
	});
});

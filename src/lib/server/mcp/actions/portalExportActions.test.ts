import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clientExportRefusals, clientExportWords } from '$lib/data/clientExport/clientExportWords';
import { notAClientContact } from '../clientContactAccess';
import { portalExportActions } from './portalExportActions';
import type { McpCaller } from '../resolveMcpCaller';

const acmeId = '11111111-1111-4111-8111-111111111111';
const fileId = '33333333-3333-4333-8333-333333333333';
const contact = { accountId: 'contact-1', supabase: {} } as unknown as McpCaller;
const standing = `For Acme Ltd (clientId ${acmeId}).`;
const sender = { clientId: acmeId, accountId: 'contact-1' };
const writeUp = { filename: 'how-we-work.docx', mimeType: 'application/msword', byteCount: 48_000 };

const { portal, exportsOfClient, granting, recording } = vi.hoisted(() => ({
	portal: { visitor: null as Record<string, unknown> | null },
	exportsOfClient: { reading: { hold: null as string | null, sent: [] as unknown[] } },
	granting: vi.fn(),
	recording: vi.fn()
}));

vi.mock('$lib/server/portal/getPortalVisitor', () => ({ getPortalVisitor: async () => portal.visitor }));
vi.mock('$lib/server/portal/leadView/readClientExports', () => ({ readClientExports: async () => exportsOfClient.reading }));
vi.mock('$lib/server/portal/leadView/clientExportUpload', () => ({ grantClientExportUpload: granting, recordClientExportUpload: recording }));

const visitor = { clientId: acmeId, organisationName: 'Acme Ltd', organisations: [{ clientId: acmeId, name: 'Acme Ltd' }] };
const kept = { fileId, filename: 'how-we-work.docx', mimeType: 'application/msword', byteCount: 2048, recordedAt: '2026-12-10T09:00:00Z' };

function run(name: string, input: Record<string, unknown> = {}) {
	const action = portalExportActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(contact, input);
}

describe("a client contact's export through the connector", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		portal.visitor = visitor;
		exportsOfClient.reading = { hold: null, sent: [kept] };
		granting.mockResolvedValue({ fileId, uploadUrl: 'https://storage.example/upload', expiresAt: '2026-12-15T16:00:00Z' });
		recording.mockResolvedValue(null);
	});

	it('lists what was sent, and says when nothing more can be sent yet', async () => {
		expect(await run('list_my_exports')).toBe([standing, '- how-we-work.docx (2 KB), sent 10 Dec 2026'].join('\n'));
		exportsOfClient.reading = { hold: clientExportRefusals.heldUntilFirstTerms, sent: [] };
		expect(await run('list_my_exports')).toBe([standing, clientExportWords.nothingSent, clientExportRefusals.heldUntilFirstTerms].join('\n'));
	});

	it('opens the link for the contact own business and says how to finish', async () => {
		const answer = await run('grant_my_export_upload', writeUp);
		expect(granting).toHaveBeenCalledWith(sender, writeUp);
		expect(answer).toContain('PUT the bytes of how-we-work.docx to https://storage.example/upload within 2 hours');
		expect(answer).toContain(`record_my_export_upload with fileId ${fileId}`);
	});

	it('answers the refusal as the command gave it', async () => {
		granting.mockResolvedValue({ refusal: clientExportRefusals.heldUntilFirstTerms });
		expect(await run('grant_my_export_upload', writeUp)).toBe(clientExportRefusals.heldUntilFirstTerms);
		recording.mockResolvedValue({ refusal: clientExportRefusals.notArrived });
		expect(await run('record_my_export_upload', { fileId })).toBe(clientExportRefusals.notArrived);
	});

	it('keeps the file that arrived, and refuses an id that is no id before anything is read', async () => {
		expect(await run('record_my_export_upload', { fileId })).toBe(clientExportWords.sent);
		expect(recording).toHaveBeenCalledWith(sender, fileId);
		expect(await run('record_my_export_upload', { fileId: 'the write-up' })).toContain('The fileId must be an id');
		expect(recording).toHaveBeenCalledTimes(1);
	});

	it('lets in nobody who is not a contact', async () => {
		portal.visitor = null;
		expect(await run('list_my_exports')).toBe(notAClientContact);
		expect(await run('grant_my_export_upload', writeUp)).toBe(notAClientContact);
		expect(granting).not.toHaveBeenCalled();
	});
});

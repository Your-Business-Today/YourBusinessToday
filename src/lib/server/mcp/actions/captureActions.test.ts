import { beforeEach, describe, expect, it, vi } from 'vitest';
import { captureActions } from './captureActions';
import { captureRefusals } from '$lib/data/captureRules';
import { noCaptureToFile } from './describeCaptures';
import { noSuchPerson } from './describePerson';
import type { McpCaller } from '../resolveMcpCaller';

const samId = '11111111-1111-4111-8111-111111111111';
const uploadId = '22222222-2222-4222-8222-222222222222';
const strangerId = '33333333-3333-4333-8333-333333333333';

const { captureFiled } = vi.hoisted(() => ({ captureFiled: vi.fn() }));
const screenshot = { id: uploadId, filename: 'sam-linkedin.png', mimeType: 'image/png', byteCount: 2048, heldFor: 'staff-1' };

vi.mock('$lib/server/people/getPerson', () => ({
	getPerson: async (_supabase: unknown, personId: string) => (personId === samId ? { id: samId, name: 'Sam Rivers' } : null)
}));
vi.mock('./findArrivedUpload', () => ({
	findArrivedUpload: async (_caller: unknown, input: Record<string, unknown>) => (input.uploadId === uploadId ? screenshot : null)
}));
vi.mock('$lib/server/captures/fileHeldUploadAsCapture', () => ({ fileHeldUploadAsCapture: captureFiled }));
vi.mock('$lib/server/captures/getCaptures', () => ({
	getCaptures: async () => [
		{
			id: uploadId,
			pageKind: 'linkedin_profile',
			pageAddress: 'https://www.linkedin.com/in/sam-rivers',
			whatItShows: 'Profile: current role',
			filename: 'sam-linkedin.png',
			suppliedByName: 'James Beadle',
			suppliedAt: '2026-12-03T15:00:00Z'
		}
	]
}));

const staff = { accountId: 'staff-1', supabase: {} } as unknown as McpCaller;
const filing = { uploadId, personId: samId, pageKind: 'linkedin_profile', whatItShows: 'Profile: current role' };

function run(name: string, input: Record<string, unknown>) {
	const action = captureActions.find((candidate) => candidate.name === name);
	if (action === undefined) throw new Error(`No action named ${name}`);
	return action.run(staff, input);
}

describe('screenshots kept as captures through the connector', () => {
	beforeEach(() => vi.clearAllMocks());

	it('keeps a held screenshot on the person it is about', async () => {
		expect(await run('record_capture', filing)).toBe(`"sam-linkedin.png" is kept on Sam Rivers's record (capture id: ${uploadId}).`);
		expect(captureFiled).toHaveBeenCalledWith(staff.supabase, screenshot, expect.objectContaining({ personId: samId }));
	});

	it('refuses before writing when the file, the person or the filing is wrong', async () => {
		expect(await run('record_capture', { ...filing, uploadId: strangerId })).toBe(noCaptureToFile);
		expect(await run('record_capture', { ...filing, personId: strangerId })).toBe(noSuchPerson);
		expect(await run('record_capture', { ...filing, pageKind: 'instagram' })).toBe(captureRefusals.pageKind);
		expect(captureFiled).not.toHaveBeenCalled();
	});

	it('refuses a file that is not a screenshot or a saved page', async () => {
		screenshot.mimeType = 'text/csv';
		expect(await run('record_capture', filing)).toBe(captureRefusals.fileType);
		screenshot.mimeType = 'image/png';
		expect(captureFiled).not.toHaveBeenCalled();
	});

	it('lists what is kept on a person with who supplied it and when', async () => {
		const listing = await run('list_captures', { personId: samId });
		expect(listing).toContain("Screenshots kept on Sam Rivers's record");
		expect(listing).toContain('LinkedIn profile (https://www.linkedin.com/in/sam-rivers): Profile: current role');
		expect(listing).toContain('supplied by James Beadle on 3 Dec 2026');
	});
});

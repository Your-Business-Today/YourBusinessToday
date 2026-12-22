import '$lib/server/testing/supabaseEnvironmentMocks';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { noEmailToDiscuss } from '$lib/server/approachDiscussion/postApproachMessage';
import { pictureRefusals, type ApproachPicture } from '$lib/data/approaches/approachPicture';
import { postedViaChannels } from '$lib/data/conversationTurn';
import type { SupabaseClient } from '@supabase/supabase-js';

const stored = '6f1c2b8e-1d2a-4c3b-9e8f-0a1b2c3d4e5f.gif';
const gifBytes = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x58, 0x02, 1, 0]);
const fake = vi.hoisted(() => ({ waiting: null as { approachId: string } | null, files: new Map<string, Uint8Array>(), written: [] as unknown[], carried: null as unknown, said: [] as string[] }));

vi.mock('$lib/server/prospectLinks/readLinkGroups', () => ({ readLinkedNumbers: async () => [], readFirmsToCover: async () => [] }));
vi.mock('$lib/server/approachDiscussion/discussionWriter', () => ({
	findWaitingEmail: async () => fake.waiting,
	insertMessage: async (_supabase: unknown, message: { body: string }) => fake.said.push(message.body)
}));
vi.mock('./pictureWriter', () => ({
	readApproachPicture: async () => fake.carried,
	writeApproachPicture: async (_supabase: unknown, _id: string, picture: unknown) => fake.written.push(picture) > 0
}));

const { placePicture, takeOutPicture } = await import('./placePicture');

const storage = { from: () => ({ exists: async (file: string) => ({ data: fake.files.has(file) }), download: async (file: string) => ({ data: new Blob([fake.files.get(file) as Uint8Array<ArrayBuffer>]), error: null }) }) };
const supabase = { storage } as unknown as SupabaseClient;
const speaker = { accountId: 'nigel', postedVia: postedViaChannels.claude };
const given = { file: stored, words: 'A job board', link: 'https://yourbusiness.today/what-we-have-built' };

beforeEach(() => {
	Object.assign(fake, { waiting: { approachId: 'approach-1' }, files: new Map([[stored, gifBytes]]), written: [], carried: null, said: [] });
});

describe('putting a picture on the email waiting to go to a firm', () => {
	it('keeps the picture with the width its file has, and says so in the discussion', async () => {
		const placed = await placePicture(supabase, '01234567', given, speaker);
		expect(fake.written).toEqual([{ ...given, width: 600 } satisfies ApproachPicture]);
		expect(fake.said[0]).toContain('A job board');
		expect(placed).toMatchObject({ said: expect.stringContaining('Nothing was sent.') });
	});

	it.each(['../secret.gif', '6f1c2b8e-1d2a-4c3b-9e8f-000000000000.gif'])('refuses a picture that was never sent: %s', async (file) => {
		expect(await placePicture(supabase, '01234567', { ...given, file }, speaker)).toBe(pictureRefusals.file);
		expect(fake.written).toEqual([]);
	});

	it('refuses a file whose bytes are not the kind its name says', async () => {
		const misnamed = stored.replace('.gif', '.png');
		fake.files.set(misnamed, gifBytes);
		expect(await placePicture(supabase, '01234567', { ...given, file: misnamed }, speaker)).toBe(pictureRefusals.type);
	});

	it('refuses when no email waits to go', async () => {
		fake.waiting = null;
		expect(await placePicture(supabase, '01234567', given, speaker)).toBe(noEmailToDiscuss);
	});

	it('takes the picture out again, and says when there was none', async () => {
		expect(await takeOutPicture(supabase, '01234567', speaker)).toContain('carries no picture');
		fake.carried = { ...given, width: 600 };
		await takeOutPicture(supabase, '01234567', speaker);
		expect(fake.written).toEqual([null]);
	});
});

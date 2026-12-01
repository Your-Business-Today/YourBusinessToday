import { describe, expect, it } from 'vitest';
import { heldUploadActions } from './heldUploadActions';
import { longestNote } from './claudeNote';
import { noSuchHeldUpload } from './describeHeldUploads';
import { noSuchTask } from './describeTask';
import { taskAttachmentMoveAction } from './taskAttachmentMoveAction';
import type { McpCaller } from '../resolveMcpCaller';

/** A caller with no database behind it: a door that let a bad request through would fail on it, loudly. */
const caller = { accountId: 'account-1', supabase: {}, projectIds: [] } as unknown as McpCaller;
const uploadId = '1fb44eba-7319-4c37-9e4e-ea1f77a1f88a';
const malformedIds = ['', 'upload-1', `${uploadId}'; drop table held_uploads; --`];
const [, readHeldUpload, fileHeld] = heldUploadActions;

describe('the doors to the chat’s held files', () => {
	it('refuses an upload id that is not one before anything is looked up', async () => {
		for (const malformedId of malformedIds) {
			expect(await readHeldUpload.run(caller, { uploadId: malformedId }), malformedId).toBe(noSuchHeldUpload);
			const filing = { uploadId: malformedId, taskId: uploadId, whatItShows: 'The rounding fault' };
			expect(await fileHeld.run(caller, filing), malformedId).toBe(noSuchHeldUpload);
		}
	});

	it('will not file a file without a line on what it shows, nor with one too long to post', async () => {
		const unsaid = await fileHeld.run(caller, { uploadId, taskId: uploadId, whatItShows: '  ' });
		expect(unsaid).toContain('what the file shows');
		const rambling = { uploadId, taskId: uploadId, whatItShows: 'x'.repeat(longestNote + 1) };
		expect(await fileHeld.run(caller, rambling)).toContain(`${longestNote} characters`);
	});

	it('refuses to move a file between tasks that are not ids before anything is looked up', async () => {
		for (const malformedId of malformedIds) {
			const move = { taskId: malformedId, attachmentId: uploadId, toTaskId: malformedId };
			expect(await taskAttachmentMoveAction.run(caller, move), malformedId).toBe(noSuchTask);
		}
	});
});

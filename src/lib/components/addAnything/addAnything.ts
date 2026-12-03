import { actionResultTypes } from '$lib/client/actionResultTypes';
import { describeUpload, postAction } from '$lib/components/projects/uploadThroughSignedLink';
import type { ActionResult } from '@sveltejs/kit';

/** The page's form actions behind one Add anything box, and the hidden fields that say what it adds to. */
export type AddAnythingActions = { text: string; grant: string; record: string; idField: string; fields: Record<string, string> };

/** What adding did: kept, with the page's sentence, or refused with the reason. */
export type AddAnythingOutcome = { isKept: boolean; message: string };

const failedToSend = 'The file could not be sent. Try again.';

function outcomeOf(result: ActionResult, fallback: string): AddAnythingOutcome {
	const data = (result.type === actionResultTypes.success || result.type === actionResultTypes.failure ? result.data : null) ?? {};
	const message = typeof data.message === 'string' ? data.message : fallback;
	return { isKept: result.type === actionResultTypes.success, message };
}

/** Keeps what was typed as a link or a note. */
export async function addText(actions: AddAnythingActions, text: string): Promise<AddAnythingOutcome> {
	return outcomeOf(await postAction(actions.text, { ...actions.fields, text }), 'Kept.');
}

/** Sends the file through a link the page signs, then records it with what was typed beside it as what it shows. */
export async function addFile(actions: AddAnythingActions, file: File, text: string): Promise<AddAnythingOutcome> {
	const described = { ...actions.fields, ...describeUpload(file), text };
	const grant = await postAction(actions.grant, described);
	if (grant.type !== actionResultTypes.success) return outcomeOf(grant, failedToSend);
	const granted = grant.data ?? {};
	const sent = await fetch(String(granted.uploadUrl), { method: 'PUT', headers: { 'content-type': described.mimeType }, body: file });
	if (!sent.ok) return { isKept: false, message: failedToSend };
	return outcomeOf(await postAction(actions.record, { ...described, [actions.idField]: String(granted[actions.idField]) }), 'File kept.');
}

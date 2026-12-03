import { captureKeptSentence, noCaptureToFile } from './describeCaptures';
import { captureRefusals, isCaptureFileType, validateCaptureFiling, type CaptureFiling } from '$lib/data/captureRules';
import { fileHeldUploadAsCapture } from '$lib/server/captures/fileHeldUploadAsCapture';
import { findArrivedUpload } from './findArrivedUpload';
import { getClient } from '$lib/server/clients/getClient';
import { getPerson } from '$lib/server/people/getPerson';
import { noSuchClient } from './describeClient';
import { noSuchPerson } from './describePerson';
import type { McpCaller } from '../resolveMcpCaller';

/** Files a held screenshot on the person, the lead or both, once each is found and the filing fits its columns. */
export async function recordCapture(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const filing = validateCaptureFiling(input);
	if (typeof filing === 'string') return filing;
	const upload = await findArrivedUpload(caller, input);
	if (upload === null) return noCaptureToFile;
	if (!isCaptureFileType(upload.mimeType)) return captureRefusals.fileType;
	const names = await namesOfSubjects(caller, filing);
	if (typeof names === 'string') return names;
	await fileHeldUploadAsCapture(caller.supabase, upload, filing);
	return captureKeptSentence(upload.filename, names, upload.id);
}

async function namesOfSubjects(caller: McpCaller, filing: CaptureFiling): Promise<string[] | string> {
	const names: string[] = [];
	if (filing.personId !== null) {
		const person = await getPerson(caller.supabase, filing.personId);
		if (person === null) return noSuchPerson;
		names.push(person.name);
	}
	if (filing.clientId !== null) {
		const client = await getClient(caller.supabase, filing.clientId);
		if (client === null) return noSuchClient;
		names.push(client.name);
	}
	return names;
}

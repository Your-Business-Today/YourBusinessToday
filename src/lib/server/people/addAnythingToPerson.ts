import type { SupabaseClient } from '@supabase/supabase-js';
import { addPersonLink } from './addPersonLink';
import { addPersonNote } from './addPersonNote';
import { attachmentsBucket } from '$lib/server/projects/attachmentStorage';
import { captureLimits } from '$lib/data/captureRules';
import { capturesTable } from '$lib/server/captures/captureRecord';
import { contextKinds, readAddedText, refusalForFile, type AddedText } from '$lib/data/prospectContext/contextRules';
import { getPerson } from './getPerson';
import { isUuid } from '$lib/data/isUuid';
import { linkLabelOf } from '$lib/data/prospectContext/linkLabel';
import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';
import { signUploadLink } from '$lib/server/storage/signUploadLink';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { ContextUploadGrant, SentFile } from '$lib/server/prospectContext/addFirmContext';

const noSuchPersonHere = 'No person on the People register has that id, so nothing was kept.';
const tooLongToShow = `What the file shows is at most ${captureLimits.longestWhatItShows} characters. Nothing was kept.`;
const notAGrantedUpload = 'That upload was not started here, so nothing was kept. Add the file again.';

function personFilePath(personId: string, captureId: string, filename: string): string {
	return `prospect-context/people/${personId}/${captureId}/${safeStorageFilename(filename)}`;
}

async function personIdOf(supabase: SupabaseClient, personId: string): Promise<string | null> {
	if (!isUuid(personId)) return null;
	const person = await getPerson(supabase, personId);
	return person === null ? null : person.id;
}

async function keepLink(supabase: SupabaseClient, personId: string, address: string): Promise<void> {
	await addPersonLink(supabase, personId, { label: linkLabelOf(address), url: address });
}

async function keepNote(supabase: SupabaseClient, personId: string, note: string, addedBy: string): Promise<void> {
	await addPersonNote(supabase, personId, 'note', note, addedBy);
}

/** A link typed into a person's box goes on their links, labelled by its site; anything else goes on their notes. */
export async function addTextToPerson(supabase: SupabaseClient, personIdAsked: string, text: string, addedBy: string): Promise<AddedText | string> {
	const added = readAddedText(text);
	if (typeof added === 'string') return added;
	const personId = await personIdOf(supabase, personIdAsked);
	if (personId === null) return noSuchPersonHere;
	const keep = added.kind === contextKinds.link ? keepLink : keepNote;
	await keep(supabase, personId, added.body, addedBy);
	return added;
}

/** Signs a link to send a file for a person's screenshots, once the file fits; the staff check is the caller's. */
export async function grantPersonFile(supabase: SupabaseClient, personIdAsked: string, file: SentFile['file']): Promise<ContextUploadGrant | string> {
	const refusal = refusalForFile(file);
	if (refusal !== null) return refusal;
	const personId = await personIdOf(supabase, personIdAsked);
	if (personId === null) return noSuchPersonHere;
	const contextId = crypto.randomUUID();
	const uploadUrl = await signUploadLink(supabaseServiceClient(), attachmentsBucket, personFilePath(personId, contextId, file.filename));
	return { contextId, uploadUrl };
}

/** Keeps a sent file among the person's screenshots, saying what it shows, or its name when nobody said. */
export async function recordPersonFile(supabase: SupabaseClient, personIdAsked: string, sent: SentFile, addedBy: string): Promise<string | null> {
	const refusal = refusalForFile(sent.file);
	if (refusal !== null) return refusal;
	if (!isUuid(sent.contextId)) return notAGrantedUpload;
	const personId = await personIdOf(supabase, personIdAsked);
	if (personId === null) return noSuchPersonHere;
	const { contextId, file } = sent;
	const typed = sent.whatItShows.trim();
	const whatItShows = typed === '' ? file.filename : typed;
	if (whatItShows.length > captureLimits.longestWhatItShows) return tooLongToShow;
	const stored = { filename: file.filename, mime_type: file.mimeType, byte_count: file.byteCount, storage_path: personFilePath(personId, contextId, file.filename) };
	const row = { id: contextId, person_id: personId, page_kind: 'other', what_it_shows: whatItShows, supplied_by: addedBy, ...stored };
	const { error } = await supabase.from(capturesTable).insert(row);
	if (error) throw error;
	return null;
}

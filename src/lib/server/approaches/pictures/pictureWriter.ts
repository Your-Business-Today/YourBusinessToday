import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '../approachRecord';
import type { ApproachPicture } from '$lib/data/approaches/approachPicture';

const pictureColumns = 'picture_file, picture_width, picture_words, picture_link';
const noPicture = { picture_file: null, picture_width: null, picture_words: null, picture_link: null };
const waitingToGo = [approachStates.drafted, approachStates.failed];

function parsePicture(row: Record<string, unknown>): ApproachPicture | null {
	const file = (row.picture_file ?? null) as string | null;
	if (file === null) return null;
	return { file, width: row.picture_width as number, words: row.picture_words as string, link: row.picture_link as string };
}

/** The picture an email carries; none when it has none or there is no email yet. */
export async function readApproachPicture(supabase: SupabaseClient, approachId: string | null): Promise<ApproachPicture | null> {
	if (approachId === null) return null;
	const { data, error } = await supabase.from(approachTables.approaches).select(pictureColumns).eq('id', approachId).maybeSingle();
	if (error) throw error;
	return data === null ? null : parsePicture(data);
}

/** Puts the picture on an email waiting to go, or takes it off with null; answers false when the email has gone. */
export async function writeApproachPicture(supabase: SupabaseClient, approachId: string, picture: ApproachPicture | null): Promise<boolean> {
	const row = picture === null ? noPicture : { picture_file: picture.file, picture_width: picture.width, picture_words: picture.words, picture_link: picture.link };
	const update = supabase.from(approachTables.approaches).update(row).eq('id', approachId);
	const { data, error } = await update.in('state', waitingToGo).select('id');
	if (error) throw error;
	return data.length > 0;
}

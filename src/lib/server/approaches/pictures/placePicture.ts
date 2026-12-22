import type { SupabaseClient } from '@supabase/supabase-js';
import { discussionKinds } from '$lib/data/approachDiscussion/discussionRules';
import { findWaitingEmail, insertMessage, type Speaker } from '$lib/server/approachDiscussion/discussionWriter';
import { isPictureFileName, pictureRefusals, pictureTypeOf, type ApproachPicture, type PictureWording } from '$lib/data/approaches/approachPicture';
import { noEmailToDiscuss } from '$lib/server/approachDiscussion/postApproachMessage';
import { notWaitingToGo } from '../redraftApproach';
import { readApproachPicture, writeApproachPicture } from './pictureWriter';
import { readLinkedNumbers } from '$lib/server/prospectLinks/readLinkGroups';
import { readPicture, readPictureFile } from './pictureFiles';

const lineUpAgain = 'If it was lined up it no longer is: line it up again once it reads right. Nothing was sent.';
const noPictureToTakeOut = 'This email carries no picture. Nothing was changed.';

export type PictureChange = { said: string } | string;

async function findFirmsWaitingEmail(supabase: SupabaseClient, companyNumber: string): Promise<string | null> {
	const linked = await readLinkedNumbers(supabase, companyNumber);
	const email = await findWaitingEmail(supabase, [companyNumber, ...linked]);
	return email?.approachId ?? null;
}

async function measureStored(serviceSupabase: SupabaseClient, file: string): Promise<{ width: number } | string> {
	if (!isPictureFileName(file)) return pictureRefusals.file;
	const bytes = await readPictureFile(serviceSupabase, file);
	if (bytes === null) return pictureRefusals.file;
	const measured = readPicture(bytes);
	if (typeof measured === 'string') return measured;
	return measured.type === pictureTypeOf(file) ? measured : pictureRefusals.type;
}

async function changePicture(supabase: SupabaseClient, approachId: string, picture: ApproachPicture | null, speaker: Speaker): Promise<PictureChange> {
	const isChanged = await writeApproachPicture(supabase, approachId, picture);
	if (!isChanged) return notWaitingToGo;
	const done = picture === null ? 'Took the picture out, so the email goes as plain text alone.' : `The email carries a picture, "${picture.words}", which opens ${picture.link}.`;
	await insertMessage(supabase, { approachId, kind: discussionKinds.redrafted, body: done, replaced: null }, speaker);
	return { said: `${done} ${lineUpAgain}` };
}

/**
 * Puts a stored picture, its words and its link on the email waiting to go to the firm, or to the firms it is linked
 * with, in place of any it had, and says so in the email's discussion. Answers what it did, or the refusal.
 */
export async function placePicture(serviceSupabase: SupabaseClient, companyNumber: string, given: PictureWording & { file: string }, speaker: Speaker): Promise<PictureChange> {
	const approachId = await findFirmsWaitingEmail(serviceSupabase, companyNumber);
	if (approachId === null) return noEmailToDiscuss;
	const measured = await measureStored(serviceSupabase, given.file);
	if (typeof measured === 'string') return measured;
	return changePicture(serviceSupabase, approachId, { ...given, width: measured.width }, speaker);
}

/** Takes the picture off the email waiting to go to the firm, or answers why there is none to take. */
export async function takeOutPicture(serviceSupabase: SupabaseClient, companyNumber: string, speaker: Speaker): Promise<PictureChange> {
	const approachId = await findFirmsWaitingEmail(serviceSupabase, companyNumber);
	if (approachId === null) return noEmailToDiscuss;
	const picture = await readApproachPicture(serviceSupabase, approachId);
	if (picture === null) return noPictureToTakeOut;
	return changePicture(serviceSupabase, approachId, null, speaker);
}

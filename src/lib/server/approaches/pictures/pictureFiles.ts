import type { SupabaseClient } from '@supabase/supabase-js';
import { approachPictureLimits, pictureEndings, pictureRefusals, type PictureType } from '$lib/data/approaches/approachPicture';
import { measurePicture, type MeasuredPicture } from './measurePicture';
import { signUploadLink } from '$lib/server/storage/signUploadLink';

export const pictureBucket = 'approach-pictures';

/** A stored picture's name, and the one link its file is sent to. */
export type PictureUpload = { file: string; uploadUrl: string };

function newPictureFile(type: PictureType): string {
	return `${crypto.randomUUID()}.${pictureEndings[type]}`;
}

/** Opens the link one picture of the kind given is sent to; the bucket refuses any other kind or a file too large. */
export async function grantPictureUpload(serviceSupabase: SupabaseClient, type: PictureType): Promise<PictureUpload> {
	const file = newPictureFile(type);
	return { file, uploadUrl: await signUploadLink(serviceSupabase, pictureBucket, file) };
}

/** What a picture's bytes say it is, once they fit an approach email; or the refusal naming the limit. */
export function readPicture(bytes: Uint8Array): MeasuredPicture | string {
	if (bytes.length > approachPictureLimits.largestBytes) return pictureRefusals.tooLarge;
	const measured = measurePicture(bytes);
	if (measured === null) return pictureRefusals.type;
	const isWidthFitting = measured.width >= approachPictureLimits.narrowest && measured.width <= approachPictureLimits.widest;
	return isWidthFitting ? measured : pictureRefusals.width;
}

/** Stores a picture and answers the name it is kept under. */
export async function storePicture(serviceSupabase: SupabaseClient, bytes: Uint8Array, type: PictureType): Promise<string> {
	const file = newPictureFile(type);
	const { error } = await serviceSupabase.storage.from(pictureBucket).upload(file, bytes, { contentType: type });
	if (error !== null) throw error;
	return file;
}

/** A stored picture's bytes; null when no file was ever sent under that name. */
export async function readPictureFile(serviceSupabase: SupabaseClient, file: string): Promise<Uint8Array<ArrayBuffer> | null> {
	const bucket = serviceSupabase.storage.from(pictureBucket);
	const { data: isStored } = await bucket.exists(file);
	if (!isStored) return null;
	const { data, error } = await bucket.download(file);
	if (error !== null) throw error;
	return new Uint8Array(await data.arrayBuffer());
}

import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import type { SupabaseClient } from '@supabase/supabase-js';

export const projectErrorKeysTable = 'project_error_keys';

const keyBytes = 32;
const bearerPrefix = 'Bearer ';

export const projectKeyRefusal = `key: send the project's error key as "Authorization: ${bearerPrefix}<key>". The project's Errors page makes one.`;

function hashOf(key: string): string {
	return createHash('sha256').update(key).digest('hex');
}

function isSameHash(received: string, kept: string): boolean {
	const [receivedBytes, keptBytes] = [Buffer.from(received), Buffer.from(kept)];
	if (receivedBytes.length !== keptBytes.length) return false;
	return timingSafeEqual(receivedBytes, keptBytes);
}

/**
 * Makes the project a new key for its system to report errors with, replacing any key before it. Only its hash is
 * kept, so the key is shown once, by whoever made it. Written by the service role once the caller is known to own it.
 */
export async function makeProjectErrorKey(service: SupabaseClient, projectId: string, madeBy: string): Promise<string> {
	const key = randomBytes(keyBytes).toString('hex');
	const row = { project_id: projectId, key_hash: hashOf(key), made_by: madeBy, made_at: new Date().toISOString() };
	const { error } = await service.from(projectErrorKeysTable).upsert(row, { onConflict: 'project_id' });
	if (error !== null) throw error;
	return key;
}

/** Whether the key a report came with is the project's own: a project with no key yet takes no reports. */
export async function isProjectErrorKey(service: SupabaseClient, projectId: string, key: string): Promise<boolean> {
	const { data, error } = await service.from(projectErrorKeysTable).select('key_hash').eq('project_id', projectId).maybeSingle();
	if (error !== null) throw error;
	if (data === null) return false;
	return isSameHash(hashOf(key), data.key_hash);
}

/** Whether a call from a project's own system came with the project's key in its Authorization header. */
export async function isCalledWithProjectKey(service: SupabaseClient, projectId: string, authorisation: string | null): Promise<boolean> {
	if (authorisation === null || !authorisation.startsWith(bearerPrefix)) return false;
	const key = authorisation.slice(bearerPrefix.length).trim();
	return key !== '' && (await isProjectErrorKey(service, projectId, key));
}

/** When the project's key was made, or null while it has none. */
export async function findErrorKeyMadeAt(supabase: SupabaseClient, projectId: string): Promise<string | null> {
	const { data, error } = await supabase.from(projectErrorKeysTable).select('made_at').eq('project_id', projectId).maybeSingle();
	if (error !== null) throw error;
	return data?.made_at ?? null;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { backgroundStartKinds, type BackgroundStart } from '$lib/data/backgroundRuns/backgroundStartKind';
import { knockWatchDoor } from './knockWatchDoor';
import { readBackgroundRun } from './readBackgroundRun';

/** Starts the named source as its own run through the watch door and returns at once; a run already going is left alone and said. */
export async function startBackgroundRun(supabase: SupabaseClient, siteOrigin: string, sourceName: string): Promise<BackgroundStart> {
	const previous = await readBackgroundRun(supabase, sourceName);
	if (previous !== null && previous.isRunning) return { kind: backgroundStartKinds.alreadyRunning, run: previous, reason: '' };
	const refusal = await knockWatchDoor(supabase, siteOrigin, sourceName, previous?.startedAt ?? null);
	if (refusal !== null) return { kind: backgroundStartKinds.refused, run: previous, reason: refusal };
	return { kind: backgroundStartKinds.started, run: previous, reason: '' };
}

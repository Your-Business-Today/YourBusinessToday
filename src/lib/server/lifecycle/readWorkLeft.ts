import type { SupabaseClient } from '@supabase/supabase-js';
import { getLifecycleSteps } from './getLifecycleSteps';
import { workLeftOn, type WorkLeft } from '$lib/data/workLeft';

/** What the task's lifecycle says is still left, or null when nothing is. */
export async function readWorkLeft(supabase: SupabaseClient, taskId: string): Promise<WorkLeft | null> {
	const steps = await getLifecycleSteps(supabase, { taskId });
	return workLeftOn(steps);
}

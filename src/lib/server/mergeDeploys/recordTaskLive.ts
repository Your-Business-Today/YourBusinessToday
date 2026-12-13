import type { SupabaseClient } from '@supabase/supabase-js';

/** Records the moment a task's work first went live, which the deploy history and the weekly velocity read. */
export async function recordTaskLive(supabase: SupabaseClient, taskId: string, liveAt: string): Promise<void> {
	const { error } = await supabase.from('tasks').update({ live_at: liveAt }).eq('id', taskId).is('live_at', null);
	if (error) throw error;
}

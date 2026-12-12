import type { SupabaseClient } from '@supabase/supabase-js';
import { runDeployWindows, type DeployWindowRun } from '$lib/server/deployWindows/runDeployWindows';
import { bringWaitingMergesLive } from '$lib/server/mergeDeploys/bringWaitingMergesLive';
import type { WatchOutcome } from './watchRunLog';
import type { WatchSource } from './watchSource';

export const deployWindowsSourceName = 'deploy_windows';

/**
 * Knocked by Vercel's crons a minute past every hour, and by GitHub at the quarter hours when it keeps its schedule:
 * promotes staging to the default branch on each project whose deploy window has come, then brings live every merge
 * that waits on checks its default branch never started.
 */
export const deployWindowsSource: WatchSource = {
	name: deployWindowsSourceName,
	summary: 'opens the staging-to-main pull request on each project whose deploy time has come today',
	run: runWindows
};

async function runWindows(supabase: SupabaseClient): Promise<WatchOutcome> {
	const runs = await runDeployWindows(supabase);
	const liveTaskIds = await bringWaitingMergesLive(supabase);
	const note = `${noteOf(runs)} ${liveNoteOf(liveTaskIds)}`;
	return { rowsWritten: runs.length + liveTaskIds.length, resumeMarker: new Date().toISOString(), note, isFinished: true };
}

function noteOf(runs: DeployWindowRun[]): string {
	if (runs.length === 0) return 'No deploy window was due.';
	return runs.map((run) => `${run.projectName}: ${run.outcome} — ${run.note}`).join(' ');
}

function liveNoteOf(liveTaskIds: string[]): string {
	if (liveTaskIds.length === 0) return 'No merge was waiting on checks that never started.';
	return `${liveTaskIds.length} task(s) went live whose merge no check started on.`;
}

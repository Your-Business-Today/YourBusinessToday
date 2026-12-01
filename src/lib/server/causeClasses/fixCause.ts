import { getCauseClasses } from './getCauseClasses';
import { findRepeatFixes } from './findRepeatFixes';
import { isBugTitle } from '$lib/data/developmentKind';
import type { BugCauseRow } from './bugCauseRows';
import type { ProjectTask } from '$lib/server/projects/taskRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** What a FIX carries of its cause: its class's name, if it has one, and the FIX tasks on its area done lately. */
export type FixCause = { causeClassName: string | null; earlierFixes: BugCauseRow[] };

/** A FIX's cause, or null for a task that is not a FIX. */
export async function loadFixCause(supabase: SupabaseClient, task: ProjectTask): Promise<FixCause | null> {
	if (!isBugTitle(task.title)) return null;
	const [classes, earlierFixes] = await Promise.all([
		getCauseClasses(supabase, task.projectId),
		findRepeatFixes(supabase, task.projectId, task)
	]);
	const causeClass = classes.find((candidate) => candidate.id === task.causeClassId);
	return { causeClassName: causeClass?.name ?? null, earlierFixes };
}

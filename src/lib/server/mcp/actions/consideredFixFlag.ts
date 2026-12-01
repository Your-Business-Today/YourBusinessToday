import { findRepeatFixes } from '$lib/server/causeClasses/findRepeatFixes';
import { getTask } from '$lib/server/projects/getTask';
import { lifecycleSteps } from '$lib/data/lifecycleStep';
import { repeatFixParagraph } from './repeatFixLines';
import { isGoalSubject } from '$lib/server/conversations/conversationSubject';
import type { ResolvedSubject } from './resolveSubject';
import type { SupabaseClient } from '@supabase/supabase-js';

/** When a FIX is taken up for considering, whether the same area was patched lately; nothing for any other step. */
export async function consideredFixFlag(supabase: SupabaseClient, resolved: ResolvedSubject, stepName: string): Promise<string> {
	const { subject } = resolved;
	if (stepName !== lifecycleSteps.considering || isGoalSubject(subject)) return '';
	const task = await getTask(supabase, subject.taskId);
	if (task === null) return '';
	const earlierFixes = await findRepeatFixes(supabase, task.projectId, task);
	return repeatFixParagraph(earlierFixes);
}

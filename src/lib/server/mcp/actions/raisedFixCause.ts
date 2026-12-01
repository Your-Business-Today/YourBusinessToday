import { setTaskCauseClass } from '$lib/server/causeClasses/causeClassStore';
import { namedCauseClass } from '$lib/server/causeClasses/namedCauseClass';
import { findRepeatFixes } from '$lib/server/causeClasses/findRepeatFixes';
import { causeClassRefusals, type CauseClass } from '$lib/data/causeClass';
import { isBugTitle } from '$lib/data/developmentKind';
import { readOptionalText, textField } from '../actionTypes';
import { repeatFixParagraph } from './repeatFixLines';
import type { SupabaseClient } from '@supabase/supabase-js';

export const causeClassFieldName = 'causeClass';

export const raisedCauseClassField = textField(
	'With a FIX only: the name of one of the project’s cause classes, as list_cause_classes gives it'
);

/** The class a new task is raised in: none when left out, or why the one named cannot be used. */
export type ChosenCauseClass = { causeClass: CauseClass | null } | { refusal: string };

export async function chooseRaisedCauseClass(
	supabase: SupabaseClient,
	projectId: string,
	input: Record<string, unknown>,
	title: string
): Promise<ChosenCauseClass> {
	const name = readOptionalText(input, causeClassFieldName);
	if (name === null) return { causeClass: null };
	if (!isBugTitle(title)) return { refusal: causeClassRefusals.notABug };
	const causeClass = await namedCauseClass(supabase, projectId, name);
	if (typeof causeClass === 'string') return { refusal: causeClass };
	return { causeClass };
}

export function isCauseClassRefused(chosen: ChosenCauseClass): chosen is { refusal: string } {
	return 'refusal' in chosen;
}

type RaisedFix = { projectId: string; taskId: string; title: string; causeClass: CauseClass | null };

/** Puts a raised FIX in its class, and says whether the same area was patched lately. */
export async function settleRaisedFix(supabase: SupabaseClient, raised: RaisedFix): Promise<string> {
	const { causeClass } = raised;
	if (causeClass !== null) await setTaskCauseClass(supabase, raised.taskId, causeClass.id);
	const fix = { id: raised.taskId, title: raised.title, branchName: '' };
	const earlierFixes = await findRepeatFixes(supabase, raised.projectId, fix);
	return repeatFixParagraph(earlierFixes);
}

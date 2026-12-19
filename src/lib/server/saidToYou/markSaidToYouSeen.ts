import { validateRecordId } from '$lib/data/isUuid';
import { markSubjectNotificationsRead } from '$lib/server/notifications/markSubjectNotificationsRead';
import type { SeenSubject } from '$lib/data/seenSubjectKey';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who marks which subjects seen, and the projects they can reach. */
export type SeenMarking = { accountId: string; subjects: SeenSubject[]; projectIds: string[] };

const subjectTables = { goal: 'goals', task: 'tasks' } as const;
const subjectColumns = { goal: 'goal_id', task: 'task_id' } as const;

/** Why these subjects cannot be marked seen, or null when every one is an id of a goal or task on a reachable project. */
export async function validateSeenSubjects(supabase: SupabaseClient, marking: SeenMarking): Promise<string | null> {
	const badId = marking.subjects.map((subject) => validateRecordId(`${subject.subjectKind} id`, subject.subjectId)).find((refusal) => refusal !== null);
	if (badId !== undefined) return badId;
	const reachedIds = await readReachedSubjectIds(supabase, marking);
	const unreached = marking.subjects.find((subject) => !reachedIds.has(subject.subjectId));
	if (unreached === undefined) return null;
	return `No ${unreached.subjectKind} ${unreached.subjectId} on a project you are on. Nothing was marked seen.`;
}

/** Marks each subject seen now for this account, so what was said there before leaves their list and their bell. */
export async function markSaidToYouSeen(supabase: SupabaseClient, marking: SeenMarking): Promise<string | null> {
	const refusal = await validateSeenSubjects(supabase, marking);
	if (refusal !== null) return refusal;
	const seenAt = new Date().toISOString();
	await Promise.all(marking.subjects.map((subject) => saveSighting(supabase, marking.accountId, subject, seenAt)));
	await Promise.all(marking.subjects.map((subject) => markSubjectNotificationsRead(supabase, marking.accountId, subject.subjectKind, subject.subjectId)));
	return null;
}

async function saveSighting(supabase: SupabaseClient, accountId: string, subject: SeenSubject, seenAt: string): Promise<void> {
	const column = subjectColumns[subject.subjectKind];
	const cleared = await supabase.from('said_to_you_sightings').delete().eq('account_id', accountId).eq(column, subject.subjectId);
	if (cleared.error !== null) throw cleared.error;
	const saved = await supabase.from('said_to_you_sightings').insert({ account_id: accountId, [column]: subject.subjectId, seen_at: seenAt });
	if (saved.error !== null) throw saved.error;
}

async function readReachedSubjectIds(supabase: SupabaseClient, marking: SeenMarking): Promise<Set<string>> {
	const kinds = [...new Set(marking.subjects.map((subject) => subject.subjectKind))];
	const found = await Promise.all(kinds.map((kind) => readReachedOfKind(supabase, kind, marking)));
	return new Set(found.flat());
}

async function readReachedOfKind(supabase: SupabaseClient, kind: SeenSubject['subjectKind'], marking: SeenMarking): Promise<string[]> {
	const ids = marking.subjects.filter((subject) => subject.subjectKind === kind).map((subject) => subject.subjectId);
	const { data, error } = await supabase.from(subjectTables[kind]).select('id').in('id', ids).in('project_id', marking.projectIds);
	if (error !== null) throw error;
	return (data ?? []).map((row) => String(row.id));
}

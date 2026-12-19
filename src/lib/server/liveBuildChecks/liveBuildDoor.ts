import type { SupabaseClient } from '@supabase/supabase-js';
import { isRefusedBuildSeen, validateBuildSeen } from '$lib/data/liveBuildChecks/validateBuildSeen';
import { isCalledWithProjectKey, projectKeyRefusal } from '$lib/server/projectErrors/projectErrorKeys';
import { getProject } from '$lib/server/projects/getProject';
import { findBuildsToSee, liveBuildChecksTable, type BuildToSee } from './buildsToSee';
import { recordBuildSeen } from './recordBuildSeen';

export type LiveBuildAnswer = { status: number; body: { builds: BuildToSee[] } | { isNewlyRecorded: boolean } | { refusal: string } };

export const LiveBuildStatus = { answered: 200, refused: 400, wrongKey: 401, notWaiting: 404, tooLarge: 413 } as const;

export const liveBuildsDoorPath = (projectId: string) => `/api/projects/${projectId}/live-builds`;

const largestCheckCharacters = 60_000;

export const liveBuildRefusals = {
	tooLarge: `check: at most ${largestCheckCharacters} characters.`,
	notAnObject: 'check: send one JSON object with lines.',
	notWaiting: 'task: no build of this project with that id went live in the waiting days.'
} as const;

function refused(status: number, refusal: string): LiveBuildAnswer {
	return { status, body: { refusal } };
}

function objectOf(text: string): Record<string, unknown> | null {
	try {
		const parsed: unknown = JSON.parse(text);
		const isObject = typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed);
		return isObject ? (parsed as Record<string, unknown>) : null;
	} catch {
		return null;
	}
}

/** The gate a project's own system reads its builds still to be seen working through: the project's key, nothing else. */
export async function answerBuildsToSee(service: SupabaseClient, projectId: string, authorisation: string | null, now: Date): Promise<LiveBuildAnswer> {
	const isTheirKey = await isCalledWithProjectKey(service, projectId, authorisation);
	if (!isTheirKey) return refused(LiveBuildStatus.wrongKey, projectKeyRefusal);
	return { status: LiveBuildStatus.answered, body: { builds: await findBuildsToSee(service, projectId, now) } };
}

async function isSeenAlready(service: SupabaseClient, projectId: string, taskId: string): Promise<boolean> {
	const { data, error } = await service.from(liveBuildChecksTable).select('id, tasks!inner(project_id)').eq('task_id', taskId).eq('tasks.project_id', projectId).limit(1);
	if (error !== null) throw error;
	return data.length > 0;
}

export type BuildSeenCall = { projectId: string; taskId: string; authorisation: string | null; text: string };

/** The gate a project's own system says what it saw of one build through: its key first, then every line against its limits. */
export async function answerBuildSeen(service: SupabaseClient, call: BuildSeenCall, now: Date): Promise<LiveBuildAnswer> {
	const isTheirKey = await isCalledWithProjectKey(service, call.projectId, call.authorisation);
	if (!isTheirKey) return refused(LiveBuildStatus.wrongKey, projectKeyRefusal);
	const { text } = call;
	if (text.length > largestCheckCharacters) return refused(LiveBuildStatus.tooLarge, liveBuildRefusals.tooLarge);
	const sent = objectOf(text);
	if (sent === null) return refused(LiveBuildStatus.refused, liveBuildRefusals.notAnObject);
	const lines = validateBuildSeen(sent);
	if (isRefusedBuildSeen(lines)) return refused(LiveBuildStatus.refused, lines.refusal);
	const buildsToSee = await findBuildsToSee(service, call.projectId, now);
	const build = buildsToSee.find((waiting) => waiting.taskId === call.taskId);
	const project = await getProject(service, call.projectId);
	if (build === undefined || project === null) return answerNotWaiting(service, call);
	return { status: LiveBuildStatus.answered, body: { isNewlyRecorded: await recordBuildSeen(service, project, build, lines, now) } };
}

async function answerNotWaiting(service: SupabaseClient, call: BuildSeenCall): Promise<LiveBuildAnswer> {
	const isSeen = await isSeenAlready(service, call.projectId, call.taskId);
	if (isSeen) return { status: LiveBuildStatus.answered, body: { isNewlyRecorded: false } };
	return refused(LiveBuildStatus.notWaiting, liveBuildRefusals.notWaiting);
}

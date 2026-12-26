import type { SupabaseClient } from '@supabase/supabase-js';
import type { CallerMessage } from '$lib/data/phoneLines/receptionist/callerMessage';
import { landedNotes, landedTitle } from '$lib/data/phoneLines/receptionist/callerMessageWords';
import { taskKinds } from '$lib/data/taskKind';
import { isUniqueViolation } from '$lib/server/schema/uniqueViolation';
import { createTask } from '$lib/server/projects/createTask';
import { getReachableProjectIds } from '$lib/server/projects/getReachableProjectIds';
import { setTaskAssignees } from '$lib/server/projects/setTaskAssignees';
import { receptionistsTable, type HeldReceptionist } from '../receptionistRecord';

/** Whose a landed message is, and the line it was left on. */
export type LandingPlace = { recipientId: string; lineName: string };

async function findRequestsProject(service: SupabaseClient, { lineId, organisationId }: HeldReceptionist): Promise<string | null> {
	const { data, error } = await service
		.from(receptionistsTable)
		.select('project:projects!inner(id, organisation_id)')
		.eq('phone_line_id', lineId)
		.eq('project.organisation_id', organisationId)
		.maybeSingle();
	if (error) throw error;
	const { project } = (data ?? {}) as { project?: unknown };
	return project === undefined ? null : String((project as { id: unknown }).id);
}

async function createRequest(service: SupabaseClient, projectId: string, message: CallerMessage, place: LandingPlace): Promise<void> {
	const seed = {
		id: message.id,
		title: landedTitle(message),
		details: landedNotes(message, place.lineName),
		dueDate: null,
		parentTaskId: null,
		waitsForTaskId: null,
		goalId: null,
		kind: taskKinds.support,
		autocomplete: false
	};
	try {
		await createTask(service, projectId, seed, place.recipientId);
	} catch (error) {
		if (!isUniqueViolation(error as { code?: string })) throw error;
	}
	await setTaskAssignees(service, message.id, [place.recipientId]);
}

/**
 * Raises what a caller asked for as a support task on the line's requests project, assigned to the person it is for and
 * never open to an AI to build. It takes the message's own id, so a message landed twice raises one. Null when the line
 * has no such project of its company's, or the person is not on it.
 */
export async function raisePhoneRequest(service: SupabaseClient, receptionist: HeldReceptionist, message: CallerMessage, place: LandingPlace): Promise<string | null> {
	const projectId = await findRequestsProject(service, receptionist);
	if (projectId === null) return null;
	const reachableIds = await getReachableProjectIds(service, place.recipientId);
	if (!reachableIds.includes(projectId)) return null;
	await createRequest(service, projectId, message, place);
	return message.id;
}

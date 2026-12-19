import { isRefusedReport, validateErrorReport } from '$lib/data/projectErrors/validateErrorReport';
import { isCalledWithProjectKey, projectKeyRefusal } from './projectErrorKeys';
import { recordProjectError } from './keptProjectErrors';
import type { SupabaseClient } from '@supabase/supabase-js';

/** What the door answers a project's system: the line its report was counted on, or why it was refused. */
export type DoorAnswer = { status: number; body: { errorId: string } | { refusal: string } };

export const DoorStatus = { recorded: 200, refused: 400, wrongKey: 401, tooLarge: 413 } as const;

export const errorReportDoorPath = (projectId: string) => `/api/projects/${projectId}/errors`;

const largestReportCharacters = 8_000;

export const doorRefusals = {
	wrongKey: projectKeyRefusal,
	tooLarge: `report: at most ${largestReportCharacters} characters.`,
	notAnObject: 'report: send one JSON object with whatFailed and whereFailed.'
} as const;

function refused(status: number, refusal: string): DoorAnswer {
	return { status, body: { refusal } };
}

function reportObjectOf(text: string): Record<string, unknown> | null {
	try {
		const parsed: unknown = JSON.parse(text);
		const isObject = typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed);
		return isObject ? (parsed as Record<string, unknown>) : null;
	} catch {
		return null;
	}
}

/** The gate a project's own system reports an error through: its own key first, then every field against its column. */
export async function answerErrorReport(service: SupabaseClient, projectId: string, authorisation: string | null, text: string, receivedAt: Date): Promise<DoorAnswer> {
	const isTheirKey = await isCalledWithProjectKey(service, projectId, authorisation);
	if (!isTheirKey) return refused(DoorStatus.wrongKey, doorRefusals.wrongKey);
	if (text.length > largestReportCharacters) return refused(DoorStatus.tooLarge, doorRefusals.tooLarge);
	const sent = reportObjectOf(text);
	if (sent === null) return refused(DoorStatus.refused, doorRefusals.notAnObject);
	const report = validateErrorReport(sent, receivedAt);
	if (isRefusedReport(report)) return refused(DoorStatus.refused, report.refusal);
	const errorId = await recordProjectError(service, projectId, report);
	return { status: DoorStatus.recorded, body: { errorId } };
}

import { isRefusedReport, validateErrorReport } from '$lib/data/projectErrors/validateErrorReport';
import { isProjectErrorKey } from './projectErrorKeys';
import { recordProjectError } from './keptProjectErrors';
import type { SupabaseClient } from '@supabase/supabase-js';

/** What the door answers a project's system: the line its report was counted on, or why it was refused. */
export type DoorAnswer = { status: number; body: { errorId: string } | { refusal: string } };

export const DoorStatus = { recorded: 200, refused: 400, wrongKey: 401, tooLarge: 413 } as const;

export const errorReportDoorPath = (projectId: string) => `/api/projects/${projectId}/errors`;

const largestReportCharacters = 8_000;
const bearerPrefix = 'Bearer ';

export const doorRefusals = {
	wrongKey: `key: send the project's error key as "Authorization: ${bearerPrefix}<key>". The project's Errors page makes one.`,
	tooLarge: `report: at most ${largestReportCharacters} characters.`,
	notAnObject: 'report: send one JSON object with whatFailed and whereFailed.'
} as const;

function refused(status: number, refusal: string): DoorAnswer {
	return { status, body: { refusal } };
}

function keyOf(authorisation: string | null): string {
	if (authorisation === null || !authorisation.startsWith(bearerPrefix)) return '';
	return authorisation.slice(bearerPrefix.length).trim();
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
	const key = keyOf(authorisation);
	const isTheirKey = key !== '' && (await isProjectErrorKey(service, projectId, key));
	if (!isTheirKey) return refused(DoorStatus.wrongKey, doorRefusals.wrongKey);
	if (text.length > largestReportCharacters) return refused(DoorStatus.tooLarge, doorRefusals.tooLarge);
	const sent = reportObjectOf(text);
	if (sent === null) return refused(DoorStatus.refused, doorRefusals.notAnObject);
	const report = validateErrorReport(sent, receivedAt);
	if (isRefusedReport(report)) return refused(DoorStatus.refused, report.refusal);
	const errorId = await recordProjectError(service, projectId, report);
	return { status: DoorStatus.recorded, body: { errorId } };
}

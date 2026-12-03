import { isoDateDaysFrom } from '$lib/data/demo/demoDates';
import type { ServiceEndEmail } from './serviceEndConfirmation';
import type { ServiceEndDates } from './serviceEndDates';

/** What follows a sent confirmation, in order: the reminder, the final export, the deletion and the accounts closing. */
export type ExitStepKind = 'export_reminder' | 'final_export' | 'data_deleted' | 'accounts_closed';

export const exitStepKinds = {
	exportReminder: 'export_reminder',
	finalExport: 'final_export',
	dataDeleted: 'data_deleted',
	accountsClosed: 'accounts_closed'
} as const satisfies Record<string, ExitStepKind>;

export const exitStepOrder: ExitStepKind[] = [exitStepKinds.exportReminder, exitStepKinds.accountsClosed, exitStepKinds.finalExport, exitStepKinds.dataDeleted];

/** How many days before the self-service export closes the client is reminded. */
export const exportReminderDaysBefore = 10;

/** One step taken: the day, who took it, what the person recorded, and the email it sent the client, if it sends one. */
export type ExitStep = {
	id: string;
	confirmationId: string;
	kind: ExitStepKind;
	doneOn: string;
	doneBy: string | null;
	detail: string;
	recipientEmail: string | null;
	email: ServiceEndEmail | null;
	sentAt: string | null;
};

/** A step that emails the client: its recipient and words are in place. */
export type ExitStepEmailed = ExitStep & { recipientEmail: string; email: ServiceEndEmail };

const dueDates: Record<ExitStepKind, (dates: ServiceEndDates) => string> = {
	export_reminder: (dates) => isoDateDaysFrom(dates.exportUntil, -exportReminderDaysBefore),
	final_export: (dates) => dates.finalExportBy,
	data_deleted: (dates) => dates.deletionOn,
	accounts_closed: (dates) => dates.accountsCloseOn
};

/** The day the step falls due, worked out from the dates the client was sent. */
export function exitStepDueOn(kind: ExitStepKind, dates: ServiceEndDates): string {
	return dueDates[kind](dates);
}

/** Whether the person taking the step says what they did: where the export went, or what was deleted. */
export function isDetailRecorded(kind: ExitStepKind): boolean {
	return kind === exitStepKinds.finalExport || kind === exitStepKinds.dataDeleted;
}

export function isExitStepKind(candidate: string): candidate is ExitStepKind {
	return exitStepOrder.some((kind) => kind === candidate);
}

/** The step of that kind already taken for the confirmation, or null. */
export function takenStep(steps: ExitStep[], confirmationId: string, kind: ExitStepKind): ExitStep | null {
	return steps.find((step) => step.confirmationId === confirmationId && step.kind === kind) ?? null;
}

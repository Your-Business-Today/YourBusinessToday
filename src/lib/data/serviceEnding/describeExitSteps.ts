import { dayInWords } from './dayInWords';
import { exitStepDueOn, exitStepKinds as kinds, exitStepOrder, takenStep, type ExitStep, type ExitStepKind } from './exitSteps';
import type { ServiceEndConfirmation } from './serviceEndConfirmation';
import type { ServiceEndDates } from './serviceEndDates';

/** What each step is called wherever a person reads it. */
export const exitStepLabels: Record<ExitStepKind, string> = {
	export_reminder: 'Export reminder',
	accounts_closed: 'Portal accounts closed',
	final_export: 'Final export delivered',
	data_deleted: 'Data deleted, certificate sent'
};

/** One line per step of a sent confirmation: when it falls due and, once taken, when and what was recorded. */
export function describeExitSteps(confirmation: ServiceEndConfirmation, steps: ExitStep[]): string[] {
	const dates = confirmation.dates;
	if (dates === null) return [];
	return exitStepOrder.map((kind) => describeOne(kind, dates, takenStep(steps, confirmation.id, kind)));
}

function describeOne(kind: ExitStepKind, dates: ServiceEndDates, taken: ExitStep | null): string {
	const due = `${exitStepLabels[kind]}: due ${dayInWords(exitStepDueOn(kind, dates))}`;
	if (taken === null) return `${due}, not done yet.`;
	const detail = taken.detail === '' ? '' : ` ${taken.detail}`;
	return `${due}, done ${dayInWords(taken.doneOn)}.${detail}`;
}

/** The step just taken as a person reads it: its day, the email it sent, if any, and what was recorded. */
export function describeTakenStep(step: ExitStep): string {
	const email = step.email;
	const emailed = email === null ? '' : ` Emailed ${step.recipientEmail}, copied to consulting@: ${email.subject}.`;
	return `Done on ${dayInWords(step.doneOn)}.${emailed} ${step.detail}`.trim();
}

/** A sentence for each step of each exit that has come due and is not done, for the daily run's note. */
export function describeExitStepsDue(confirmations: ServiceEndConfirmation[], steps: ExitStep[], today: string): string[] {
	return confirmations.flatMap((confirmation) => dueSentencesOf(confirmation, steps, today));
}

function dueSentencesOf(confirmation: ServiceEndConfirmation, steps: ExitStep[], today: string): string[] {
	const dates = confirmation.dates;
	if (dates === null) return [];
	const isWaiting = (kind: ExitStepKind) => takenStep(steps, confirmation.id, kind) === null && exitStepDueOn(kind, dates) <= today;
	const isStillUseful = (kind: ExitStepKind) => kind !== kinds.exportReminder || today <= dates.exportUntil;
	const waiting = exitStepOrder.filter((kind) => isWaiting(kind) && isStillUseful(kind));
	return waiting.map((kind) => `Confirmation ${confirmation.id}: ${exitStepLabels[kind]} was due ${dayInWords(exitStepDueOn(kind, dates))} and is not done.`);
}

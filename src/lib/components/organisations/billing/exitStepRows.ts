import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import { exitStepLabels } from '$lib/data/serviceEnding/describeExitSteps';
import { exitStepDueOn, exitStepOrder, isDetailRecorded, takenStep, type ExitStep, type ExitStepKind } from '$lib/data/serviceEnding/exitSteps';
import type { ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';

/** One step of a client's exit as the Billing tab lists it: when it falls due, and what was done or the press that does it. */
export type ExitStepRow = { kind: ExitStepKind; label: string; dueDay: string; taken: ExitStep | null; needsDetail: boolean; pressLabel: string };

const pressLabels: Record<ExitStepKind, string> = {
	export_reminder: 'Send the reminder',
	accounts_closed: 'Close the accounts',
	final_export: 'Record it and email where it is',
	data_deleted: 'Record it and send the certificate'
};

export const detailPrompts: Partial<Record<ExitStepKind, string>> = {
	final_export: 'Where the client finds it',
	data_deleted: 'What was deleted'
};

/** The steps of a sent confirmation, in the order they come. */
export function exitStepRows(confirmation: ServiceEndConfirmation, steps: ExitStep[]): ExitStepRow[] {
	const dates = confirmation.dates;
	if (dates === null) return [];
	return exitStepOrder.map((kind) => ({
		kind,
		label: exitStepLabels[kind],
		dueDay: dayInWords(exitStepDueOn(kind, dates)),
		taken: takenStep(steps, confirmation.id, kind),
		needsDetail: isDetailRecorded(kind),
		pressLabel: pressLabels[kind]
	}));
}

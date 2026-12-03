import { dayInWords } from './dayInWords';
import { exitStepKinds as kinds, isDetailRecorded, takenStep, type ExitStep, type ExitStepKind } from './exitSteps';
import { serviceEndConfirmationStates, type ServiceEndConfirmation } from './serviceEndConfirmation';
import type { ServiceEndDates } from './serviceEndDates';

/** What a step is asked against: the confirmation, the steps already taken, today in the UK, and what the person recorded. */
export type ExitStepAsk = { confirmation: ServiceEndConfirmation; steps: ExitStep[]; kind: ExitStepKind; today: string; detail: string };

/** The longest a person's note of the final export or the deletion may be. */
export const longestExitStepDetail = 1000;

const timingRules: Record<ExitStepKind, (dates: ServiceEndDates, ask: ExitStepAsk) => string | null> = {
	export_reminder: (dates, ask) => (ask.today > dates.exportUntil ? `The self-service export closed on ${dayInWords(dates.exportUntil)}, so a reminder is too late.` : null),
	final_export: (dates, ask) => (ask.today <= dates.endsOn ? `The service runs until ${dayInWords(dates.endsOn)}, so the final export comes after that.` : null),
	data_deleted: (dates, ask) => deletionRefusal(dates, ask),
	accounts_closed: (dates, ask) => (ask.today < dates.accountsCloseOn ? `The portal accounts close on ${dayInWords(dates.accountsCloseOn)}, not before.` : null)
};

/** The sentence saying why the step cannot be taken now, or null when it can. */
export function exitStepRefusal(ask: ExitStepAsk): string | null {
	const { confirmation, kind } = ask;
	const isSent = confirmation.state === serviceEndConfirmationStates.sent;
	if (!isSent || confirmation.dates === null) return 'The client has not been sent its end-of-service confirmation, so its exit has not started.';
	const taken = takenStep(ask.steps, confirmation.id, kind);
	if (taken !== null) return `It was already done on ${dayInWords(taken.doneOn)}.`;
	return detailRefusal(ask) ?? timingRules[kind](confirmation.dates, ask);
}

function detailRefusal(ask: ExitStepAsk): string | null {
	if (!isDetailRecorded(ask.kind)) return null;
	const detail = ask.detail.trim();
	if (detail === '') return detailNeeded[ask.kind];
	if (detail.length > longestExitStepDetail) return `detail is longer than the ${longestExitStepDetail} characters it may hold.`;
	return null;
}

const detailNeeded: Record<ExitStepKind, string | null> = {
	export_reminder: null,
	accounts_closed: null,
	final_export: 'Say where the client finds the final export (a link, or where it was written), in detail.',
	data_deleted: "Say what was deleted (the portal's database, its files, anything else), in detail."
};

function deletionRefusal(dates: ServiceEndDates, ask: ExitStepAsk): string | null {
	const { confirmation, steps } = ask;
	const isExportDelivered = takenStep(steps, confirmation.id, kinds.finalExport) !== null;
	if (!isExportDelivered) return 'The final export has not been recorded as delivered, so the data is not deleted yet.';
	if (ask.today < dates.deletionOn) return `The client was told its data is deleted on ${dayInWords(dates.deletionOn)} and may ask us to keep it until then.`;
	return null;
}

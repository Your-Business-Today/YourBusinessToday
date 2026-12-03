import type { SupabaseClient } from '@supabase/supabase-js';
import { exitStepDueOn, exitStepKinds as kinds, takenStep, type ExitStep, type ExitStepKind } from '$lib/data/serviceEnding/exitSteps';
import { describeExitStepsDue } from '$lib/data/serviceEnding/describeExitSteps';
import type { ServiceEndConfirmation } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { findConfirmationsSent } from '../serviceEndConfirmations';
import { readExitStepsOf } from './exitSteps';
import { takeExitStep } from './takeExitStep';

/** What the run did: steps taken, and one sentence for each one that waits on a person or did not go. */
export type ExitStepsRun = { takenCount: number; sentences: string[] };

const stepsTheRunTakes: ExitStepKind[] = [kinds.exportReminder, kinds.accountsClosed];

/**
 * The daily run of every exit under way. With sending by itself on, it sends the export reminder and closes the
 * accounts once their days come, in the name of whoever moved the switch; with it off they wait for one press. The
 * final export and the deletion are a person's to do and record: the run only names those that are due.
 */
export async function runDueExitSteps(service: SupabaseClient, sending: { isAutomatic: boolean; switchedBy: string | null }, today: string): Promise<ExitStepsRun> {
	const confirmations = await findConfirmationsSent(service);
	const steps = await readExitStepsOf(service, confirmations.map((confirmation) => confirmation.id));
	const run: ExitStepsRun = { takenCount: 0, sentences: describeExitStepsDue(confirmations, steps, today) };
	if (!sending.isAutomatic) return run;
	for (const confirmation of confirmations) await takeDueStepsOf(service, { confirmation, steps, today, takenBy: sending.switchedBy }, run);
	return run;
}

type ExitUnderWay = { confirmation: ServiceEndConfirmation; steps: ExitStep[]; today: string; takenBy: string | null };

async function takeDueStepsOf(service: SupabaseClient, exit: ExitUnderWay, run: ExitStepsRun): Promise<void> {
	for (const kind of stepsTheRunTakes.filter((candidate) => isDueToday(exit, candidate))) {
		const order = { confirmationId: exit.confirmation.id, kind, detail: '', takenBy: exit.takenBy, today: exit.today };
		const taking = await takeExitStep(service, order);
		if (taking.isTaken) run.takenCount += 1;
		if (!taking.isTaken) run.sentences.push(`${kind.replace('_', ' ')} for confirmation ${exit.confirmation.id} not taken: ${taking.reason}`);
	}
}

function isDueToday(exit: ExitUnderWay, kind: ExitStepKind): boolean {
	const dates = exit.confirmation.dates;
	if (dates === null) return false;
	const isTaken = takenStep(exit.steps, exit.confirmation.id, kind) !== null;
	const isTooLate = kind === kinds.exportReminder && exit.today > dates.exportUntil;
	return !isTaken && !isTooLate && exitStepDueOn(kind, dates) <= exit.today;
}

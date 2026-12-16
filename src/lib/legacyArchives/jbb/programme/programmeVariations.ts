import { dayAfter } from '../contractorsReports/reportDates';
import { draftCostCodesOf } from '../variations/variationLines';
import { keptDayOf, type ProgrammeTask } from './programmeTasks';
import type { ArchivedVariation } from '../variations/archivedVariation';

/** A push the portal recorded a variation as making on one task, in days. */
export type ProgrammeVariationEffect = { variationOrderId: string; programmeTaskId: string; delayDays: number };

/** One push drawn on the ruler, from the task's planned end for the recorded days; firm once the variation is approved. */
export type ProgrammePush = {
	variationId: string;
	displayNumber: string;
	statusName: string;
	programmeTaskId: string;
	taskTitle: string;
	delayDays: number;
	start: string;
	end: string;
	isFirm: boolean;
};

/** A variation as the programme showed it: the tasks it lands on by cost centre, where it was raised or issued, and its pushes. */
export type ProgrammeVariationRow = { variation: ArchivedVariation; costCodes: string[]; landsOn: ProgrammeTask[]; marker: string; pushes: ProgrammePush[] };

/** A task the portal mapped to one cost centre. */
export type ProgrammeTaskCostCentre = { programmeTaskId: string; costCode: string };

/** The programme's kept facts about its variations. */
export type ProgrammeVariationFacts = { costCentres: ProgrammeTaskCostCentre[]; effects: ProgrammeVariationEffect[] };

export function programmeVariationEffectOf(fields: Record<string, string>): ProgrammeVariationEffect {
	return { variationOrderId: fields.VariationOrderId ?? '', programmeTaskId: fields.ProgrammeTaskId ?? '', delayDays: Number(fields.DelayDays ?? '') || 0 };
}

export function programmeTaskCostCentreOf(fields: Record<string, string>): ProgrammeTaskCostCentre {
	return { programmeTaskId: fields.ProgrammeTaskId ?? '', costCode: fields.CostCode ?? '' };
}

/** Every variation but a rejected one, lowest number first, placed against the tasks its cost centres map to. */
export function variationRowsOf(variations: ArchivedVariation[], tasks: ProgrammeTask[], facts: ProgrammeVariationFacts): ProgrammeVariationRow[] {
	const onTheProgramme = variations.filter((variation) => !variation.isRejected);
	const inNumberOrder = [...onTheProgramme].sort((first, second) => first.number - second.number);
	return inNumberOrder.map((variation) => variationRowOf(variation, tasks, facts));
}

function variationRowOf(variation: ArchivedVariation, tasks: ProgrammeTask[], facts: ProgrammeVariationFacts): ProgrammeVariationRow {
	const costCodes = costCodesOf(variation);
	const landsOn = tasksMappedTo(costCodes, tasks, facts.costCentres);
	const marker = keptDayOf(variation.issuedAt || variation.createdAt);
	const effects = facts.effects.filter((effect) => effect.variationOrderId === variation.variationId);
	const pushes = effects.flatMap((effect) => pushesOf(effect, variation, tasks));
	return { variation, costCodes, landsOn, marker, pushes };
}

function tasksMappedTo(costCodes: string[], tasks: ProgrammeTask[], costCentres: ProgrammeTaskCostCentre[]): ProgrammeTask[] {
	const wanted = new Set(costCodes.map((code) => code.toLowerCase()));
	const mapped = costCentres.filter((mapping) => wanted.has(mapping.costCode.toLowerCase()));
	const mappedTaskIds = new Set(mapped.map((mapping) => mapping.programmeTaskId));
	return tasks.filter((task) => mappedTaskIds.has(task.programmeTaskId));
}

/** The variation's cost centres: its primary code, then one per line of its staged build-up, each once. */
export function costCodesOf(variation: ArchivedVariation): string[] {
	const named = [variation.costCode, ...draftCostCodesOf(variation)].map((code) => code.trim()).filter((code) => code !== '');
	const byLowerCase = new Map<string, string>();
	for (const code of named) if (!byLowerCase.has(code.toLowerCase())) byLowerCase.set(code.toLowerCase(), code);
	return [...byLowerCase.values()];
}

function pushesOf(effect: ProgrammeVariationEffect, variation: ArchivedVariation, tasks: ProgrammeTask[]): ProgrammePush[] {
	const task = tasks.find((candidate) => candidate.programmeTaskId === effect.programmeTaskId);
	if (task === undefined) return [];
	const { variationId, displayNumber, statusName, isApproved } = variation;
	const { delayDays } = effect;
	const placed = { start: task.plannedEnd, end: dayAfter(task.plannedEnd, delayDays), isFirm: isApproved };
	return [{ variationId, displayNumber, statusName, programmeTaskId: task.programmeTaskId, taskTitle: task.title, delayDays, ...placed }];
}

/** Where a variation lands, in the programme's own words. */
export function landsOnTextOf(row: ProgrammeVariationRow): string {
	const { costCodes, landsOn } = row;
	if (costCodes.length === 0) return 'No cost centre yet — lands nowhere until it is priced';
	if (landsOn.length === 0) return `No task mapped to ${costCodes.join(', ')}`;
	return `Lands on ${landsOn.map((task) => task.title).join(', ')}`;
}

/** Every push recorded on one task, whichever variation made it. */
export function pushesOnTask(rows: ProgrammeVariationRow[], programmeTaskId: string): ProgrammePush[] {
	return rows.flatMap((row) => row.pushes).filter((push) => push.programmeTaskId === programmeTaskId);
}

import { breachRecorded, correctionAdded, decisionKept } from '$lib/components/deadlines/breachLogWords';
import { addBreachCorrection, decideBreachReport, recordDataBreach, unknownBreach } from '$lib/server/dataBreaches/breachLogCommands';
import { findBreachRecord, findBreachRecords } from '$lib/server/dataBreaches/keptDataBreaches';
import { readText } from '../actionTypes';
import { describeBreachLog, describeBreachRecord } from './describeBreachLog';
import type { ModuleActionDefinition } from '../organisationModuleGate';

type ModuleRun = ModuleActionDefinition['run'];

function keeperOf(caller: { accountId: string }, organisation: { id: string }) {
	return { organisationId: organisation.id, accountId: caller.accountId };
}

export const listBreachesRun: ModuleRun = async (caller, _input, organisation) => {
	const records = await findBreachRecords(caller.supabase, organisation.id);
	return describeBreachLog(organisation.name, records, new Date());
};

export const breachRecordRun: ModuleRun = async (caller, input, organisation) => {
	const record = await findBreachRecord(caller.supabase, organisation.id, readText(input, 'breachId'));
	if (record === null) return unknownBreach;
	return describeBreachRecord(record, new Date());
};

export const recordBreachRun: ModuleRun = async (caller, input, organisation) => {
	const kept = await recordDataBreach(caller.supabase, keeperOf(caller, organisation), input, new Date());
	if (typeof kept === 'string') return kept;
	return `${breachRecorded} breachId ${kept.breachId}.`;
};

export const correctBreachRun: ModuleRun = async (caller, input, organisation) => {
	const kept = await addBreachCorrection(caller.supabase, keeperOf(caller, organisation), readText(input, 'breachId'), input);
	if (typeof kept === 'string') return kept;
	return `${correctionAdded} breachId ${kept.breachId}.`;
};

export const decideBreachRun: ModuleRun = async (caller, input, organisation) => {
	const kept = await decideBreachReport(caller.supabase, keeperOf(caller, organisation), readText(input, 'breachId'), input, new Date());
	if (typeof kept === 'string') return kept;
	return `${decisionKept} breachId ${kept.breachId}.`;
};

import { ukClockAt } from '$lib/data/ukClock';
import { entriesClearedWords, entryAdded, entryChanged, entryRenewed } from '$lib/components/deadlines/renewalsRegisterWords';
import { isOutOfDate } from '$lib/data/renewalsRegister/renewalStanding';
import { clearOutOfDateEntries } from '$lib/server/renewalsRegister/clearOutOfDateEntries';
import { renewRegisterEntry } from '$lib/server/renewalsRegister/renewRegisterEntry';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { addRenewalEntry, changeRenewalEntry } from '$lib/server/renewalsRegister/saveRenewalEntry';
import { readText, readTextList } from '../actionTypes';
import { describeOutOfDateRenewals, describeRenewalsRegister } from './describeRenewalsRegister';
import type { ModuleActionDefinition } from '../organisationModuleGate';

type ModuleRun = ModuleActionDefinition['run'];

function today(): string {
	return ukClockAt(new Date()).date;
}

export const listRenewalsRun: ModuleRun = async (caller, _input, organisation) => {
	const register = await readRenewalsRegister(caller.supabase, organisation.id, today());
	return describeRenewalsRegister(organisation.name, register);
};

export const addRenewalEntryRun: ModuleRun = async (caller, input, organisation) => {
	const keeper = { organisationId: organisation.id, accountId: caller.accountId };
	const saved = await addRenewalEntry(caller.supabase, keeper, input);
	if (typeof saved === 'string') return saved;
	return `${entryAdded} entryId ${saved.entryId}.`;
};

export const changeRenewalEntryRun: ModuleRun = async (caller, input, organisation) => {
	const keeper = { organisationId: organisation.id, accountId: caller.accountId };
	const saved = await changeRenewalEntry(caller.supabase, keeper, readText(input, 'entryId'), input);
	if (typeof saved === 'string') return saved;
	return `${entryChanged} entryId ${saved.entryId}.`;
};

export const renewRenewalEntryRun: ModuleRun = async (caller, input, organisation) => {
	const keeper = { organisationId: organisation.id, accountId: caller.accountId };
	const saved = await renewRegisterEntry(caller.supabase, keeper, input);
	if (typeof saved === 'string') return saved;
	return `${entryRenewed} The new row is entryId ${saved.entryId}.`;
};

export const listOutOfDateRun: ModuleRun = async (caller, _input, organisation) => {
	const { rows } = await readRenewalsRegister(caller.supabase, organisation.id, today());
	return describeOutOfDateRenewals(organisation.name, rows.filter((row) => isOutOfDate(row.standing)));
};

export const clearOutOfDateRun: ModuleRun = async (caller, input, organisation) => {
	const keeper = { organisationId: organisation.id, accountId: caller.accountId };
	const entryIds = readTextList(input, 'entryIds');
	if (entryIds === null) return 'entryIds is a list of row ids.';
	const cleared = await clearOutOfDateEntries(caller.supabase, keeper, entryIds, today());
	if (typeof cleared === 'string') return cleared;
	return entriesClearedWords(cleared);
};

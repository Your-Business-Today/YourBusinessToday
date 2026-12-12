import { entryAdded, entryChanged } from '$lib/components/deadlines/renewalsRegisterWords';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import { addRenewalEntry, changeRenewalEntry } from '$lib/server/renewalsRegister/saveRenewalEntry';
import { readText } from '../actionTypes';
import { describeRenewalsRegister } from './describeRenewalsRegister';
import type { ModuleActionDefinition } from '../organisationModuleGate';

type ModuleRun = ModuleActionDefinition['run'];

export const listRenewalsRun: ModuleRun = async (caller, _input, organisation) => {
	const register = await readRenewalsRegister(caller.supabase, organisation.id);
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

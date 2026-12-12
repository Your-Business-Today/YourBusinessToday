import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { deadlinesOrganisationField } from './companyDeadlineSchemas';
import { registerEntryIdField, renewalEntryFields, renewalEntryRequired } from './renewalRegisterSchemas';
import { addRenewalEntryRun, changeRenewalEntryRun, listRenewalsRun } from './renewalRegisterRuns';
import type { McpAction } from '../actionTypes';

const organisationOnly = objectSchema({ organisationId: deadlinesOrganisationField }, ['organisationId']);
const entryInput = objectSchema({ organisationId: deadlinesOrganisationField, ...renewalEntryFields }, ['organisationId', ...renewalEntryRequired]);
const changedEntryInput = objectSchema({ organisationId: deadlinesOrganisationField, entryId: registerEntryIdField, ...renewalEntryFields }, ['organisationId', 'entryId', ...renewalEntryRequired]);
const keepingGuidance = 'Ask the person rather than guess any date or owner. Whoever owns a row keeps it up to date; YBT renews nothing and raises no task for it.';

export const renewalRegisterActions: McpAction[] = [
	moduleAction('deadlines', {
		name: 'read_renewals_register',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: false,
		summary: "read an organisation's renewals register: its own and its suppliers' insurance, accreditations, memberships, vehicle tax and MOT and software subscriptions, each with its expiry, owner and document",
		inputSchema: organisationOnly,
		run: listRenewalsRun
	}),
	moduleAction('deadlines', {
		name: 'add_renewal_register_entry',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "add something that expires to an organisation's renewals register, ours or a named supplier's, with its expiry, owner and document",
		guidance: keepingGuidance,
		inputSchema: entryInput,
		run: addRenewalEntryRun
	}),
	moduleAction('deadlines', {
		name: 'change_renewal_register_entry',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "correct a row on an organisation's renewals register; every field is given again as it should stand",
		guidance: keepingGuidance,
		inputSchema: changedEntryInput,
		run: changeRenewalEntryRun
	})
];

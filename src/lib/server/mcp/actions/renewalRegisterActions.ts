import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { deadlinesOrganisationField } from './companyDeadlineSchemas';
import { clearedEntryIdsField, registerEntryIdField, renewalEntryFields, renewalEntryRequired, renewalFields } from './renewalRegisterSchemas';
import { addRenewalEntryRun, changeRenewalEntryRun, clearOutOfDateRun, listOutOfDateRun, listRenewalsRun, renewRenewalEntryRun } from './renewalRegisterRuns';
import type { McpAction } from '../actionTypes';

const organisationOnly = objectSchema({ organisationId: deadlinesOrganisationField }, ['organisationId']);
const entryInput = objectSchema({ organisationId: deadlinesOrganisationField, ...renewalEntryFields }, ['organisationId', ...renewalEntryRequired]);
const changedEntryInput = objectSchema({ organisationId: deadlinesOrganisationField, entryId: registerEntryIdField, ...renewalEntryFields }, ['organisationId', 'entryId', ...renewalEntryRequired]);
const renewalInput = objectSchema({ organisationId: deadlinesOrganisationField, ...renewalFields }, ['organisationId', 'entryId', 'expiresOn']);
const clearInput = objectSchema({ organisationId: deadlinesOrganisationField, entryIds: clearedEntryIdsField }, ['organisationId', 'entryIds']);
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
,
	moduleAction('deadlines', {
		name: 'renew_renewal_register_entry',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "renew a row of an organisation's renewals register: a new row with its later expiry replaces it, and the old row waits to be cleared",
		guidance: keepingGuidance,
		inputSchema: renewalInput,
		run: renewRenewalEntryRun
	}),
	moduleAction('deadlines', {
		name: 'list_out_of_date_renewals',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: false,
		summary: "list the rows of an organisation's renewals register that are out of date today: renewed by a later row, or expired with no renewal",
		inputSchema: organisationOnly,
		run: listOutOfDateRun
	}),
	moduleAction('deadlines', {
		name: 'clear_out_of_date_renewals',
		area: 'deadlines',
		audience: 'everyone',
		isWrite: true,
		summary: "clear out-of-date rows from an organisation's renewals register in one pass; they are kept, not deleted, and stay in its export",
		guidance: 'Clear only the rows the person agrees to: list_out_of_date_renewals first, and show them.',
		inputSchema: clearInput,
		run: clearOutOfDateRun
	})
];

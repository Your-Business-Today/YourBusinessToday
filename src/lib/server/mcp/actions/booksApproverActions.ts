import type { SupabaseClient } from '@supabase/supabase-js';
import { describeRecordApprovers } from '$lib/data/books/approvers/describeRecordApprovers';
import { isApproverRole, isChoosableRecordKind } from '$lib/data/books/approvers/recordApprovers';
import { recordApproverRefusals } from '$lib/data/books/approvers/recordApproverRefusals';
import { chooseApprover } from '$lib/server/books/approvers/chosenApprovers';
import { readRecordApprovers } from '$lib/server/books/approvers/readRecordApprovers';
import { canManageOrganisation } from '../organisationAccess';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import { booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { approverRoleField, recordKindField } from './booksApproverFields';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

const refusedWith = (reason: string) => `${booksRefusalOpenings.changing} ${reason}`;

const askBeforeChoosing =
	'Change it only when the person names the kind of record and who must approve it. Read the answer back to them: ' +
	'it names the people who hold that role today. A pay run always needs a director and cannot be changed.';

async function describeApproversOf(supabase: SupabaseClient, organisation: Organisation): Promise<string> {
	return describeRecordApprovers(organisation.name, await readRecordApprovers(supabase, organisation.id));
}

async function setApprover(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation): Promise<string> {
	const kind = readText(input, 'recordKind');
	const role = readText(input, 'approverRole');
	if (!isChoosableRecordKind(kind)) return refusedWith(recordApproverRefusals.kindNotChoosable);
	if (!isApproverRole(role)) return refusedWith(recordApproverRefusals.roleNotKnown);
	if (!canManageOrganisation(caller, organisation)) return refusedWith(recordApproverRefusals.notAManager);
	await chooseApprover(caller.supabase, { organisationId: organisation.id, kind, role, setBy: caller.accountId });
	return `Saved. ${await describeApproversOf(caller.supabase, organisation)}`;
}

export const booksApproverActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_record_approvers',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'read who must approve invoices, bills and pay runs at an organisation, and who holds that role today',
		guidance: 'Give the person each kind of record with who approves it, as the answer says.',
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) => describeApproversOf(caller.supabase, organisation)
	}),
	moduleAction('books', {
		name: 'set_record_approver',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "choose who must approve an organisation's invoices or bills: nobody, a manager or a director (managers only)",
		guidance: askBeforeChoosing,
		inputSchema: objectSchema(
			{ organisationId: booksOrganisationField, recordKind: recordKindField, approverRole: approverRoleField },
			['organisationId', 'recordKind', 'approverRole']
		),
		run: setApprover
	})
];

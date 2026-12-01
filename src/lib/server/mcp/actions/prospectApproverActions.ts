import { findOrganisationMember, getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { findProspectApprovers } from '$lib/server/clients/prospectApprovers';
import { manageableOrganisation, notAnOrganisationManager } from '../organisationAccess';
import { mayApproveProspects } from '$lib/data/prospectApproval';
import { objectSchema, readText, textField } from '../actionTypes';
import { organisationIdField } from './organisationDetailsFields';
import { setProspectApprover } from '$lib/server/organisations/setProspectApprover';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const notAnApprover = 'Only someone who already approves leads to Prospect on that organisation can change who does.';
const nobodyOfThatName = 'Nobody of that name is on the organisation. Call read_organisation for its people.';

export const prospectApproverActions: McpAction[] = [
	{
		name: 'set_prospect_approver',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: 'name someone on an organisation as able to approve its leads to Prospect, or stop them being able to',
		guidance:
			'Moving a lead to Prospect approves it as worth serving. While an organisation names no approver, any of ' +
			'its staff may make that move; once it names one, only those named may, and only they may name another.',
		inputSchema: objectSchema(
			{
				organisationId: organisationIdField,
				member: textField('Their account id or email, as read_organisation gives it'),
				approvesProspects: { type: 'boolean', description: 'true to let them approve leads to Prospect, false to stop them' }
			},
			['organisationId', 'member', 'approvesProspects']
		),
		run: async (caller, input) => changeApprover(caller, input)
	}
];

async function changeApprover(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	const approverIds = await findProspectApprovers(caller.supabase, organisation.id);
	if (!mayApproveProspects(approverIds, caller.accountId)) return notAnApprover;
	const members = await getMembersOfOrganisation(caller.supabase, organisation.id);
	const member = findOrganisationMember(members, readText(input, 'member'));
	if (member === null) return nobodyOfThatName;
	const approvesProspects = input.approvesProspects === true;
	await setProspectApprover(caller.supabase, organisation.id, member.id, approvesProspects);
	const standing = approvesProspects ? 'can now approve' : 'can no longer approve';
	return `${member.name} ${standing} ${organisation.name}'s leads to Prospect.`;
}

import { validateRecordId } from '$lib/data/isUuid';
import { describeLinkedBusiness } from '$lib/data/selfDeclaredBusiness/linkedBusinessSentence';
import { yourBusinessTodayOrganisationId } from '$lib/server/organisations/yourBusinessTodayOrganisation';
import { isRefusal, type Refusal } from '$lib/server/portal/portalFormReading';
import { listSelfConnectedBusinesses, type SelfConnectedBusiness } from '$lib/server/selfDeclaredBusiness/selfConnectedBusinesses';
import {
	addSelfConnectedAsLead,
	linkSelfConnectedToLead,
	type LinkedSelfConnectedBusiness
} from '$lib/server/selfDeclaredBusiness/linkSelfConnectedBusiness';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const businessField = textField('The organisation the business opened for itself, as list_self_connected_businesses gives it');

const linkingGuidance =
	'A business that connected by itself is held to its own brain, domain and workflow map, within limits, until staff ' +
	'put it on the Leads register. Link it to the lead it already is, or add it as a new lead marked as connected by ' +
	'itself. Either way its organisation, with the brain it built, becomes the lead\'s, and its login is no longer held ' +
	'or limited. A company already on the register is never joined to it by itself: staff choose.';

export const selfConnectedBusinessActions: McpAction[] = [
	{
		name: 'list_self_connected_businesses',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary: 'list the businesses that connected by themselves and wait for staff to link them to a lead',
		guidance: linkingGuidance,
		inputSchema: objectSchema({}, []),
		run: async () => describeSelfConnectedBusinesses(await listSelfConnectedBusinesses())
	},
	{
		name: 'link_self_connected_business',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'link a business that connected by itself to its lead on the register, so its brain becomes the lead\'s',
		guidance: linkingGuidance,
		inputSchema: objectSchema({ organisationId: businessField, clientId: textField('The lead, as list_clients gives its id') }, [
			'organisationId',
			'clientId'
		]),
		run: async (caller, input) => linkByInput(caller, input)
	},
	{
		name: 'add_self_connected_business_as_lead',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'add a business that connected by itself to the Leads register as a new lead, and link it',
		guidance: linkingGuidance,
		inputSchema: objectSchema({ organisationId: businessField }, ['organisationId']),
		run: async (caller, input) => addByInput(caller, input)
	}
];

async function linkByInput(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisationId = readText(input, 'organisationId');
	const clientId = readText(input, 'clientId');
	const refusal = validateRecordId('organisationId', organisationId) ?? validateRecordId('clientId', clientId);
	if (refusal !== null) return refusal;
	return answer(await linkSelfConnectedToLead({ organisationId, clientId, actorAccountId: caller.accountId }));
}

async function addByInput(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisationId = readText(input, 'organisationId');
	const refusal = validateRecordId('organisationId', organisationId);
	if (refusal !== null) return refusal;
	const keptByOrganisationId = await yourBusinessTodayOrganisationId(caller.supabase);
	const addition = { supabase: caller.supabase, organisationId, keptByOrganisationId, actorAccountId: caller.accountId };
	return answer(await addSelfConnectedAsLead(addition));
}

function answer(linked: LinkedSelfConnectedBusiness | Refusal): string {
	if (isRefusal(linked)) return linked.refusal;
	return `${describeLinkedBusiness(linked)} Lead id ${linked.leadId}, organisation id ${linked.organisationId}.`;
}

function describeSelfConnectedBusinesses(businesses: SelfConnectedBusiness[]): string {
	if (businesses.length === 0) return 'No business that connected by itself is waiting to be linked.';
	return businesses.map(describeBusiness).join('\n');
}

function describeBusiness(business: SelfConnectedBusiness): string {
	const { companyName, companyNumber, organisationId, acceptedName, acceptedRole, acceptedAt } = business;
	return `- ${companyName} (company ${companyNumber}), organisationId ${organisationId}: terms accepted by ${acceptedName}, ${acceptedRole}, at ${acceptedAt}`;
}

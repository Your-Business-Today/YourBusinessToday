import { validateRecordId } from '$lib/data/isUuid';
import { trimmedText } from '$lib/data/trimmedText';
import { openLeadOrganisation } from '$lib/server/onboarding/openLeadOrganisation';
import { isRefusal } from '$lib/server/portal/portalFormReading';
import { filingsThatOpenALeadsOrganisation, leadClientField } from './leadOrganisationFiling';
import { moduleOrganisationField } from './organisationModuleGate';
import type { McpCaller } from './resolveMcpCaller';

type ActionInput = Record<string, unknown>;

export const leadOpeningRefusals = {
	nameOne: `Name the business by ${moduleOrganisationField}, or a lead with no organisation yet by ${leadClientField}. Nothing was filed.`,
	notBoth: `Give ${moduleOrganisationField} or ${leadClientField}, not both. Nothing was filed.`,
	staffOnly: `Only Your Business Today's staff file for a lead by ${leadClientField}. Give the ${moduleOrganisationField} of your own organisation. Nothing was filed.`
} as const;

/**
 * The input a filing runs on: as given when it names its organisation, else with the organisation of the lead it
 * names, opened now if the lead had none. Answers the refusal when it names neither, both, or a lead that cannot be opened.
 */
export async function withLeadsOrganisation(caller: McpCaller, actionName: string, input: ActionInput): Promise<ActionInput | string> {
	if (!filingsThatOpenALeadsOrganisation.has(actionName)) return input;
	const clientId = trimmedText(input[leadClientField]);
	const organisationId = trimmedText(input[moduleOrganisationField]);
	const namesALead = clientId !== '';
	const namesAnOrganisation = organisationId !== '';
	if (namesALead && namesAnOrganisation) return leadOpeningRefusals.notBoth;
	if (namesAnOrganisation) return input;
	if (!namesALead) return leadOpeningRefusals.nameOne;
	return inputForLead(caller, clientId, input);
}

async function inputForLead(caller: McpCaller, clientId: string, input: ActionInput): Promise<ActionInput | string> {
	if (!caller.isStaff) return leadOpeningRefusals.staffOnly;
	const idRefusal = validateRecordId(leadClientField, clientId);
	if (idRefusal !== null) return idRefusal;
	const opened = await openLeadOrganisation({ clientId, organisationId: null, actorAccountId: caller.accountId });
	if (isRefusal(opened)) return opened.refusal;
	const { [leadClientField]: _lead, ...filed } = input;
	const { organisation } = opened;
	return { ...filed, [moduleOrganisationField]: organisation.id };
}

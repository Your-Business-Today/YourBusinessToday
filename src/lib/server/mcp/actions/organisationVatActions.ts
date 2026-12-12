import { manageableOrganisation, notAnOrganisationManager } from '../organisationAccess';
import { objectSchema, readText, textField } from '../actionTypes';
import { organisationIdField } from './organisationDetailsFields';
import { saveVatSetup } from '$lib/server/organisations/saveVatSetup';
import { describeVatSetup, validateVatSetup } from '$lib/data/vat/vatSetup';
import { everyVatRate } from '$lib/data/vat/vatRates';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const vatGuidance =
	'An organisation sets its VAT up once, here or in the VAT section of its Details tab, and its invoices charge VAT from it. ' +
	'Not registered: its invoices carry no VAT and no number. Registered: give its UK VAT number (GB then 9 or 12 digits, no ' +
	'spaces) and the rate its lines start at, which a line can still change. read_organisation says how it stands now.';

const vatSetupFields = {
	organisationId: organisationIdField,
	isVatRegistered: { type: 'boolean', description: 'True when the organisation is registered for VAT' },
	vatNumber: textField('Its UK VAT registration number, such as GB123456789; leave out when it is not registered'),
	defaultVatRate: { type: 'string', enum: everyVatRate, description: 'The rate its invoice lines start at' }
};

export const organisationVatActions: McpAction[] = [
	{
		name: 'change_vat_setup',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: 'set up whether an organisation you manage is VAT registered, its VAT number and the rate its invoice lines start at',
		guidance: vatGuidance,
		inputSchema: objectSchema(vatSetupFields, ['organisationId', 'isVatRegistered', 'defaultVatRate']),
		run: async (caller, input) => changeVatSetup(caller, input)
	}
];

async function changeVatSetup(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	const setup = validateVatSetup(input);
	if (typeof setup === 'string') return setup;
	await saveVatSetup(caller.supabase, organisation.id, setup);
	return `${organisation.name} saved. ${describeVatSetup(setup)}`;
}

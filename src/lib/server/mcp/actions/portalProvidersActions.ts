import { heldPortals, type HeldPortal } from '$lib/data/trustAndSecurity/portalProviders';
import { portalProvidersFields } from '$lib/data/trustAndSecurity/portalProvidersRules';
import { ukClockAt } from '$lib/data/ukClock';
import { readPortalProviders } from '$lib/server/trustFacts/readPortalProviders';
import { recordPortalProviders } from '$lib/server/trustFacts/recordPortalProviders';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const portalProvidersGuidance =
	'Section 7 of the trust and security page at /security names each client portal that is being built or is in use with its own providers, ' +
	'since no two portals connect to the same systems (James, 13 Dec 2026). Read them from the portal itself, through its own connector ' +
	'(its integration or system status reads, and its connections such as Xero, Microsoft 365, Dwellant or OneTrace), never from memory or another portal. ' +
	'Name each provider, what it sees and where, and say no more than Annex C and the privacy statement allow. ' +
	'Recording again replaces them. Past their lapse date they come off the page, and whoever recorded them gets a to-do to check them again.';

export const portalProvidersActions: McpAction[] = [
	{
		name: 'read_portal_providers',
		area: 'support',
		audience: 'staff',
		isWrite: false,
		summary:
			'each client portal the trust and security page names, with its project id and its own providers as recorded, when they were checked and whether they have lapsed',
		guidance: portalProvidersGuidance,
		inputSchema: objectSchema({}),
		run: readProviders
	},
	{
		name: 'record_portal_providers',
		area: 'support',
		audience: 'admin',
		isWrite: true,
		summary:
			"record one client portal's own providers for the trust and security page, read from the portal's own connections, with the day they were checked and when they lapse",
		guidance: portalProvidersGuidance,
		inputSchema: objectSchema(
			{
				[portalProvidersFields.projectId]: textField("The portal's project id, from read_portal_providers"),
				[portalProvidersFields.statement]: textField(
					'Each provider, what it sees and where, as the page should say it, at most 1000 characters'
				),
				[portalProvidersFields.evidenceAddress]: textField('The https:// address where the portal shows its connections, if any'),
				[portalProvidersFields.lastCheckedOn]: textField('The day they were last checked, as YYYY-MM-DD'),
				[portalProvidersFields.lapsesOn]: textField('The day to check them again by, as YYYY-MM-DD; leave out when they do not lapse')
			},
			[portalProvidersFields.projectId, portalProvidersFields.statement, portalProvidersFields.lastCheckedOn]
		),
		run: recordProviders
	}
];

async function readProviders(caller: McpCaller): Promise<string> {
	const today = ukClockAt(new Date()).date;
	const portals = heldPortals(await readPortalProviders(caller.supabase), today);
	return portals.map(describePortal).join('\n') || 'No client portal is being built or in use, so the page names none.';
}

function describePortal(portal: HeldPortal): string {
	const heading = `- ${portal.portalName} (project ${portal.projectId})`;
	const { providers } = portal;
	if (providers === null) return `${heading}: not recorded yet, shown as still to confirm`;
	const lapse = providers.lapsesOn === null ? 'does not lapse' : `lapses ${providers.lapsesOn}`;
	const standing = portal.hasLapsed ? ' LAPSED, off the page' : '';
	return `${heading}: ${providers.statement} (checked ${providers.lastCheckedOn}, ${lapse})${standing}`;
}

async function recordProviders(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const given = Object.fromEntries(Object.values(portalProvidersFields).map((field) => [field, readText(input, field)]));
	const recorded = await recordPortalProviders(caller.supabase, given, caller.accountId);
	if (typeof recorded === 'string') return `${recorded} Nothing was recorded.`;
	return `Recorded the portal's providers: ${recorded.statement} They show on /security from now on.`;
}

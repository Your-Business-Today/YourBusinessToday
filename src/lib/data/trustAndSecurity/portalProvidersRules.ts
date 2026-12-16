import { checkedFactLimits, checkedFactRefusals, validateCheckedFactParts } from './checkedFactRules';
import type { PortalProviders } from './portalProviders';

/** The limits of portal_providers (0481), stated once for the form, the connector and the migration. */
export const portalProvidersLimits = {
	longestStatement: 1000,
	...checkedFactLimits
} as const;

export const portalProvidersFields = {
	projectId: 'projectId',
	statement: 'statement',
	evidenceAddress: 'evidenceAddress',
	lastCheckedOn: 'lastCheckedOn',
	lapsesOn: 'lapsesOn'
} as const;

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const portalProvidersRefusals = {
	portalMissing: 'Say which portal, by its project id.',
	notAPortal: 'That project is not a client portal that is running.',
	statementMissing: 'Say which providers handle the portal’s data, what each sees and where.',
	statementTooLong: `The providers can take at most ${portalProvidersLimits.longestStatement} characters.`,
	...checkedFactRefusals
} as const;

/** The portal's providers checked against their columns, or the sentence saying which part does not fit. Nothing is cut to fit. */
export function validatePortalProviders(given: Record<string, string>): PortalProviders | string {
	const projectId = (given[portalProvidersFields.projectId] ?? '').trim();
	const statement = (given[portalProvidersFields.statement] ?? '').trim();
	if (!uuid.test(projectId)) return portalProvidersRefusals.portalMissing;
	if (statement === '') return portalProvidersRefusals.statementMissing;
	if (statement.length > portalProvidersLimits.longestStatement) return portalProvidersRefusals.statementTooLong;
	const parts = validateCheckedFactParts(
		(given[portalProvidersFields.evidenceAddress] ?? '').trim(),
		(given[portalProvidersFields.lastCheckedOn] ?? '').trim(),
		(given[portalProvidersFields.lapsesOn] ?? '').trim()
	);
	if (typeof parts === 'string') return parts;
	return { projectId, statement, ...parts };
}

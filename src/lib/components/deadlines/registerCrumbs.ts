import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
import { registerTitle } from './renewalsRegisterWords';
import type { Crumb } from '$lib/components/workspace/projectCrumbs';
import type { RenewalEntryValues } from './renewalEntryValues';

/** The trail to a page under the register: the organisation, then the register. */
export function registerCrumbsFor(organisation: { id: string; name: string }): Crumb[] {
	return [...organisationCrumbsFor(organisation), { label: registerTitle, href: `/organisations/${organisation.id}/deadlines/register` }];
}

/** What was typed before a refusal, so the form keeps it; else the values it started with. */
export function typedValuesOf(typed: Record<string, unknown> | undefined, started: RenewalEntryValues): RenewalEntryValues {
	if (typed === undefined) return started;
	const typedText = (field: keyof RenewalEntryValues) => String(typed[field] ?? started[field]);
	return { kind: typedText('kind'), title: typedText('title'), holder: typedText('holder'), supplierName: typedText('supplierName'), expiresOn: typedText('expiresOn'), owner: typedText('owner'), documentId: typedText('documentId') };
}

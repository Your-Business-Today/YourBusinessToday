import { wordsFor } from './archivedProjectWords';
import type { ArchivedProject } from './archivedProject';

/** Who a project corresponded with, by the number its export keeps. */
export const partyKindNames: Record<string, string> = { '0': 'Client', '1': 'Architect' };

/** A project contact's role, in the portal's words. */
export const contactRoleNames: Record<string, string> = {
	'0': 'Client',
	'1': 'Architect',
	'2': 'Consultant',
	'3': 'Engineer',
	'4': 'Contractor',
	'5': 'Other'
};

/** How a contact was copied on issued documents. */
export const contactRoutingNames: Record<string, string> = { '0': 'Off', '1': 'To', '2': 'CC', '3': 'BCC' };

/** The sentence that says who a project corresponded with: "Corresponds with the client." */
export function correspondentSentenceOf(project: ArchivedProject): string {
	const { fields } = project;
	const partyKind = wordsFor(partyKindNames, fields.PartyKind ?? '');
	return `Corresponds with the ${partyKind.toLowerCase()}.`;
}

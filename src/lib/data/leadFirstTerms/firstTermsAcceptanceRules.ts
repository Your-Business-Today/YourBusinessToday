/** The limits of lead_first_terms_links (0330), stated once for the page, its form and the migration. */
export const firstTermsLimits = { longestName: 120, longestRole: 120, longestVersion: 20 } as const;

export const firstTermsFields = { name: 'acceptedName', role: 'acceptedRole' } as const;

/** Who accepted the first terms, as the lead typed it. */
export type FirstTermsAcceptanceGiven = { acceptedName: string; acceptedRole: string };

export const firstTermsRefusals = {
	nameMissing: 'Give your own name to accept.',
	nameTooLong: `Your name can be at most ${firstTermsLimits.longestName} characters.`,
	roleMissing: 'Give your role in the business to accept.',
	roleTooLong: `Your role can be at most ${firstTermsLimits.longestRole} characters.`
} as const;

/** The name and role checked against their columns, or the sentence saying which does not fit. Nothing is cut to fit. */
export function validateFirstTermsAcceptance(given: Record<string, string>): FirstTermsAcceptanceGiven | string {
	const acceptedName = (given[firstTermsFields.name] ?? '').trim();
	const acceptedRole = (given[firstTermsFields.role] ?? '').trim();
	if (acceptedName === '') return firstTermsRefusals.nameMissing;
	if (acceptedName.length > firstTermsLimits.longestName) return firstTermsRefusals.nameTooLong;
	if (acceptedRole === '') return firstTermsRefusals.roleMissing;
	if (acceptedRole.length > firstTermsLimits.longestRole) return firstTermsRefusals.roleTooLong;
	return { acceptedName, acceptedRole };
}

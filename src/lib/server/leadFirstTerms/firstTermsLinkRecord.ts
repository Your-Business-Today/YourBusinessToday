import type { FirstTermsAcceptance, FirstTermsLink } from '$lib/data/leadFirstTerms/firstTermsLink';

export const firstTermsLinksTable = 'lead_first_terms_links';

export const firstTermsLinkColumns = 'id, client_id, terms_version, token, made_at, accepted_name, accepted_role, accepted_at';

export function parseFirstTermsLinkRow(row: Record<string, unknown>): FirstTermsLink {
	return {
		id: row.id as string,
		clientId: row.client_id as string,
		termsVersion: row.terms_version as string,
		token: row.token as string,
		madeAt: row.made_at as string,
		acceptance: acceptanceOf(row)
	};
}

function acceptanceOf(row: Record<string, unknown>): FirstTermsAcceptance | null {
	const acceptedAt = (row.accepted_at ?? null) as string | null;
	if (acceptedAt === null) return null;
	return { acceptedName: row.accepted_name as string, acceptedRole: row.accepted_role as string, acceptedAt };
}

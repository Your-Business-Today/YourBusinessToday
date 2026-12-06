import { companyConnectorAddressOf } from '$lib/server/oauth/connectorAddress';
import { publicConnectorAddress } from '$lib/onboarding/onboarding';
import type { NamedCompany } from '$lib/server/owed/companyScope';

/** The connector address fixed to one company, as read_organisation gives it, and where it is added. */
export function companyConnectorLine(company: NamedCompany): string {
	const address = companyConnectorAddressOf(publicConnectorAddress, company.id);
	return (
		`Connector address for ${company.name} alone: ${address} — add it as a connector in the Claude Project kept ` +
		`for ${company.name}, and the lists through it show only ${company.name}'s work.`
	);
}

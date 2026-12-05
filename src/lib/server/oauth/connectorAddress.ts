import { protectedResourcePath } from './oauthSettings';

const companyConnectorSegment = 'organisations';

/** The connector lives on the same site as the portal, so its address is the site's own. */
export function connectorAddressFor(url: URL): string {
	return `${url.origin}${protectedResourcePath}`;
}

/** The connector fixed to one company: the plain address, or its path, with the company's organisation id after it. */
export function companyConnectorAddressOf(plainAddress: string, organisationId: string): string {
	return `${plainAddress}/${companyConnectorSegment}/${organisationId}`;
}

/** The address an organisation's page shows for the connector fixed to it, on the site the page is read at. */
export function companyConnectorAddressFor(url: URL, organisationId: string): string {
	return companyConnectorAddressOf(connectorAddressFor(url), organisationId);
}

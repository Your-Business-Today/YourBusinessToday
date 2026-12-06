import { describe, expect, it } from 'vitest';
import { companyConnectorAddressFor, connectorAddressFor } from './connectorAddress';
import { companyConnectorDoor } from '$lib/server/mcp/connectorDoors';
import { protectedResourceMetadata, protectedResourceMetadataAddress } from './oauthSettings';

const millbrookId = '3a9e7c10-0000-4000-8000-00000000000a';
const origin = 'https://yourbusiness.today';

describe('connectorAddressFor', () => {
	it('gives a portal visitor the site connector', () => {
		const portalUrl = new URL('https://yourbusiness.today/portal/connect');
		expect(connectorAddressFor(portalUrl)).toBe('https://yourbusiness.today/api/mcp');
	});
});

describe('the connector address fixed to one company', () => {
	it('is the address an organisation’s page shows, on the site the page is read at', () => {
		const organisationPage = new URL(`https://yourbusiness.today/organisations/${millbrookId}`);
		const address = companyConnectorAddressFor(organisationPage, millbrookId);
		expect(address).toBe(`https://yourbusiness.today/api/mcp/organisations/${millbrookId}`);
	});

	it('publishes protected-resource metadata naming that address, so a connector added there signs in to it', () => {
		const { resourcePath } = companyConnectorDoor(millbrookId);
		const metadata = protectedResourceMetadata(origin, resourcePath);
		expect(metadata.resource).toBe(`${origin}/api/mcp/organisations/${millbrookId}`);
		expect(metadata.authorization_servers).toEqual([origin]);
	});

	it('places that metadata under the well-known path of the address, as the plain address’s is', () => {
		const { resourcePath } = companyConnectorDoor(millbrookId);
		const metadataAddress = protectedResourceMetadataAddress(origin, resourcePath);
		expect(metadataAddress).toBe(`${origin}/.well-known/oauth-protected-resource/api/mcp/organisations/${millbrookId}`);
		expect(protectedResourceMetadata(origin).resource).toBe(`${origin}/api/mcp`);
	});
});

import { callerFixedToCompany } from './companyConnection';
import { companyConnectorAddressOf } from '$lib/server/oauth/connectorAddress';
import { protectedResourcePath } from '$lib/server/oauth/oauthSettings';
import type { ConnectorDoor } from './connectorDoor';

/** The plain connector address: every company the caller works for. */
export const plainConnectorDoor: ConnectorDoor = {
	resourcePath: protectedResourcePath,
	admit: async (caller) => caller
};

/** The connector address fixed to one company: only a caller who reaches that company, and only its work. */
export function companyConnectorDoor(organisationId: string): ConnectorDoor {
	return {
		resourcePath: companyConnectorAddressOf(protectedResourcePath, organisationId),
		admit: (caller) => callerFixedToCompany(caller, organisationId)
	};
}

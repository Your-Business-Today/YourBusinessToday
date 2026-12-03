import type { AzureCostAccess } from './azureCostAccess';

const managementScope = 'https://management.azure.com/.default';

const tokenAddress = (tenantId: string): string => `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`;

/** Signs the app registration in to one tenant with its secret and gives the token Azure's management API takes. */
export async function fetchAzureAccessToken(access: AzureCostAccess, tenantId: string): Promise<string> {
	const form = new URLSearchParams({
		grant_type: 'client_credentials',
		client_id: access.clientId,
		client_secret: access.clientSecret,
		scope: managementScope
	});
	const response = await fetch(tokenAddress(tenantId), { method: 'POST', body: form });
	const answer = (await response.json()) as { access_token?: string; error_description?: string };
	if (response.ok && answer.access_token !== undefined) return answer.access_token;
	throw new Error(`Azure refused the sign-in to tenant ${tenantId}: ${answer.error_description ?? response.statusText}`);
}

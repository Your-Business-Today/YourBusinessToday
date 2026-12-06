import { supportedClientAuthenticationMethods } from './readClientRegistration';

export const protectedResourcePath = '/api/mcp';
export const authorizePath = '/oauth/authorize';
export const tokenPath = '/oauth/token';
export const registrationPath = '/oauth/register';

export const accessTokenLifetimeSeconds = 3600;
export const refreshTokenLifetimeSeconds = 5_184_000;
export const authorizationCodeLifetimeSeconds = 300;

export const supportedScope = 'ybt';
export const supportedCodeChallengeMethod = 'S256';

export function authorizationServerMetadata(origin: string): Record<string, unknown> {
	return {
		issuer: origin,
		authorization_endpoint: `${origin}${authorizePath}`,
		token_endpoint: `${origin}${tokenPath}`,
		registration_endpoint: `${origin}${registrationPath}`,
		scopes_supported: [supportedScope],
		response_types_supported: ['code'],
		grant_types_supported: ['authorization_code', 'refresh_token'],
		code_challenge_methods_supported: [supportedCodeChallengeMethod],
		token_endpoint_auth_methods_supported: supportedClientAuthenticationMethods
	};
}

/** The metadata a client reads to sign in to a connector address: the plain one, or one fixed to a company. */
export function protectedResourceMetadata(origin: string, resourcePath = protectedResourcePath): Record<string, unknown> {
	return {
		resource: `${origin}${resourcePath}`,
		authorization_servers: [origin],
		scopes_supported: [supportedScope],
		bearer_methods_supported: ['header']
	};
}

/** Where a client finds the metadata of a connector address, as RFC 9728 places it and the 401 points to it. */
export function protectedResourceMetadataAddress(origin: string, resourcePath: string): string {
	return `${origin}/.well-known/oauth-protected-resource${resourcePath}`;
}

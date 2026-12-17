import { env } from '$env/dynamic/private';
import { HmrcEnvironment } from '$lib/data/books/hmrc/hmrcConnection';

/** The Vercel settings that hold YBT's own application on HMRC's Developer Hub, and which HMRC it talks to. */
export const HmrcSettingNames = { clientId: 'HMRC_CLIENT_ID', clientSecret: 'HMRC_CLIENT_SECRET', environment: 'HMRC_ENVIRONMENT' } as const;


const apiBases: Record<HmrcEnvironment, string> = {
	sandbox: 'https://test-api.service.hmrc.gov.uk',
	production: 'https://api.service.hmrc.gov.uk'
};

/** YBT's application on HMRC's Developer Hub and the HMRC it is registered with. */
export type HmrcAccess = { clientId: string; clientSecret: string; environment: HmrcEnvironment; apiBase: string };

/** What the VAT page and the connector say while YBT is not registered with HMRC, naming the settings it needs. */
export const hmrcAccessNotSetUp =
	`YBT is not registered with HMRC yet: the site needs the Vercel settings ${HmrcSettingNames.clientId} and ${HmrcSettingNames.clientSecret} ` +
	`from YBT's application on HMRC's Developer Hub (the task "Register YBT on HMRC's Developer Hub and put its sandbox keys in Vercel" sets them).`;

/** YBT's HMRC application as set in Vercel, on HMRC's sandbox unless HMRC_ENVIRONMENT says production, or null while it is not set. */
export function readHmrcAccess(): HmrcAccess | null {
	const clientId = env[HmrcSettingNames.clientId] ?? '';
	const clientSecret = env[HmrcSettingNames.clientSecret] ?? '';
	if (clientId === '' || clientSecret === '') return null;
	const isProduction = env[HmrcSettingNames.environment] === HmrcEnvironment.production;
	const environment = isProduction ? HmrcEnvironment.production : HmrcEnvironment.sandbox;
	return { clientId, clientSecret, environment, apiBase: apiBases[environment] };
}

/** The deployed commit HMRC is told YBT's version is, or the words for a build that is not deployed. */
export function vendorVersionOfThisDeploy(): string {
	return env.VERCEL_GIT_COMMIT_SHA ?? 'not-deployed';
}

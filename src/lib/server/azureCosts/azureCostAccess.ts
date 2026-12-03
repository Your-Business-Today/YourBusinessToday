import { env } from '$env/dynamic/private';

/** The Vercel settings that hold the read-only app registration and the subscriptions it reads. */
export const AzureCostSettingNames = {
	tenantId: 'AZURE_COSTS_TENANT_ID',
	clientId: 'AZURE_COSTS_CLIENT_ID',
	clientSecret: 'AZURE_COSTS_CLIENT_SECRET',
	subscriptions: 'AZURE_COSTS_SUBSCRIPTION_IDS'
} as const;

/** One subscription the app registration reads, in the tenant that holds it. */
export type AzureSubscription = { tenantId: string; subscriptionId: string };

/** The app registration's sign-in and every subscription whose costs it reads. */
export type AzureCostAccess = { clientId: string; clientSecret: string; subscriptions: AzureSubscription[] };

const entrySeparator = ',';
const tenantSeparator = '/';

/** What a reading says while the settings are not all in place, naming each one. */
export const azureAccessNotSetUp =
	'Read-only access to Azure costs is not set up yet: the site needs the Vercel settings ' +
	`${Object.values(AzureCostSettingNames).join(', ')} (the infrastructure task "Give YBT read-only access to the costs in YBT's Azure" sets them). ` +
	`${AzureCostSettingNames.subscriptions} lists each subscription, as tenant/subscription for one in another tenant, such as Jewel's.`;

/** The access set in Vercel, or null while any setting is missing. */
export function readAzureCostAccess(): AzureCostAccess | null {
	const tenantId = env[AzureCostSettingNames.tenantId] ?? '';
	const clientId = env[AzureCostSettingNames.clientId] ?? '';
	const clientSecret = env[AzureCostSettingNames.clientSecret] ?? '';
	const subscriptions = subscriptionsOf(env[AzureCostSettingNames.subscriptions] ?? '', tenantId);
	const isSetUp = tenantId !== '' && clientId !== '' && clientSecret !== '' && subscriptions.length > 0;
	if (!isSetUp) return null;
	return { clientId, clientSecret, subscriptions };
}

/** Each subscription in the setting: its id alone, in the app registration's own tenant, or tenant/subscription. */
export function subscriptionsOf(setting: string, homeTenantId: string): AzureSubscription[] {
	const entries = setting.split(entrySeparator).map((entry) => entry.trim());
	return entries.filter((entry) => entry !== '').map((entry) => subscriptionOf(entry, homeTenantId));
}

function subscriptionOf(entry: string, homeTenantId: string): AzureSubscription {
	const [first, second] = entry.split(tenantSeparator).map((part) => part.trim());
	if (second === undefined) return { tenantId: homeTenantId, subscriptionId: first };
	return { tenantId: first, subscriptionId: second };
}

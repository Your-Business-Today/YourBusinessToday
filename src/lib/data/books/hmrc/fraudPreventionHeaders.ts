import type { BrowserFacts } from './browserFacts';

/** Where the call came from and went to: the person's public address as YBT's server saw it, when, and YBT's own address. */
export type ConnectionFacts = { clientPublicIp: string; collectedAt: string; vendorPublicIp: string | null };

/** Everything HMRC's fraud prevention headers are made from, for one call made because one person pressed. */
export type FraudPreventionFacts = { browser: BrowserFacts; connection: ConnectionFacts; accountId: string; vendorVersion: string };

export const vendorProductName = 'Your Business Today';
const vendorKey = 'your-business-today';
const webAppViaServer = 'WEB_APP_VIA_SERVER';

/**
 * The headers HMRC's fraud prevention rules require for a web app whose server calls HMRC, as HMRC's specification
 * writes each value. Gov-Client-Public-Port is left out: the hosting does not pass the person's source port on.
 */
export function fraudPreventionHeadersOf(facts: FraudPreventionFacts): Record<string, string> {
	const { browser, connection } = facts;
	const headers: Record<string, string> = {
		'Gov-Client-Connection-Method': webAppViaServer,
		'Gov-Client-Browser-Do-Not-Track': String(browser.isDoNotTrackOn),
		'Gov-Client-Browser-JS-User-Agent': browser.userAgent,
		'Gov-Client-Device-ID': browser.deviceId,
		'Gov-Client-Public-IP': connection.clientPublicIp,
		'Gov-Client-Public-IP-Timestamp': connection.collectedAt,
		'Gov-Client-Screens': keyValuesOf({ width: browser.screenWidth, height: browser.screenHeight, 'scaling-factor': browser.scalingFactor, 'colour-depth': browser.colourDepth }),
		'Gov-Client-Timezone': browser.timezone,
		'Gov-Client-User-IDs': keyValuesOf({ [vendorKey]: facts.accountId }),
		'Gov-Client-Window-Size': keyValuesOf({ width: browser.windowWidth, height: browser.windowHeight }),
		'Gov-Vendor-Product-Name': encodeURIComponent(vendorProductName),
		'Gov-Vendor-Version': keyValuesOf({ [vendorKey]: facts.vendorVersion })
	};
	return { ...headers, ...vendorAddressHeadersOf(connection) };
}

function vendorAddressHeadersOf(connection: ConnectionFacts): Record<string, string> {
	if (connection.vendorPublicIp === null) return {};
	const forwarded = keyValuesOf({ by: connection.vendorPublicIp, for: connection.clientPublicIp });
	return { 'Gov-Vendor-Public-IP': connection.vendorPublicIp, 'Gov-Vendor-Forwarded': forwarded };
}

function keyValuesOf(pairs: Record<string, string | number>): string {
	return Object.entries(pairs)
		.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
		.join('&');
}

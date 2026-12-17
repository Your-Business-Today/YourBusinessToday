import { isIP } from 'node:net';
import { validateBrowserFacts } from '$lib/data/books/hmrc/browserFacts';
import type { FraudPreventionFacts } from '$lib/data/books/hmrc/fraudPreventionHeaders';
import { vendorVersionOfThisDeploy } from '$lib/server/books/hmrc/hmrcAccess';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { textField } from '../actionTypes';
import { browserFactsSchema } from './browserFactsSchema';

/** Why only the VAT page calls HMRC, said on every HMRC action so a Claude never makes the facts up. */
export const hmrcGuidance =
	"HMRC's fraud prevention rules have every call carry facts about the person's own browser and connection, so only the books' VAT page " +
	'calls HMRC: it gathers them when the person presses there. Never make one up. Through the connector, give what HMRC last gave the ' +
	'books with the list actions, and ask the person to press on the VAT page for a fresh call.';

/** The facts of the person's browser and connection every HMRC action takes, as the VAT page's press gathers them. */
export const hmrcConnectionFields = {
	browser: browserFactsSchema,
	clientPublicIp: textField("The person's public IP address, as YBT's server saw their press"),
	vendorPublicIp: textField('Leave out, or the public IP address the person reached YBT at')
};

export const hmrcConnectionRequired = ['browser', 'clientPublicIp'];

/** The facts as HMRC's headers are built from, each checked, or a refusal naming the field. */
export function fraudPreventionFactsOf(input: Record<string, unknown>, accountId: string): FraudPreventionFacts {
	const browser = validateBrowserFacts(input.browser);
	if (typeof browser === 'string') throw new BooksRefusal(browser);
	const clientPublicIp = String(input.clientPublicIp ?? '');
	if (isIP(clientPublicIp) === 0) throw new BooksRefusal('clientPublicIp is not an IP address.');
	const vendorPublicIp = input.vendorPublicIp === undefined ? null : String(input.vendorPublicIp);
	if (vendorPublicIp !== null && isIP(vendorPublicIp) === 0) throw new BooksRefusal('vendorPublicIp is not an IP address.');
	const connection = { clientPublicIp, collectedAt: new Date().toISOString(), vendorPublicIp };
	return { browser, connection, accountId, vendorVersion: vendorVersionOfThisDeploy() };
}

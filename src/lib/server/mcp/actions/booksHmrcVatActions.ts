import { isIP } from 'node:net';
import { ukClockAt } from '$lib/data/ukClock';
import { validateBrowserFacts } from '$lib/data/books/hmrc/browserFacts';
import type { FraudPreventionFacts } from '$lib/data/books/hmrc/fraudPreventionHeaders';
import { vendorVersionOfThisDeploy } from '$lib/server/books/hmrc/hmrcAccess';
import { readVatObligationsFromHmrc } from '$lib/server/books/hmrc/readVatObligationsFromHmrc';
import { findVatObligations } from '$lib/server/books/hmrc/vatObligations';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { browserFactsSchema } from './browserFactsSchema';
import { describeVatObligations } from './describeVatObligations';

const hmrcGuidance =
	"HMRC's fraud prevention rules have every call carry facts about the person's own browser and connection, so only the books' VAT page " +
	'reads from HMRC: it gathers them when the person presses Read from HMRC. Never make one up. Through the connector, give the obligations ' +
	'last read with list_vat_obligations, and ask the person to press Read from HMRC on the VAT page for a fresh reading.';

export const booksHmrcVatActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_vat_obligations',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'list the VAT periods HMRC expects a return for, open and fulfilled, as HMRC last gave them to the books',
		guidance: hmrcGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () =>
				describeVatObligations(organisation.name, await findVatObligations(caller.supabase, organisation.id))
			)
	}),
	moduleAction('books', {
		name: 'read_vat_obligations_from_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "read an organisation's VAT obligations for the last year from HMRC and keep them in its books",
		guidance: hmrcGuidance,
		inputSchema: objectSchema(
			{
				organisationId: booksOrganisationField,
				browser: browserFactsSchema,
				clientPublicIp: textField("The person's public IP address, as YBT's server saw their press"),
				vendorPublicIp: textField('Leave out, or the public IP address the person reached YBT at')
			},
			['organisationId', 'browser', 'clientPublicIp']
		),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const facts = fraudPreventionFactsOf(input, caller.accountId);
				const today = ukClockAt(new Date()).date;
				const obligations = await readVatObligationsFromHmrc(caller.supabase, organisation.id, facts, today);
				return describeVatObligations(organisation.name, obligations);
			})
	})
];

function fraudPreventionFactsOf(input: Record<string, unknown>, accountId: string): FraudPreventionFacts {
	const browser = validateBrowserFacts(input.browser);
	if (typeof browser === 'string') throw new BooksRefusal(browser);
	const clientPublicIp = String(input.clientPublicIp ?? '');
	if (isIP(clientPublicIp) === 0) throw new BooksRefusal('clientPublicIp is not an IP address.');
	const vendorPublicIp = input.vendorPublicIp === undefined ? null : String(input.vendorPublicIp);
	if (vendorPublicIp !== null && isIP(vendorPublicIp) === 0) throw new BooksRefusal('vendorPublicIp is not an IP address.');
	const connection = { clientPublicIp, collectedAt: new Date().toISOString(), vendorPublicIp };
	return { browser, connection, accountId, vendorVersion: vendorVersionOfThisDeploy() };
}

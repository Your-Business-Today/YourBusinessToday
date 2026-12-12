import type { LeadQuote, LeadQuoteLine, LeadQuoteVersion } from '$lib/data/leadQuoteRules';
import type { RegisterQuote } from '$lib/data/quotes/registerQuote';
import { quoteFeeWords } from '$lib/data/quotes/quoteFeeWords';
import { quoteTotalFactsOf } from '$lib/data/quotes/quoteTotalFacts';
import { totalsOfQuote } from '$lib/data/leadQuoteTotals';
import { quoteStandingWords } from '$lib/data/quotes/quoteStanding';

export const noQuoteFiled = 'No quote filed yet. File one with file_lead_quote on the person\'s yes.';

/** A quote in full for a Claude: its dates, its lines in order with their fees, its totals, its terms and its versions. */
export function describeLeadQuote(clientName: string, quote: LeadQuote, versions: LeadQuoteVersion[]): string {
	const standsUntil = quote.validUntil === null ? '' : `, stands until ${quote.validUntil}`;
	return [
		`${clientName}: ${quote.title}, version ${quote.version} of ${versions.length}, prepared ${quote.preparedOn}${standsUntil}`,
		quote.introduction === '' ? null : `Introduction: ${quote.introduction}`,
		'',
		'Lines, in order:',
		...quote.lines.map(describeLine),
		'',
		describeTotals(quote),
		quote.terms === '' ? null : `Terms: ${quote.terms}`
	]
		.filter((line) => line !== null)
		.join('\n');
}

/** The one line read_client gives about a lead's quote. */
export function describeLatestQuote(quote: LeadQuote | null): string {
	if (quote === null) return `Quote: ${noQuoteFiled}`;
	return `Quote: ${quote.title}, version ${quote.version}, prepared ${quote.preparedOn}. ${describeTotals(quote)} read_lead_quote gives it in full.`;
}

function describeLine(line: LeadQuoteLine, index: number): string {
	const parts = [line.delivers, line.timing].filter((part) => part !== '');
	const detail = parts.length === 0 ? '' : ` — ${parts.join(' — ')}`;
	return `${index + 1}. ${line.name}${detail} — ${quoteFeeWords(line)}`;
}

function describeTotals(quote: LeadQuote): string {
	const { dayRates } = totalsOfQuote(quote.lines);
	const added = quoteTotalFactsOf(quote.lines).map(({ label, value }) => `${label}: ${value}.`);
	const listed = dayRates.length === 0 ? [] : [`Day rates: ${dayRates.map((line) => `${line.name} ${quoteFeeWords(line)}`).join('; ')}.`];
	return [...added, ...listed].join(' ');
}

/** The register's companies for a Claude, each with its latest quote or that it has none, by the id read_lead_quote takes. */
export function describeRegisterQuotes(organisationName: string, quotes: RegisterQuote[]): string {
	if (quotes.length === 0) return `${organisationName}'s register holds no companies yet.`;
	const lines = quotes.map(({ clientId, clientName, latest }) => {
		const standing = latest === null ? 'no quote yet' : `version ${latest.version}, ${latest.title}, ${quoteStandingWords[latest.standing]}`;
		return `- ${clientName} (clientId ${clientId}): ${standing}`;
	});
	return [`${organisationName}'s register, ${quotes.length} compan${quotes.length === 1 ? 'y' : 'ies'}:`, ...lines].join('\n');
}

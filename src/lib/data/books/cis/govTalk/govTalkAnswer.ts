/** Where a message stands with the Transaction Engine, as its answer's Qualifier says. */
export const GovTalkStanding = { acknowledged: 'acknowledgement', answered: 'response', refused: 'error' } as const;
export type GovTalkStanding = (typeof GovTalkStanding)[keyof typeof GovTalkStanding];

/** One error HMRC or the Gateway raised, by its number and in its own words. */
export type GovTalkError = { number: string; text: string };

/** What the Transaction Engine answered: where the message stands, its correlation id, where and when to ask again, and any errors. */
export type GovTalkAnswer = {
	standing: GovTalkStanding;
	correlationId: string;
	pollAddress: string | null;
	pollIntervalSeconds: number;
	errors: GovTalkError[];
	body: string;
	bodyXml: string;
};

const standings: string[] = Object.values(GovTalkStanding);
const smallestPollIntervalSeconds = 10;

const firstOf = (xml: string, tag: string) => new RegExp(`<(?:\\w+:)?${tag}\\b[^>]*>([\\s\\S]*?)</(?:\\w+:)?${tag}>`).exec(xml)?.[1] ?? '';
const allOf = (xml: string, tag: string) => [...xml.matchAll(new RegExp(`<(?:\\w+:)?${tag}\\b[^>]*>([\\s\\S]*?)</(?:\\w+:)?${tag}>`, 'g'))].map((found) => found[1]);
const textOf = (xml: string) => xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

/** The Transaction Engine's answer read from its XML, or why it cannot be read. HMRC's answers have a fixed shape, so a few tags are enough. */
export function govTalkAnswerOf(xml: string): GovTalkAnswer | string {
	const standing = firstOf(xml, 'Qualifier').trim();
	if (!standings.includes(standing)) return `The Transaction Engine's answer has no Qualifier YBT knows: "${standing}".`;
	const pollTag = /<(?:\w+:)?ResponseEndPoint\b([^>]*)>([^<]*)</.exec(xml);
	const interval = Number(/PollInterval=["“”]?(\d+)/.exec(pollTag?.[1] ?? '')?.[1] ?? smallestPollIntervalSeconds);
	const bodyXml = firstOf(xml, 'Body');
	const errors = allOf(xml, 'Error').map((error) => ({ number: textOf(firstOf(error, 'Number')), text: textOf(firstOf(error, 'Text')) }));
	return {
		standing: standing as GovTalkStanding,
		correlationId: firstOf(xml, 'CorrelationID').trim(),
		pollAddress: pollTag?.[2]?.trim() || null,
		pollIntervalSeconds: Math.max(interval, smallestPollIntervalSeconds),
		errors,
		body: textOf(bodyXml),
		bodyXml
	};
}

/** The errors in words, each with its number, for the person to act on. */
export function govTalkErrorWordsOf(errors: GovTalkError[]): string {
	return errors.map((error) => `${error.number}: ${error.text}`).join('; ');
}

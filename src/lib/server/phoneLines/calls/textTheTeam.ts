import { ringGroupOf } from '$lib/data/phoneLines/callWay';
import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
import { sendTexts } from './twilioTexts';

/**
 * Texts everyone the line rings first, from the line's own number, so they all know how a call went. A text that
 * fails is let go: it never holds up or breaks the call. Answers how many texts were sent; none until the Twilio
 * account id and auth token are both set.
 */
export async function textTheTeam(line: PhoneLine, words: string): Promise<number> {
	return sendTexts(line.number, ringGroupOf(line).map((number) => ({ to: number, body: words })));
}

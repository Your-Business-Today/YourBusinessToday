import { approachTestLimits, validateApproachTestLabel, type ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';
import { readText, textField } from '../actionTypes';

const { firstRound, lastRound, longestVersion } = approachTestLimits;

/** The round and version an email can be given wherever a Claude writes or labels it, both optional. */
export const testLabelProperties = {
	testRound: { type: 'integer', minimum: firstRound, maximum: lastRound, description: `The test round the email belongs to, ${firstRound} to ${lastRound}; leave out for none` },
	testVersion: textField(`The version of the wording it tries, such as C1, at most ${longestVersion} characters; leave out for none`)
};

/** The round and version a Claude sent, checked against their columns, or the refusal naming the one that does not fit. */
export function readTestLabelSent(input: Record<string, unknown>): ApproachTestLabel | string {
	return validateApproachTestLabel(readText(input, 'testRound'), readText(input, 'testVersion'));
}

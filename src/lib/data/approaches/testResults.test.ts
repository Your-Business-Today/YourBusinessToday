import { describe, expect, it } from 'vitest';
import { describeTestResults, replyRateOf, tallyTestResults, type TestedEmail } from './testResults';

const email = (round: number | null, version: string | null, hasReplied = false, hasMeeting = false): TestedEmail => ({
	label: { round, version },
	hasReplied,
	hasMeeting
});

describe('sent emails counted by test round and version', () => {
	it('counts sent, replied and meetings booked for each round and version', () => {
		const results = tallyTestResults([email(1, 'C1', true, true), email(1, 'C1'), email(1, 'C2', true), email(1, 'C1', true)]);
		expect(results).toEqual([
			{ round: 1, version: 'C1', sent: 3, replied: 2, meetingsBooked: 1 },
			{ round: 1, version: 'C2', sent: 1, replied: 1, meetingsBooked: 0 }
		]);
	});

	it('puts the earliest round first and an email with no round last', () => {
		const results = tallyTestResults([email(null, 'C9'), email(3, 'B'), email(2, 'A')]);
		expect(results.map(({ round, version }) => ({ round, version }))).toEqual([
			{ round: 2, version: 'A' },
			{ round: 3, version: 'B' },
			{ round: null, version: 'C9' }
		]);
	});

	it('gives the reply rate as a whole percentage', () => {
		const [result] = tallyTestResults([email(1, 'C1', true), email(1, 'C1'), email(1, 'C1')]);
		expect(replyRateOf(result)).toBe('33%');
	});

	it('reads as one line per round and version for a Claude', () => {
		expect(describeTestResults([])).toContain('No sent email');
		expect(describeTestResults(tallyTestResults([email(2, 'C1', true, true)]))).toContain('- Round 2, C1: 1 sent, 1 replied (100%), 1 meeting(s) booked');
	});
});

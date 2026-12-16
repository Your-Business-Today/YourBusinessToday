import { describeTestLabel, type ApproachTestLabel } from './approachTestLabel';

/** One sent email carrying a test label, and what came of it on the Pipeline. */
export type TestedEmail = { label: ApproachTestLabel; hasReplied: boolean; hasMeeting: boolean };

/** One round and version: how many of its emails went, how many were replied to, and how many booked a meeting. */
export type TestResult = { label: ApproachTestLabel; sent: number; replied: number; meetingsBooked: number };

const wholePercent = 100;
const unnumberedLast = Number.MAX_SAFE_INTEGER;

function keyOf({ round, version }: ApproachTestLabel): string {
	return `${round ?? ''}|${version ?? ''}`;
}

function inOrder(first: TestResult, second: TestResult): number {
	const roundGap = (first.label.round ?? unnumberedLast) - (second.label.round ?? unnumberedLast);
	if (roundGap !== 0) return roundGap;
	return (first.label.version ?? '').localeCompare(second.label.version ?? '');
}

function counted(result: TestResult, email: TestedEmail): TestResult {
	const replied = result.replied + (email.hasReplied ? 1 : 0);
	const meetingsBooked = result.meetingsBooked + (email.hasMeeting ? 1 : 0);
	return { ...result, sent: result.sent + 1, replied, meetingsBooked };
}

/** The sent emails counted by round and version, the earliest round first and an email with no round last. */
export function tallyTestResults(emails: TestedEmail[]): TestResult[] {
	const byLabel = new Map<string, TestResult>();
	for (const email of emails) {
		const key = keyOf(email.label);
		const result = byLabel.get(key) ?? { label: email.label, sent: 0, replied: 0, meetingsBooked: 0 };
		byLabel.set(key, counted(result, email));
	}
	return [...byLabel.values()].sort(inOrder);
}

/** The share of a round and version's emails that were replied to, as a whole percentage. */
export function replyRateOf({ sent, replied }: TestResult): string {
	const rate = sent === 0 ? 0 : Math.round((replied / sent) * wholePercent);
	return `${rate}%`;
}

/** The results as a Claude reads them, one round and version to a line. */
export function describeTestResults(results: TestResult[]): string {
	if (results.length === 0) return 'No sent email carries a test round or version yet.';
	const lines = results.map((result) => {
		const { sent, replied, meetingsBooked } = result;
		return `- ${describeTestLabel(result.label)}: ${sent} sent, ${replied} replied (${replyRateOf(result)}), ${meetingsBooked} meeting(s) booked`;
	});
	return ['Sent emails by test round and version. Replied counts the replies recorded on the Pipeline.', ...lines].join('\n');
}

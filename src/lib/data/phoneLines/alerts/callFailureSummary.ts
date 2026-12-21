import { callSeconds, type ArchivedCall } from '../archivedCall';
import { failureKindOf, isFailedCall, isShortHangUp } from './callFailures';

/** A call as the failure summary reads it: the call, and whether anything was said on it. */
export type SummarisedCall = ArchivedCall & { hasTranscript: boolean };

/** The company's calls at a glance, as the overview row of jewel-telephony's SUMMARY.md counted them. */
export type CallFailureOverview = {
	calls: number;
	normal: number;
	failed: number;
	failurePercent: number | null;
	medianSeconds: number | null;
	emptyTranscripts: number;
	shortHangUps: number;
};

/** One way calls failed: how often, on which lines, and when last. */
export type FailureKind = { endedReason: string; count: number; lineCodes: string[]; lastSeenAt: string };

export type CallFailureSummary = { overview: CallFailureOverview; kinds: FailureKind[] };

const wholePercent = 100;

function medianOf(numbers: number[]): number | null {
	const inOrder = [...numbers].sort((first, second) => first - second);
	return inOrder.length === 0 ? null : inOrder[Math.floor(inOrder.length / 2)];
}

function overviewOf(calls: SummarisedCall[]): CallFailureOverview {
	const failed = calls.filter((call) => isFailedCall(call.endedReason)).length;
	const lengths = calls.map(callSeconds).filter((seconds): seconds is number => seconds !== null);
	return {
		calls: calls.length,
		normal: calls.length - failed,
		failed,
		failurePercent: calls.length === 0 ? null : Math.round((failed / calls.length) * wholePercent),
		medianSeconds: medianOf(lengths),
		emptyTranscripts: calls.filter((call) => !call.hasTranscript).length,
		shortHangUps: calls.filter(isShortHangUp).length
	};
}

function kindOf(endedReason: string, failures: SummarisedCall[]): FailureKind {
	const ofKind = failures.filter((call) => failureKindOf(call.endedReason) === endedReason);
	const lineCodes = [...new Set(ofKind.map((call) => call.lineCode))].sort();
	const lastSeenAt = ofKind.map((call) => call.startedAt).sort().at(-1) ?? '';
	return { endedReason, count: ofKind.length, lineCodes, lastSeenAt };
}

/** The company's calls sorted into normal and failed, with each way they failed, the most common first. */
export function callFailureSummary(calls: SummarisedCall[]): CallFailureSummary {
	const failures = calls.filter((call) => isFailedCall(call.endedReason));
	const endings = [...new Set(failures.map((call) => failureKindOf(call.endedReason)))];
	const kinds = endings.map((ending) => kindOf(ending, failures)).sort((first, second) => second.count - first.count);
	return { overview: overviewOf(calls), kinds };
}

import { allowedClockDriftMinutes, errorReportFields, projectErrorLimits } from './projectErrorRules';
import type { ErrorReport } from './projectError';

const { longestWhatFailed, longestWhereFailed, longestRelease, longestSignedInRole } = projectErrorLimits;
const millisecondsInAMinute = 60_000;
const knownFields: string[] = Object.values(errorReportFields);

type Refusal = { refusal: string };

function textOf(report: Record<string, unknown>, field: string): string | Refusal {
	const value = report[field] ?? '';
	if (typeof value !== 'string') return { refusal: `${field} must be text.` };
	return value.trim();
}

function requiredText(report: Record<string, unknown>, field: string, longest: number): string | Refusal {
	const text = textOf(report, field);
	if (typeof text !== 'string') return text;
	const isWithin = text.length >= 1 && text.length <= longest;
	if (!isWithin) return { refusal: `${field} is between 1 and ${longest} characters.` };
	return text;
}

function optionalText(report: Record<string, unknown>, field: string, longest: number): string | Refusal {
	const text = textOf(report, field);
	if (typeof text !== 'string') return text;
	if (text.length > longest) return { refusal: `${field} is at most ${longest} characters.` };
	return text;
}

function occurredAtOf(report: Record<string, unknown>, receivedAt: Date): string | Refusal {
	const field = errorReportFields.occurredAt;
	const written = textOf(report, field);
	if (typeof written !== 'string') return written;
	if (written === '') return receivedAt.toISOString();
	const occurredAt = new Date(written);
	const occurredAtMilliseconds = occurredAt.getTime();
	if (Number.isNaN(occurredAtMilliseconds)) return { refusal: `${field} must be a date and time, such as 2026-12-13T16:30:00Z.` };
	const latestAllowed = receivedAt.getTime() + allowedClockDriftMinutes * millisecondsInAMinute;
	if (occurredAtMilliseconds > latestAllowed) return { refusal: `${field} is in the future: check the reporting system's clock.` };
	return occurredAt.toISOString();
}

function unknownFieldRefusal(report: Record<string, unknown>): Refusal | null {
	const unknown = Object.keys(report).filter((field) => !knownFields.includes(field));
	if (unknown.length === 0) return null;
	return { refusal: `${unknown.join(', ')} is not a field of an error report: send only ${knownFields.join(', ')}.` };
}

/** A project's error report as sent, or a refusal naming the field and its limit: nothing is cut to fit or guessed. */
export function validateErrorReport(report: Record<string, unknown>, receivedAt: Date): ErrorReport | Refusal {
	const unknownField = unknownFieldRefusal(report);
	if (unknownField !== null) return unknownField;
	const read = {
		whatFailed: requiredText(report, errorReportFields.whatFailed, longestWhatFailed),
		whereFailed: requiredText(report, errorReportFields.whereFailed, longestWhereFailed),
		release: optionalText(report, errorReportFields.release, longestRelease),
		signedInRole: optionalText(report, errorReportFields.signedInRole, longestSignedInRole),
		occurredAt: occurredAtOf(report, receivedAt)
	};
	const refused = Object.values(read).find((value): value is Refusal => typeof value !== 'string');
	if (refused !== undefined) return refused;
	return read as ErrorReport;
}

export function isRefusedReport(checked: ErrorReport | Refusal): checked is Refusal {
	return 'refusal' in checked;
}

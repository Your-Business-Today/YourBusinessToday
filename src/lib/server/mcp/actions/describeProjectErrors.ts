import { formatBritishDateTime } from '$lib/data/britishDate';
import { projectErrorStatusLabels } from '$lib/data/projectErrors/projectErrorRules';
import { timesLabel, type ProjectError } from '$lib/data/projectErrors/projectError';

export const nothingReportedYet =
	"Nothing has been reported on this project. Its system reports errors once it has the project's key: make_project_error_key makes one.";

function seenWords(error: ProjectError): string {
	const first = formatBritishDateTime(error.firstSeenAt);
	const last = formatBritishDateTime(error.lastSeenAt);
	return `${timesLabel(error.occurrenceCount)}, first seen ${first}, last seen ${last}`;
}

function reportWords(error: ProjectError): string {
	const release = error.release === '' ? 'no release given' : `release ${error.release}`;
	const role = error.signedInRole === '' ? 'no signed-in role given' : `signed in as ${error.signedInRole}`;
	return `${release}, ${role}`;
}

function errorLine(error: ProjectError): string {
	const status = projectErrorStatusLabels[error.status];
	return `- ${status}: ${error.whatFailed} — at ${error.whereFailed}; ${seenWords(error)}; ${reportWords(error)} (errorId: ${error.id})`;
}

/** A project's error log, one line each, the open errors first and each the most recently seen first. */
export function describeProjectErrors(errors: ProjectError[], projectName: string): string {
	if (errors.length === 0) return nothingReportedYet;
	return [`Errors reported by ${projectName}, open first, the most recently seen first:`, ...errors.map(errorLine)].join('\n');
}

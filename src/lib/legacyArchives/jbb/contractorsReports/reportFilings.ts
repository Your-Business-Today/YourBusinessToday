import { keptDayOf } from './reportDates';

type Fields = Record<string, string>;

const approvedTimesheet = '1';
const notADailyLog = ['Off — ', 'Site notes — '];

/** A worker's daily log the office has not yet approved, which the report holds back; '' when the update prints as written. */
export function heldBackLineOf(update: Fields, workers: Fields[], timesheets: Fields[]): string {
	const author = (update.CreatedByEmail ?? '').toLowerCase();
	const worker = workers.find((fields) => author !== '' && (fields.ContactEmail ?? '').toLowerCase() === author);
	if (worker === undefined) return '';
	const title = update.Title ?? '';
	const isNotADailyLog = notADailyLog.some((opening) => title.startsWith(opening));
	if (isNotADailyLog) return '';
	const workerId = worker.WorkerId ?? '';
	if (isApproved(update, workerId, timesheets)) return '';
	return `Filed by ${worker.Name ?? ''} — not yet approved by the office.`;
}

function isApproved(update: Fields, workerId: string, timesheets: Fields[]): boolean {
	const workDay = keptDayOf(update.WorkDate ?? '');
	return timesheets.some(
		(fields) =>
			fields.Status === approvedTimesheet &&
			fields.WorkerId === workerId &&
			fields.ProjectId === update.ProjectId &&
			keptDayOf(fields.WorkedOn ?? '') === workDay
	);
}

/** An update's words as the report's bullets: one per line, list marks taken off, blank lines dropped. */
export function bulletsOf(description: string): string[] {
	return description
		.split('\n')
		.map((line) => line.trim().replace(/^[-•*–]+/, '').trim())
		.filter((line) => line !== '');
}

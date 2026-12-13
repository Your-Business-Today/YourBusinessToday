import { dayAfter, headingDayOf, isWithin, keptDayOf, weekdayOf } from './reportDates';
import { bulletsOf, heldBackLineOf } from './reportFilings';
import { keptItemsOf, keptObjectOf, propertyOf, textOf, textsOf } from './reportJson';
import type { ArchivedContractorsReport } from './archivedContractorsReport';

type Fields = Record<string, string>;

/** One working day of the report: its heading, each entry's bullets and the photographs it carries. */
export type ReportDay = { day: string; heading: string; entries: string[][]; photoCount: number };

/** What the week's composition reads: the project's updates, their photographs, the workers and their timesheets. */
export type WeekSources = { updates: Fields[]; photos: Fields[]; workers: Fields[]; timesheets: Fields[] };

const saturday = 6;
const sunday = 0;

/** The day the report files a work date under: a weekend is folded back into its Friday. */
export function reportingDayOf(workDate: string): string {
	const weekday = weekdayOf(workDate);
	if (weekday === saturday) return dayAfter(workDate, -1);
	if (weekday === sunday) return dayAfter(workDate, -2);
	return keptDayOf(workDate);
}

/** The week's working days with something recorded, in order, as the report's first section printed them. */
export function reportDaysOf(report: ArchivedContractorsReport, sources: WeekSources): ReportDay[] {
	const selected = new Set(report.selectedUpdateIds);
	const updates = sources.updates
		.filter((fields) => selected.has(fields.ProgressUpdateId ?? '') && isWithin(fields.WorkDate ?? '', report.periodStart, report.periodEnd))
		.sort(byWorkDateThenWritten);
	const days = [...new Set(updates.map((fields) => reportingDayOf(fields.WorkDate ?? '')))].sort();
	const rewritten = rewrittenDaysOf(report.rewriteJson);
	return days.map((day) => {
		const ofDay = updates.filter((fields) => reportingDayOf(fields.WorkDate ?? '') === day);
		return dayOf(day, ofDay, report, sources, rewritten.get(day));
	});
}

function dayOf(day: string, updates: Fields[], report: ArchivedContractorsReport, sources: WeekSources, rewrite: string[] | undefined): ReportDay {
	const heldBack = new Map(updates.map((fields) => [fields.ProgressUpdateId ?? '', heldBackLineOf(fields, sources.workers, sources.timesheets)]));
	const printed = updates.filter((fields) => heldBack.get(fields.ProgressUpdateId ?? '') === '');
	const printedIds = new Set(printed.map((fields) => fields.ProgressUpdateId ?? ''));
	const excluded = new Set(report.excludedPhotoIds);
	const photoCount = sources.photos.filter(
		(fields) => printedIds.has(fields.ProgressUpdateId ?? '') && !excluded.has(fields.ProgressPhotoId ?? '')
	).length;
	const inOrder = updates.map((fields) => {
		const line = heldBack.get(fields.ProgressUpdateId ?? '') ?? '';
		return line === '' ? bulletsOf(fields.Description ?? '') : [line];
	});
	const written = rewrite === undefined ? inOrder : [rewrite];
	const entries = written.filter((bullets) => bullets.length > 0);
	return { day, heading: headingDayOf(day), entries, photoCount };
}

function byWorkDateThenWritten(first: Fields, second: Fields): number {
	return (first.WorkDate ?? '').localeCompare(second.WorkDate ?? '') || (first.CreatedAt ?? '').localeCompare(second.CreatedAt ?? '');
}

function rewrittenDaysOf(rewriteJson: string): Map<string, string[]> {
	const rewrite = keptObjectOf(rewriteJson);
	if (rewrite === null) return new Map();
	const days = propertyOf(rewrite, 'days');
	const items = keptItemsOf(JSON.stringify(Array.isArray(days) ? days : []));
	return new Map(items.map((item) => [keptDayOf(textOf(item, 'date')), textsOf(item, 'bullets')]));
}

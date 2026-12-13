import { counted } from '../requests/requestRegister';
import { cardDayOf } from './progressDates';
import { weatherLineOf } from './progressWeather';
import type { ArchivedProgressPhoto } from './archivedProgressPhoto';

/** One progress update as the portal's ProgressUpdates table kept it, with its photographs and who was named on site. */
export type ArchivedProgressUpdate = {
	progressUpdateId: string;
	projectId: string;
	title: string;
	description: string;
	workDate: string;
	createdAt: string;
	createdByEmail: string;
	weatherLine: string;
	isSiteNotes: boolean;
	onSiteLine: string;
	photos: ArchivedProgressPhoto[];
	photoCount: number;
};

/** The title the site notes page gave the updates it wrote, followed by the author's name. */
export const siteNotesTitleOpening = 'Site notes — ';

/** An update from its archived row; its photographs and names on site are joined by the reader. */
export function archivedProgressUpdateOf(fields: Record<string, string>): ArchivedProgressUpdate {
	const title = fields.Title ?? '';
	return {
		progressUpdateId: fields.ProgressUpdateId ?? '',
		projectId: fields.ProjectId ?? '',
		title,
		description: fields.Description ?? '',
		workDate: fields.WorkDate ?? '',
		createdAt: fields.CreatedAt ?? '',
		createdByEmail: fields.CreatedByEmail ?? '',
		weatherLine: weatherLineOf(fields),
		isSiteNotes: title.startsWith(siteNotesTitleOpening),
		onSiteLine: '',
		photos: [],
		photoCount: 0
	};
}

/** The day an update is for: the day of the works, else the day it was written. */
export function dayOfUpdate(update: ArchivedProgressUpdate): string {
	return update.workDate === '' ? update.createdAt : update.workDate;
}

/** The small line under an update's title, as the card wrote it: "05 Oct 2026 · 2 photos · pm@example". */
export function updateLineOf(update: ArchivedProgressUpdate): string {
	const photos = counted(update.photoCount, 'photo');
	return [cardDayOf(dayOfUpdate(update)), photos, update.createdByEmail].join(' · ');
}

/** Updates newest first by the day they are for, as the Progress page listed them. */
export function newestFirst<Update extends ArchivedProgressUpdate>(updates: Update[]): Update[] {
	return [...updates].sort((first, second) => dayOfUpdate(second).localeCompare(dayOfUpdate(first)));
}

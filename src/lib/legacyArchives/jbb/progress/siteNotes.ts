import { counted } from '../requests/requestRegister';
import type { ArchivedProgressUpdate } from './archivedProgressUpdate';

/** A day's site notes with the site they were written for. */
export type SiteNotesOnSite = ArchivedProgressUpdate & { siteName: string; siteReference: string };

/** Where a day's site notes are read in full: its card on the project's Progress page. */
export function siteNotesHrefOf(notes: ArchivedProgressUpdate): string {
	return `/archive/jbb/projects/${notes.projectId}/progress#update-${notes.progressUpdateId}`;
}

/** The line over the site notes: "4 days of site notes across 2 sites." */
export function siteNotesSummaryOf(siteNotes: ArchivedProgressUpdate[]): string {
	const siteCount = new Set(siteNotes.map((notes) => notes.projectId)).size;
	return `${counted(siteNotes.length, 'day')} of site notes across ${counted(siteCount, 'site')}.`;
}

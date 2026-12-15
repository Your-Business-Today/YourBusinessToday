import type { KeptRow } from '../financials/financialsExport';
import type { StaffNames } from '../activity/staffNames';
import { cardDayOf } from '../progress/progressDates';

/** One note on a project's useful information, as the portal showed it; a site credential the note held is never read. */
export type UsefulInformationNote = {
	noteId: string;
	title: string;
	body: string;
	added: string;
	edited: string;
};

/** A project's useful information, newest first. */
export function usefulInformationNotesOf(notes: KeptRow[], staffNames: StaffNames): UsefulInformationNote[] {
	const sorted = [...notes].sort((first, second) => (second.CreatedAt ?? '').localeCompare(first.CreatedAt ?? ''));
	return sorted.map((note) => usefulInformationNoteOf(note, staffNames));
}

function usefulInformationNoteOf(note: KeptRow, staffNames: StaffNames): UsefulInformationNote {
	const { UsefulInformationNoteId = '', Title = '', Body = '', CreatedAt = '', CreatedByEmail = '', UpdatedAt = '', UpdatedByEmail = '' } = note;
	return {
		noteId: UsefulInformationNoteId,
		title: Title,
		body: Body,
		added: stampOf(CreatedAt, CreatedByEmail, staffNames),
		edited: UpdatedAt === '' ? '' : stampOf(UpdatedAt, UpdatedByEmail, staffNames)
	};
}

function stampOf(keptMoment: string, stamp: string, staffNames: StaffNames): string {
	const who = staffNames(stamp);
	const day = cardDayOf(keptMoment);
	return who === '' ? day : `${day} by ${who}`;
}

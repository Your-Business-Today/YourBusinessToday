import { formatBritishDate } from '$lib/data/britishDate';
import { describeMonth } from '$lib/data/books/monthKey';
import { absenceInWords, absenceSummaryInWords } from '$lib/components/staff/absenceWords';
import { bankHolidaysInWords, offDaysInWords } from '$lib/components/staff/calendarWords';
import type { PersonAbsence } from '$lib/data/staff/absence/personAbsence';
import { rowsOfPeopleOff, type TeamCalendar } from '$lib/data/staff/absence/teamCalendar';
import type { AbsenceSummaries } from '$lib/server/staff/absence/readAbsenceSummaries';
import type { StaffMember } from '$lib/data/staff/staffDetails';

const periodInWords = (period: { start: string; end: string }) => `${formatBritishDate(period.start)} to ${formatBritishDate(period.end)}`;

/** One person's absence, with the ids the other actions take, and their fit notes. */
export function describePersonAbsence(member: StaffMember, absence: PersonAbsence): string {
	const spells = absence.absences.map((spell) => `- ${absenceInWords(spell)} (id: ${spell.id})`);
	const fitNotes = absence.fitNotes.map((document) => `- ${document.title} (id: ${document.id})`);
	return [
		`${member.fullName}'s absence, leave year ${periodInWords(absence.period)}: ${absenceSummaryInWords(absence.summary)}`,
		'Every spell, earliest first:',
		...(spells.length === 0 ? ['- none'] : spells),
		'Fit notes kept on their record:',
		...(fitNotes.length === 0 ? ['- none'] : fitNotes)
	].join('\n');
}

/** Who is off in the month, never saying why. */
export function describeTeamCalendar(calendar: TeamCalendar): string {
	const away = rowsOfPeopleOff(calendar).map((row) => `- ${row.fullName}: ${offDaysInWords(row.offDays)}`);
	return [`Who is off in ${describeMonth(calendar.month)}:`, ...(away.length === 0 ? ['- nobody'] : away), bankHolidaysInWords(calendar.days)].join(
		'\n'
	);
}

/** Each person's absence for the leave year, for directors. */
export function describeAbsenceSummaries(summaries: AbsenceSummaries): string {
	const lines = summaries.people.map(({ member, summary }) => `- ${member.fullName}: ${absenceSummaryInWords(summary)}`);
	return [`Absence for the leave year ${periodInWords(summaries.period)}:`, ...(lines.length === 0 ? ['- nobody on the register'] : lines)].join(
		'\n'
	);
}

import { describe, expect, it } from 'vitest';
import { madeUpActivityTables } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveActivity';
import { projectTables } from '$lib/tests/pageChecks/madeUp/madeUpJbbArchiveProjects';
import { projectActivityOf } from './projectActivity';
import { staffNamesOf } from './staffNames';
import { calendarEventsOf } from '../calendar/calendarEvents';
import { usefulInformationNotesOf } from '../usefulInformation/usefulInformationNotes';

const { DirectoryUsers = [], CalendarEvents = [], UsefulInformationNotes = [], AuditEvents = [], Requests = [], VariationOrders = [], SiteInstructions = [], ValuationInvoices = [] } = madeUpActivityTables;
const [alderRow] = projectTables.Projects ?? [];
const staffNames = staffNamesOf(DirectoryUsers);

describe('the names the archive stamps work with', () => {
	it('reads a login as the first name the directory gave it, else from the address', () => {
		expect(staffNames('PM@made-up.example')).toBe('Pat');
		expect(staffNames('jo.bloggs@made-up.example')).toBe('Jo');
		expect(staffNames('Mail rules')).toBe('Mail rules');
		expect(staffNames('')).toBe('');
	});
});

describe("the archived project's activity", () => {
	const lines = projectActivityOf({ project: alderRow, auditEvents: AuditEvents, requests: Requests, variations: VariationOrders, siteInstructions: SiteInstructions, claims: ValuationInvoices }, staffNames);

	it('lists every line newest first, leaving out what the feed never showed', () => {
		expect(lines.map((line) => line.what)).toEqual(['marked On hold', 'VI-0001 paid', 'raised claim VI-0001', 'raised SI-0003', 'raised V7', 'raised RFI-001', 'set up the project']);
	});

	it('puts each line on the UK clock with who did it', () => {
		const [newest] = lines;
		expect(newest).toEqual(expect.objectContaining({ day: '04/11', moment: '4 Nov 2026, 14:02', who: 'Pat' }));
	});
});

describe('the archived calendars', () => {
	it('lists the events soonest first, a company event marked and named for no project', () => {
		const events = calendarEventsOf(CalendarEvents, new Map([['mu-project-alder', 'Alder Row']]), staffNames);
		const [delivery, interview] = events;
		expect(delivery).toEqual(expect.objectContaining({ reference: 'CAL-0001', kind: 'Delivery', time: '08:30', project: 'Alder Row', isClientVisible: true, isCompanyEvent: false, bookedBy: 'Pat' }));
		expect(interview).toEqual(expect.objectContaining({ kind: 'Meeting', project: '', isCompanyEvent: true, lastDay: '07 Oct 2026' }));
	});
});

describe('the archived useful information', () => {
	it('shows each note with who added it and never its credential', () => {
		const [note] = usefulInformationNotesOf(UsefulInformationNotes, staffNames);
		expect(note).toEqual({ noteId: 'mu-note-1', title: 'Made-up key safe', body: 'Made-up code by the side gate', added: '01 Jun 2026 by Pat', edited: '' });
	});
});

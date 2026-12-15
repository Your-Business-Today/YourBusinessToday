import { jbbArchiveActivityHolding } from '../madeUp/madeUpJbbArchiveActivity';
import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import type { PageAgreement } from './pageAgreement';

const recordsAreOnlyRead = 'The activity, events and notes are as the portal kept them; nothing is booked, edited or added from here.';
const alderRow = '/archive/jbb/projects/mu-project-alder';

const activityVisit = (name: string, address: string, mustShow: string[]) => ({
	name,
	address,
	isSignedIn: true,
	isEmpty: false,
	madeUp: jbbArchiveActivityHolding,
	mustShow,
	mustOffer: [],
	rowsAreOnlyRead: recordsAreOnlyRead
});

export const jbbArchiveProjectActivityAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/activity',
	agreed: "Everything the portal recorded on a project, newest first, each line the day, who and what, as the project's activity feed showed it.",
	visits: [activityVisit("the project's activity", `${alderRow}/activity`, ['04/11', 'Pat:', 'marked On hold', 'raised RFI-001', 'raised V7', 'raised SI-0003', 'VI-0001 paid', 'set up the project'])]
};

export const jbbArchiveProjectCalendarAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/calendar',
	agreed: "A project's calendar as the portal listed it: day, time, event, kind, who booked it and its reference, with the client's mark.",
	visits: [activityVisit("the project's events", `${alderRow}/calendar`, ['Made-up brick delivery', '08:30', 'Delivery', 'Client', 'CAL-0001'])]
};

export const jbbArchiveCompanyCalendarAgreement: PageAgreement = {
	route: '/archive/jbb/calendar',
	agreed: "The company calendar as the portal listed it: company events beside every project's, each with its project.",
	visits: [
		activityVisit('the calendar', '/archive/jbb/calendar', ['Made-up interview', 'Company', 'Made-up brick delivery', 'Alder Row', 'CAL-0002']),
		{
			name: 'before the export has arrived',
			address: '/archive/jbb/calendar',
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Back to the archive's home"]
		}
	]
};

export const jbbArchiveUsefulInformationAgreement: PageAgreement = {
	route: '/archive/jbb/projects/[projectId]/useful-information',
	agreed: "A project's useful information as the portal showed it, newest first, each note with who added it; no site credential is shown.",
	visits: [activityVisit("the project's notes", `${alderRow}/useful-information`, ['Made-up key safe', 'Made-up code by the side gate', 'by Pat'])]
};

import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { staffRegisterHolding } from '../madeUp/madeUpStaffRegister';
import { madeUpAbsenceMonth } from '../madeUp/madeUpStaffAbsence';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/staff/calendar?month=${madeUpAbsenceMonth}`;
const onlyRead = 'The calendar is there to be read: who is off and when, never why. The next step is the month before or after.';

export const teamCalendarAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/staff/calendar',
	agreed:
		'Who on the register is off on each working day of a month, from approved holiday and recorded absence, never why, with the bank holidays and a way to the months either side.',
	visits: [
		{
			name: 'with someone off',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => staffRegisterHolding(true),
			mustShow: ['Who is off', 'November 2026', 'Priya Nair', '16 Nov 2026', 'No bank holidays this month.'],
			mustOffer: ['Previous month', 'Next month'],
			rowsAreOnlyRead: onlyRead
		},
		{
			name: 'with nobody off',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => staffRegisterHolding(false),
			mustShow: ['Who is off', 'Nobody is off this month.'],
			mustOffer: ['Previous month', 'Next month'],
			rowsAreOnlyRead: onlyRead
		}
	]
};

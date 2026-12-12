import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { staffRegisterHolding } from '../madeUp/madeUpStaffRegister';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/staff`;

export const staffRegisterAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/staff',
	agreed:
		'The staff register as the viewer may read it, the holiday waiting for them to decide with a way to approve or refuse it, and for a director a way to add someone, to set how holiday is counted and everyone’s absence this leave year with its Bradford factor.',
	visits: [
		{
			name: 'with holiday waiting for a director',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => staffRegisterHolding(true),
			mustShow: [
				'Staff',
				'Holiday waiting for you to decide',
				'Priya Nair',
				'Account manager',
				'Family wedding',
				'How holiday is counted',
				'Absence this leave year'
			],
			mustOffer: ['Approve', 'Refuse', 'Priya Nair', 'Add to the register', 'Save the settings', 'Who is off', 'Pay']
		},
		{
			name: 'with nobody on the register yet',
			address,
			isSignedIn: true,
			isEmpty: true,
			madeUp: () => staffRegisterHolding(false),
			mustShow: ['Staff', 'Nobody you can read is on the register yet.', 'Nobody’s holiday is waiting for you.'],
			mustOffer: ['Add to the register'],
			rowsAreOnlyRead: 'The two empty tables only say that nobody is there yet; the next step is the form to add someone beneath them.'
		}
	]
};

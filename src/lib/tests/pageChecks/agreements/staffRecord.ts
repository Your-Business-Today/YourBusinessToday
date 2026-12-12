import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import { madeUpStaffRecordId, staffRegisterHolding } from '../madeUp/madeUpStaffRegister';
import type { PageAgreement } from './pageAgreement';

const address = `/organisations/${madeUpOrganisationId}/staff/${madeUpStaffRecordId}`;

export const staffRecordAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/staff/[staffMemberId=uuid]',
	agreed:
		"One person's record: their holiday this leave year down to the days left, every request with what can be done to it, a way to ask for days off, their absence with a way to record it and take it off, their documents and every change to the record; a director also sets their allowance and edits the record.",
	visits: [
		{
			name: 'with a request waiting, seen by a director',
			address,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => staffRegisterHolding(true),
			mustShow: [
				'Priya Nair',
				'Holiday',
				'Allowance 28 days',
				'Left',
				'Of the approved: taken',
				'Family wedding',
				'Absence',
				'Sickness',
				'self-certified',
				'Set their allowance',
				'Their record'
			],
			mustOffer: [
				'Approve',
				'Refuse',
				'Cancel',
				'Ask for the days',
				'Record the absence',
				'Take off the record',
				'Set the allowance',
				'Save the record',
				'Payslips'
			],
			rowsAreOnlyRead:
				'The balance lines, the facts about the person and the history of the record are there to be read; what can be done is on each request and in the forms beneath them.'
		}
	]
};

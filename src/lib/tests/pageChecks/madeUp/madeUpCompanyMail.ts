import { madeUpOrganisationId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';

export const madeUpHandle = 'harbour-lane';
export const madeUpCompanyAddress = 'harbour-lane@mail.yourbusiness.today';
export const madeUpHeldSender = 'sam@supplier.example';

/** The made-up organisation's chosen handle. */
export const madeUpMailHandle: MadeUpData['tables'] = {
	organisation_mail_handles: [{ organisation_id: madeUpOrganisationId, handle: madeUpHandle, chosen_at: '2026-12-18T09:00:00Z' }]
};

const received = (number: number, handle: string, organisationName: string | null) => ({
	id: `64646464-6464-4464-8464-${String(number).padStart(12, '0')}`,
	handle,
	received_at: `2026-12-18T1${number}:00:00Z`,
	from_email: madeUpHeldSender,
	subject: 'Invoice 12 for the garden wall',
	organisation_id: organisationName === null ? null : madeUpOrganisationId,
	organisations: organisationName === null ? null : { name: organisationName }
});

/** A staff member with one email kept for the made-up company and one held to a handle nobody holds. */
export function companyMailHolding(hasMail: boolean): MadeUpData {
	const rows = hasMail ? [received(1, madeUpHandle, 'Harbour Lane Consulting'), received(2, 'nobody-yet', null)] : [];
	return madeUpTogether(madeUpStaffMember, { tables: { received_company_emails: rows } });
}

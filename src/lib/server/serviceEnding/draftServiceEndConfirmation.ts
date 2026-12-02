import type { SupabaseClient } from '@supabase/supabase-js';
import { readExitTerms } from '$lib/data/serviceEnding/exitTerms';
import { workOutServiceEndDates, type ServiceEnding } from '$lib/data/serviceEnding/serviceEndDates';
import { writeServiceEndEmail } from '$lib/data/serviceEnding/serviceEndEmail';
import { serviceEndConfirmationStates, wordingOf } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { getClientContact } from '$lib/server/clients/getContactsForClient';
import type { ClientContact } from '$lib/server/clients/clientContactRecord';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { readSignedExitSchedule, type SignedExitSchedule } from './signedExitSchedule';

/** The columns of a confirmation as drafted: its dates, recipient and words, or held with the reason. */
export type DraftedColumns = Record<string, unknown>;

/** Works the confirmation out from the organisation's countersigned Schedule 4, or holds it saying why it cannot be. */
export async function draftServiceEndConfirmation(service: SupabaseClient, organisation: Organisation, ending: ServiceEnding): Promise<DraftedColumns> {
	const signed = await readSignedExitSchedule(service, organisation.id);
	if (typeof signed === 'string') return heldBecause(signed);
	const terms = readExitTerms(signed.text);
	if (typeof terms === 'string') return heldBecause(terms);
	const dates = workOutServiceEndDates(ending, terms);
	if (typeof dates === 'string') return heldBecause(dates);
	const contact = await recipientOf(service, signed);
	if (typeof contact === 'string') return heldBecause(contact);
	const email = writeServiceEndEmail({ contactName: contact.name, organisationName: organisation.name }, dates);
	return {
		state: serviceEndConfirmationStates.drafted,
		held_reason: '',
		notice_on: dates.noticeOn,
		last_invoice_on: dates.lastInvoiceOn,
		export_until: dates.exportUntil,
		final_export_by: dates.finalExportBy,
		deletion_on: dates.deletionOn,
		accounts_close_on: dates.accountsCloseOn,
		deletion_days_after_export: dates.deletionDaysAfterExport,
		recipient_contact_id: contact.id,
		recipient_name: contact.name,
		recipient_email: contact.email,
		subject: email.subject,
		body: wordingOf(email)
	};
}

const noRecipient = 'Nobody who signed the contract, or was sent it, is on the register with an email address, so there is no one to send it to.';

async function recipientOf(service: SupabaseClient, signed: SignedExitSchedule): Promise<ClientContact | string> {
	const contactId = signed.signerContactId ?? signed.packSentToContactId;
	if (contactId === null) return noRecipient;
	const contact = await getClientContact(service, contactId);
	if (contact === null || contact.email === '') return noRecipient;
	return contact;
}

function heldBecause(reason: string): DraftedColumns {
	return { state: serviceEndConfirmationStates.held, held_reason: reason };
}

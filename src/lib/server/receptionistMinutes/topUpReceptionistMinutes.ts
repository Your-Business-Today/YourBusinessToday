import type { SupabaseClient } from '@supabase/supabase-js';
import { MinuteEntryKinds, validateMinutes } from '$lib/data/receptionistMinutes/receptionistMinutes';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { draftInvoice } from '$lib/server/books/draftInvoice';
import { invoicesTable } from '$lib/server/books/invoiceRecord';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { findCompanyMinutesLine, type CompanyMinutesLine } from './companyMinutesLine';
import { minuteEntriesTable } from './minuteEntryRecord';

/** A top-up as it was kept: the minutes added and the draft invoice in Books that bills them. */
export type KeptTopUp = { minutes: number; invoiceId: string; booksOrganisationId: string };

const topUpReference = 'Receptionist minutes top-up';

function noMinutesLineRefusal(organisation: Organisation): BooksRefusal {
	return new BooksRefusal(
		`Nothing sets ${organisation.name}'s price per minute yet. Tick "Buys receptionist minutes" on a line of its billing ` +
			'schedule first: a top-up is charged at that line\'s price per minute.'
	);
}

function topUpInvoiceFields(found: CompanyMinutesLine, minutes: number): Record<string, unknown> {
	const { line, customer } = found;
	const topUpLine = {
		description: `Receptionist minutes, one-off top-up of ${minutes} minutes`,
		quantity: minutes,
		unitPrice: line.unitPrice,
		incomeAccountId: line.incomeAccountId,
		costCentreId: line.costCentreId,
		vatRate: line.vatRate
	};
	return { customerId: customer.id, reference: topUpReference, lines: [topUpLine] };
}

async function keepEntryOrWithdraw(service: SupabaseClient, organisation: Organisation, topUp: KeptTopUp, recordedBy: string | null): Promise<void> {
	const entry = {
		organisation_id: organisation.id,
		kind: MinuteEntryKinds.topUp,
		minutes: topUp.minutes,
		books_organisation_id: topUp.booksOrganisationId,
		invoice_id: topUp.invoiceId,
		recorded_by: recordedBy
	};
	const { error } = await service.from(minuteEntriesTable).insert(entry);
	if (error === null) return;
	await service.from(invoicesTable).delete().eq('organisation_id', topUp.booksOrganisationId).eq('id', topUp.invoiceId);
	throw error;
}

/**
 * Adds a one-off top-up of minutes to the company's balance and drafts its own invoice in the books that bill the
 * company, at the price per minute of its schedule's minutes line, to issue as any other. Refused by name before
 * anything is written; when the minutes cannot be kept, the invoice is withdrawn with them.
 */
export async function topUpReceptionistMinutes(
	service: SupabaseClient,
	organisation: Organisation,
	fields: Record<string, unknown>,
	recordedBy: string | null
): Promise<KeptTopUp> {
	const minutes = validateMinutes('minutes', fields.minutes);
	if (typeof minutes === 'string') throw new BooksRefusal(minutes);
	const found = await findCompanyMinutesLine(service, organisation);
	if (found === null) throw noMinutesLineRefusal(organisation);
	const { books } = found;
	const invoiceId = await draftInvoice(service, books.id, topUpInvoiceFields(found, minutes));
	const topUp = { minutes, invoiceId, booksOrganisationId: books.id };
	await keepEntryOrWithdraw(service, organisation, topUp, recordedBy);
	return topUp;
}

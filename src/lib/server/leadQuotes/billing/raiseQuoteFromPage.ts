import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import type { QuotePlace } from '../quotePages';
import type { PageSending } from '../sending/sendQuoteFromPage';
import { raiseInvoiceFromQuote } from './raiseInvoiceFromQuote';

const booksModule = 'books';

/** Raises the accepted quote's billing from its page, once the person is known to use Books on the organisation. */
export async function raiseQuoteFromPage(locals: App.Locals, place: QuotePlace, form: FormData): Promise<PageSending> {
	const { service: supabase, organisationId, client, accountId } = place;
	await requireOrganisationModule(locals, organisationId, booksModule);
	const input = { incomeAccountId: form.get('incomeAccountId') ?? undefined };
	const raised = await raiseInvoiceFromQuote({ supabase, organisationId, client, raisedBy: accountId }, input);
	if (typeof raised === 'string') return { isRefused: true, words: raised };
	const { invoiceId, scheduleIds } = raised;
	const invoice = invoiceId === null ? '' : 'A draft invoice was raised. ';
	const schedules = scheduleIds.length === 0 ? '' : `${scheduleIds.length} billing schedule(s) were set up. `;
	return { isRefused: false, words: `${invoice}${schedules}Nothing is issued or emailed until you do.`.trim() };
}

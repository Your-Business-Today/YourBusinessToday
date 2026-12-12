import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { booksInvoicePathOf, booksInvoicesPathOf } from '$lib/data/books/page/booksPaths';
import { SetApartTabs, invoicesTabCookie, invoicesTabCookieSeconds } from '$lib/data/books/page/invoicesTab';
import { invoiceIdInAnswer, pressAnswerOf } from './pressAnswer';
import { runPress } from './pressConnectorAction';
import { readBooksPress, type PressEvent } from './booksPress';
import { moneyInPresses } from './moneyInPresses';

const httpBadRequest = 400;
const httpSeeOther = 303;

/** Drafts the invoice as the connector does, then opens the draft, where it is read back and issued. */
export async function draftInvoiceAndOpenIt(event: PressEvent) {
	const press = await readBooksPress(event, moneyInPresses.draftInvoice);
	if (typeof press === 'string') return fail(httpBadRequest, { message: press });
	const answer = await runPress(press);
	const { isRefused, message } = pressAnswerOf(answer);
	const invoiceId = invoiceIdInAnswer(answer);
	if (isRefused || invoiceId === null) return fail(httpBadRequest, { message });
	redirect(httpSeeOther, booksInvoicePathOf(press.organisationId, invoiceId));
}

/** Changes the draft as the connector does, then opens it again, where it is read back as it now stands. */
export async function changeDraftAndOpenIt(event: PressEvent) {
	const { params } = event;
	const press = await readBooksPress(event, moneyInPresses.changeDraftInvoice);
	if (typeof press === 'string') return fail(httpBadRequest, { message: press });
	const { isRefused, message } = pressAnswerOf(await runPress(press));
	if (isRefused) return fail(httpBadRequest, { message });
	redirect(httpSeeOther, booksInvoicePathOf(press.organisationId, params.invoiceId ?? ''));
}

/** Sets the schedule up as the connector does, then lists it on the Invoices page's Schedules tab. */
export async function setScheduleAndListIt(event: PressEvent & Pick<RequestEvent, 'cookies'>) {
	const press = await readBooksPress(event, moneyInPresses.setSchedule);
	if (typeof press === 'string') return fail(httpBadRequest, { message: press });
	const { isRefused, message } = pressAnswerOf(await runPress(press));
	if (isRefused) return fail(httpBadRequest, { message });
	const onSchedulesTab = { path: '/organisations', maxAge: invoicesTabCookieSeconds, sameSite: 'lax', httpOnly: false } as const;
	event.cookies.set(invoicesTabCookie, SetApartTabs.schedules, onSchedulesTab);
	redirect(httpSeeOther, booksInvoicesPathOf(press.organisationId));
}

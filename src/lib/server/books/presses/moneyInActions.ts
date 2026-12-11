import { fail, redirect, type RequestEvent } from '@sveltejs/kit';
import { booksInvoicePathOf, booksInvoicesPathOf } from '$lib/data/books/page/booksPaths';
import { SetApartTabs, invoicesTabCookie, invoicesTabCookieSeconds } from '$lib/data/books/page/invoicesTab';
import { invoiceIdInAnswer, pressAnswerOf } from './pressAnswer';
import { pressConnectorAction, runPress } from './pressConnectorAction';
import { readMoneyInPress, type MoneyInPress } from './moneyInPresses';

type PressEvent = Pick<RequestEvent, 'locals' | 'params' | 'request'>;

const httpBadRequest = 400;
const httpSeeOther = 303;

/** A page's form action that runs one money-in press as the connector does and answers with its sentence or its refusal. */
export function pressing(press: MoneyInPress) {
	return async (event: PressEvent) => {
		const read = await readMoneyInPress(event, press);
		if (typeof read === 'string') return fail(httpBadRequest, { message: read });
		return pressConnectorAction(read);
	};
}

/** Drafts the invoice as the connector does, then opens the draft, where it is read back and issued. */
export async function draftInvoiceAndOpenIt(event: PressEvent) {
	const press = await readMoneyInPress(event, 'draftInvoice');
	if (typeof press === 'string') return fail(httpBadRequest, { message: press });
	const answer = await runPress(press);
	const { isRefused, message } = pressAnswerOf(answer);
	const invoiceId = invoiceIdInAnswer(answer);
	if (isRefused || invoiceId === null) return fail(httpBadRequest, { message });
	redirect(httpSeeOther, booksInvoicePathOf(press.organisationId, invoiceId));
}

/** Sets the schedule up as the connector does, then lists it on the Invoices page's Schedules tab. */
export async function setScheduleAndListIt(event: PressEvent & Pick<RequestEvent, 'cookies'>) {
	const press = await readMoneyInPress(event, 'setSchedule');
	if (typeof press === 'string') return fail(httpBadRequest, { message: press });
	const { isRefused, message } = pressAnswerOf(await runPress(press));
	if (isRefused) return fail(httpBadRequest, { message });
	const onSchedulesTab = { path: '/organisations', maxAge: invoicesTabCookieSeconds, sameSite: 'lax', httpOnly: false } as const;
	event.cookies.set(invoicesTabCookie, SetApartTabs.schedules, onSchedulesTab);
	redirect(httpSeeOther, booksInvoicesPathOf(press.organisationId));
}

import { readStripeNotice, type StripeEventDelivery, type StripeNotice } from '$lib/data/billing/stripeNotice';
import { invoiceId, ledgerSupabase, organisationId } from '$lib/server/mcp/actions/booksInvoicePostingWorld.fixture';
import { receiveStripeNotice } from './receiveStripeNotice';
import { stripeBooksPoster, type StripeBooksPoster } from './stripeBooksPoster';
import { stripeEventBookStandIn, type KeptStripeEvent } from './stripeEventBook.fixture';
import type { SupabaseClient } from '@supabase/supabase-js';

export const theInvoice = { invoiceId, organisationId };
export const wholeInvoicePence = 102050;
export const poster = stripeBooksPoster(ledgerSupabase as unknown as SupabaseClient);
let events = stripeEventBookStandIn();

/** Starts the books' Stripe events afresh, with nothing claimed or settled. */
export function startStripeEvents(): void {
	events = stripeEventBookStandIn();
}

/** Every Stripe event the stand-in has kept since it was last started, oldest first. */
export function keptStripeEvents(): KeptStripeEvent[] {
	return events.kept;
}

/** Receives one Stripe delivery into the stand-in's events, posting through the poster given. */
export function receiveThrough(through: StripeBooksPoster, delivery: StripeEventDelivery) {
	return receiveStripeNotice(events.book, through, readStripeNotice(delivery) as StripeNotice);
}

/** Receives one Stripe delivery into the stand-in's events and the ledger fixture's books. */
export function receive(delivery: StripeEventDelivery) {
	return receiveThrough(poster, delivery);
}

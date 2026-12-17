import type { SupabaseClient } from '@supabase/supabase-js';
import type { HmrcConnection } from '$lib/data/books/hmrc/hmrcConnection';
import type { VatBalances } from '$lib/data/books/hmrc/vatBalance';
import { openObligationFor, type VatObligation } from '$lib/data/books/hmrc/vatObligation';
import type { VatPeriod } from '$lib/data/books/vatReturn/vatPeriod';
import { hmrcAccessNotSetUp, readHmrcAccess } from './hmrcAccess';
import { findHmrcConnection } from './hmrcConnections';
import { findVatBalances } from './vatBalances';
import { findVatObligations } from './vatObligations';

/**
 * What the VAT page shows of HMRC: why YBT cannot reach it yet, whether the organisation is signed in, its obligations,
 * what HMRC says it owes and has paid, and whether the period on the page is one HMRC expects a return for.
 */
export type HmrcOnVatPage = {
	notSetUp: string | null;
	connection: HmrcConnection | null;
	obligations: VatObligation[];
	balances: VatBalances;
	isPeriodExpected: boolean;
};

export async function readHmrcOnVatPage(supabase: SupabaseClient, organisationId: string, period: VatPeriod): Promise<HmrcOnVatPage> {
	const notSetUp = readHmrcAccess() === null ? hmrcAccessNotSetUp : null;
	const connection = await findHmrcConnection(supabase, organisationId);
	const obligations = await findVatObligations(supabase, organisationId);
	const balances = await findVatBalances(supabase, organisationId);
	return { notSetUp, connection, obligations, balances, isPeriodExpected: openObligationFor(obligations, period) !== null };
}

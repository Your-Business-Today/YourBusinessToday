import type { SupabaseClient } from '@supabase/supabase-js';
import type { VatObligation } from '$lib/data/books/hmrc/vatObligation';
import { hmrcAccessNotSetUp, readHmrcAccess } from './hmrcAccess';
import type { HmrcConnection } from '$lib/data/books/hmrc/hmrcConnection';
import { findHmrcConnection } from './hmrcConnections';
import { findVatObligations } from './vatObligations';

/** What the VAT page shows of HMRC: why YBT cannot reach it yet, whether the organisation is signed in, and its obligations. */
export type HmrcOnVatPage = { notSetUp: string | null; connection: HmrcConnection | null; obligations: VatObligation[] };

export async function readHmrcOnVatPage(supabase: SupabaseClient, organisationId: string): Promise<HmrcOnVatPage> {
	const notSetUp = readHmrcAccess() === null ? hmrcAccessNotSetUp : null;
	const connection = await findHmrcConnection(supabase, organisationId);
	const obligations = await findVatObligations(supabase, organisationId);
	return { notSetUp, connection, obligations };
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { lastInvoiceDateOf, serviceEndOf } from '$lib/data/serviceEnding/serviceEndOfSchedules';
import { serviceEndConfirmationStates as states } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { ukClockAt } from '$lib/data/ukClock';
import { findBillingSchedules } from '$lib/server/books/billingSchedules';
import { findCustomer } from '$lib/server/books/customers';
import { getOrganisation } from '$lib/server/organisations/getOrganisation';
import { draftServiceEndConfirmation } from './draftServiceEndConfirmation';
import { oversizedColumnRefusal } from './draftedColumnRules';
import { serviceEndTables } from './serviceEndConfirmationRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { BillingSchedule } from '$lib/server/books/billingScheduleRecord';

type HeldConfirmation = { id: string; ends_on: string; state: string; recorded_at: string };

const unsentStates = [states.held, states.drafted];

/**
 * After a billing schedule's last date is set, checks whether the organisation the customer stands for now has its
 * service ending: when every schedule that bills it has a last date, its confirmation is drafted for the latest of
 * them, or held saying why. An unsent confirmation for any other date is withdrawn. Read and written with the service key.
 */
export async function noteServiceEnding(service: SupabaseClient, booksOrganisationId: string, customerId: string): Promise<void> {
	try {
		await noteEndingOfCustomer(service, booksOrganisationId, customerId);
	} catch (failure) {
		if (isSchemaNotYetMigrated(failure)) return;
		throw failure;
	}
}

async function noteEndingOfCustomer(service: SupabaseClient, booksOrganisationId: string, customerId: string): Promise<void> {
	const customer = await findCustomer(service, booksOrganisationId, customerId);
	const organisationId = customer?.billedOrganisationId ?? null;
	if (organisationId === null) return;
	const schedules = await findBillingSchedules(service, booksOrganisationId, { customerId });
	const endsOn = serviceEndOf(schedules);
	const confirmations = await readConfirmations(service, organisationId);
	await withdrawUnsentOtherThan(service, confirmations, endsOn);
	if (endsOn === null) return;
	const existing = confirmations.find((confirmation) => confirmation.ends_on === endsOn);
	const isAlreadySettled = existing !== undefined && (existing.state === states.drafted || existing.state === states.sent);
	if (isAlreadySettled) return;
	await draftFor(service, organisationId, { schedules, endsOn, recordedAt: existing?.recorded_at ?? null });
}

type EndingToDraft = { schedules: BillingSchedule[]; endsOn: string; recordedAt: string | null };

async function draftFor(service: SupabaseClient, organisationId: string, ending: EndingToDraft): Promise<void> {
	const organisation = await getOrganisation(service, organisationId);
	if (organisation === null) return;
	const recordedAt = ending.recordedAt === null ? new Date() : new Date(ending.recordedAt);
	const lastInvoiceOn = lastInvoiceDateOf(ending.schedules, ending.endsOn);
	const columns = await draftServiceEndConfirmation(service, organisation, { endsOn: ending.endsOn, noticeOn: ukClockAt(recordedAt).date, lastInvoiceOn });
	const refusal = oversizedColumnRefusal(columns);
	if (refusal !== null) throw new Error(refusal);
	const row = { organisation_id: organisationId, ends_on: ending.endsOn, ...columns };
	const { error } = await service.from(serviceEndTables.confirmations).upsert(row, { onConflict: 'organisation_id,ends_on' });
	if (error !== null) throw error;
}

async function readConfirmations(service: SupabaseClient, organisationId: string): Promise<HeldConfirmation[]> {
	const { data, error } = await service.from(serviceEndTables.confirmations).select('id, ends_on, state, recorded_at').eq('organisation_id', organisationId);
	if (error !== null) throw error;
	return (data ?? []) as HeldConfirmation[];
}

async function withdrawUnsentOtherThan(service: SupabaseClient, confirmations: HeldConfirmation[], endsOn: string | null): Promise<void> {
	const stale = confirmations.filter((confirmation) => confirmation.ends_on !== endsOn && unsentStates.some((state) => state === confirmation.state));
	if (stale.length === 0) return;
	const ids = stale.map((confirmation) => confirmation.id);
	const { error } = await service.from(serviceEndTables.confirmations).update({ state: states.withdrawn }).in('id', ids);
	if (error !== null) throw error;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { BillingScheduleStandings, standingOfSchedule } from '$lib/data/books/billingScheduleStanding';
import type { MinutesLine } from '$lib/data/receptionistMinutes/receptionistMinutes';
import { findBilledCustomer, findBillerBooks, type BillerBooks } from '$lib/server/books/billerBooks';
import { findBillingSchedules } from '$lib/server/books/billingSchedules';
import type { BillingSchedule, ScheduleLine } from '$lib/server/books/billingScheduleRecord';
import type { Customer } from '$lib/server/books/customerRecord';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/migrationWaits';

/** Where a company's minutes are bought: the books that bill it, its customer there, and its schedule's minutes line. */
export type CompanyMinutesLine = { books: BillerBooks; customer: Customer; schedule: BillingSchedule; line: ScheduleLine };

function minutesLineOf(schedule: BillingSchedule): ScheduleLine | undefined {
	return schedule.lines.find((line) => line.buysReceptionistMinutes);
}

function runningFirst(schedules: BillingSchedule[]): BillingSchedule[] {
	const isRunning = (schedule: BillingSchedule) => standingOfSchedule(schedule) === BillingScheduleStandings.running;
	return [...schedules.filter(isRunning), ...schedules.filter((schedule) => !isRunning(schedule))];
}

async function schedulesBilling(service: SupabaseClient, books: BillerBooks, customer: Customer): Promise<BillingSchedule[]> {
	try {
		return await findBillingSchedules(service, books.id, { customerId: customer.id });
	} catch (failure) {
		if (isSchemaNotYetMigrated(failure)) return [];
		throw failure;
	}
}

/**
 * The line of the company's billing schedule that buys its minutes, a running schedule's before any other, or null
 * when nobody bills the company or none of its schedules buys minutes. Read with the service key, once the caller is let in.
 */
export async function findCompanyMinutesLine(service: SupabaseClient, organisation: Organisation): Promise<CompanyMinutesLine | null> {
	const books = await findBillerBooks(service, organisation);
	if (books === null) return null;
	const customer = await findBilledCustomer(service, books, organisation.id);
	if (customer === null) return null;
	const schedule = runningFirst(await schedulesBilling(service, books, customer)).find((candidate) => minutesLineOf(candidate) !== undefined);
	if (schedule === undefined) return null;
	return { books, customer, schedule, line: minutesLineOf(schedule) as ScheduleLine };
}

/** The minutes line as the Minutes tab and the connector show it. */
export function shownMinutesLine(found: CompanyMinutesLine | null): MinutesLine | null {
	if (found === null) return null;
	return { scheduleTitle: found.schedule.title, minutesEachInvoice: found.line.quantity, pricePerMinute: found.line.unitPrice };
}

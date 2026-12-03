import type { SupabaseClient } from '@supabase/supabase-js';
import { approachColumns, approachTables, parseApproachRow } from './approachRecord';
import { approachStates } from '$lib/data/approaches/approachRules';
import { invitationsTable } from '$lib/server/preOnboarding/preOnboardingRecord';
import { outboxStandingOf } from '$lib/data/approaches/outboxStanding';
import { readClientsByCompanyNumber, type NumberedClient } from '$lib/server/clients/readClientsByCompanyNumber';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import type { OutboxEntry } from '$lib/data/approaches/outboxEntry';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

/** The approaches that have left their batch: sent, or tried and stopped. Drafts and removed ones are the batch's. */
const outboxStates = [approachStates.sent, approachStates.failed, approachStates.withheld];

export const outboxRowsShown = 200;

type Surroundings = {
	companies: Map<string, RegisterCompany>;
	clients: Map<string, NumberedClient>;
	repliedApproachIds: Set<string>;
	suppressed: Set<string>;
};

/** Every approach that has gone or was tried, the latest sent first, with its firm, its lead and where it stands. */
export async function readOutbox(supabase: SupabaseClient): Promise<OutboxEntry[]> {
	const approaches = await readOutboxApproaches(supabase);
	if (approaches.length === 0) return [];
	const companyNumbers = approaches.map((approach) => approach.companyNumber);
	const [companies, clients, repliedApproachIds, suppressed] = await Promise.all([
		readRegisterCompaniesByNumber(supabase, companyNumbers),
		readClientsByCompanyNumber(supabase, companyNumbers),
		readRepliedApproachIds(supabase, approaches.map((approach) => approach.id)),
		readSuppressedCompanies(supabase)
	]);
	const surroundings = { companies, clients, repliedApproachIds, suppressed };
	return approaches.map((approach) => entryOf(approach, surroundings));
}

async function readOutboxApproaches(supabase: SupabaseClient): Promise<ProspectApproach[]> {
	const query = supabase.from(approachTables.approaches).select(approachColumns).in('state', outboxStates);
	const latestFirst = query.order('sent_at', { ascending: false, nullsFirst: false }).order('drafted_at', { ascending: false });
	const { data, error } = await latestFirst.limit(outboxRowsShown);
	if (error) throw error;
	return data.map(parseApproachRow);
}

/** The approaches a firm answered wanting to hear more, as the pre-onboarding invitation records each one. */
async function readRepliedApproachIds(supabase: SupabaseClient, approachIds: string[]): Promise<Set<string>> {
	const { data, error } = await supabase.from(invitationsTable).select('approach_id').in('approach_id', approachIds);
	if (error) throw error;
	return new Set(data.map((row) => row.approach_id as string));
}

function entryOf(approach: ProspectApproach, surroundings: Surroundings): OutboxEntry {
	const { companyNumber } = approach;
	const { companies, clients, repliedApproachIds, suppressed } = surroundings;
	const client = clients.get(companyNumber) ?? null;
	const registerCompany = companies.get(companyNumber);
	const facts = {
		state: approach.state,
		hasOptedOut: approach.optedOutAt !== null,
		hasReplied: repliedApproachIds.has(approach.id),
		isSuppressed: suppressed.has(companyNumber)
	};
	return {
		id: approach.id,
		firmName: client?.name ?? registerCompany?.name ?? companyNumber,
		companyNumber,
		clientId: client?.id ?? null,
		toEmail: approach.toEmail,
		subject: approach.subject,
		body: approach.body,
		sentAt: approach.sentAt,
		draftedAt: approach.draftedAt,
		standing: outboxStandingOf(facts)
	};
}

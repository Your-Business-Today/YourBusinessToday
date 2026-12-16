import { ukClockAt } from '$lib/data/ukClock';
import { isOnLeadsRegister } from '$lib/data/salesRegisters';
import { quoteSendingShownOf, type QuoteSendingShown } from '$lib/data/quotes/quoteSending';
import { quoteStandings } from '$lib/data/quotes/quoteStanding';
import { readFirstTermsLinks } from '$lib/server/leadFirstTerms/readFirstTermsLinks';
import { readQuoteSendings } from '$lib/server/leadQuotes/sending/quoteSendingRecords';
import { readAiFirstMapSighting } from '$lib/server/workflowMap/aiFirstMapFirstSeen';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { readLeadDataDeletion, readLeadRefusal } from './leadNoRecords';
import type { LeadNoFacts } from '$lib/data/leadNo/leadNoFacts';
import type { LeadNamed } from './readLeadNo';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The organisation opened for a lead and the UK day it opened, or null when none has been. */
export type LeadOrganisation = { id: string; openedOn: string };

const ukDayOf = (moment: string) => ukClockAt(new Date(moment)).date;

/** The organisation a lead has, read as the service. */
export async function readLeadOrganisation(service: SupabaseClient, clientId: string): Promise<LeadOrganisation | null> {
	const { data, error } = await service.from('organisations').select('id, created_at').eq('client_id', clientId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { id: data.id as string, openedOn: ukDayOf(data.created_at as string) };
}

/** Everything that decides whether a lead has said No, read as the service on the UK date given. */
export async function readLeadNoFacts(service: SupabaseClient, lead: LeadNamed, organisation: LeadOrganisation | null, today: string): Promise<LeadNoFacts> {
	const clientId = lead.id;
	const [quotes, firstTermsLinks, refusal, deletion, roadmapFirstSeenAt] = await Promise.all([
		readSentQuotes(service, clientId, today),
		readFirstTermsLinks(service, clientId),
		readLeadRefusal(service, clientId),
		readLeadDataDeletion(service, clientId),
		organisation === null ? null : readAiFirstMapSighting(service, organisation.id)
	]);
	const hasAcceptedFirstTerms = (firstTermsLinks ?? []).some((link) => link.acceptance !== null);
	return {
		hasSigned: !isOnLeadsRegister(lead.stage),
		hasAcceptedQuote: quotes.some((quote) => quote.standing === quoteStandings.accepted),
		quoteDeclinedOn: declinedOnOf(quotes),
		refusal,
		roadmapFirstSeenOn: roadmapFirstSeenAt === null ? null : ukDayOf(roadmapFirstSeenAt),
		organisationOpenedOn: organisation?.openedOn ?? null,
		hasAcceptedFirstTerms,
		deletion
	};
}

async function readSentQuotes(service: SupabaseClient, clientId: string, today: string): Promise<QuoteSendingShown[]> {
	const { data, error } = await service.from('lead_quotes').select('id').eq('client_id', clientId);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const sendings = await readQuoteSendings(service, data.map((quote) => quote.id as string));
	return [...sendings.values()].map((sending) => quoteSendingShownOf(sending, today));
}

/** The day the latest quote sent was declined; a later version still open means the lead is still choosing. */
function declinedOnOf(quotes: QuoteSendingShown[]): string | null {
	const latestFirst = [...quotes].sort((first, second) => (second.sentAt ?? '').localeCompare(first.sentAt ?? ''));
	const [latest] = latestFirst;
	const isDeclined = latest !== undefined && latest.standing === quoteStandings.declined && latest.answeredAt !== null;
	if (!isDeclined) return null;
	return ukDayOf(latest.answeredAt as string);
}

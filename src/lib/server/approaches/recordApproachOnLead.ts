import type { SupabaseClient } from '@supabase/supabase-js';
import { addProspectAsLead } from '$lib/server/clients/addProspectAsLead';
import { logLeadConversation } from '$lib/server/leadConversations/logLeadConversation';
import { ukClockAt } from '$lib/data/ukClock';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';

const emailChannel = 'email';

/** What the lead's conversations say of an approach that went: who it went to and what it was called. */
export function approachSummary(approach: ProspectApproach): string {
	return `Approach email sent by Your Business Today to ${approach.toEmail}: "${approach.subject}".`;
}

/**
 * Puts the firm on the clients register as a lead, or finds it there, and logs the approach on it as an email
 * conversation held by the person it is credited to: whoever drafted it, whoever approved or switched on its sending.
 */
export async function recordApproachOnLead(supabase: SupabaseClient, approach: ProspectApproach, company: RegisterCompany, actorId: string): Promise<void> {
	const seed = { name: company.name, companyNumber: company.companyNumber, address: company.registeredAddress, postcode: company.postcode };
	const lead = await addProspectAsLead(supabase, seed, actorId);
	const conversation = {
		clientId: lead.clientId,
		personId: null,
		heldByAccountId: actorId,
		heldOn: ukClockAt(new Date()).date,
		channel: emailChannel,
		summary: approachSummary(approach),
		dealPoints: ''
	} as const;
	await logLeadConversation(supabase, conversation, actorId);
}

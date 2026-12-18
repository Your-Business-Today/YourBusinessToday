import type { SupabaseClient } from '@supabase/supabase-js';
import { inboundRouteOf, isNotOurs } from '$lib/data/inboundMail/inboundRoute';
import { receiveCompanyMail } from '$lib/server/companyMail/receiveCompanyMail';
import { receiveApproachReply, type ReplyReceipt } from './receiveApproachReply';
import type { InboundEmailSettings } from './inboundEmailSettings';
import type { ReceivedEmailNotice } from './receivedEmailNotice';

/** What became of a received email, said in a few words for Resend's delivery log. */
export type InboundReceipt = { outcome: 'not_ours' } | { approachReply: ReplyReceipt | null; companyMail: string[] };

/**
 * Sends a received email where its recipients say it belongs: an approach reply to the approaches, a company address
 * to its company, and mail for another product on the same Resend account nowhere, unread.
 */
export async function receiveInboundEmail(supabase: SupabaseClient, notice: ReceivedEmailNotice, settings: InboundEmailSettings): Promise<InboundReceipt> {
	const { emailId, recipients } = notice;
	const route = inboundRouteOf(recipients);
	if (isNotOurs(route)) return { outcome: 'not_ours' };
	const { isApproachReply, handles } = route;
	const approachReply = isApproachReply ? await receiveApproachReply(supabase, emailId, settings) : null;
	const hasHandles = handles.length > 0;
	const companyMail = hasHandles ? await receiveCompanyMail(supabase, emailId, handles, settings.receivingKey) : [];
	return { approachReply, companyMail };
}

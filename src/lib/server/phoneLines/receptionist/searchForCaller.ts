import type { SupabaseClient } from '@supabase/supabase-js';
import { readBusinessBrainPageWhole } from '$lib/server/businessBrain/readBusinessBrainPageWhole';
import { searchBusinessBrainParts } from '$lib/server/businessBrain/searchBusinessBrain';
import { readChatbotsOfCompany } from './receptionistChatbots';
import { findReceptionistOnLine } from './receptionistRecord';

const mostPagesRead = 3;

/** A page as the receptionist is given it: its words alone, never where they came from. */
export type PageForCaller = { title: string; summary: string; body: string };

/**
 * The pages that best match a caller's question, read whole, from the parts the line's chatbot may read now and nowhere
 * else. None are given once the receptionist is stopped, its chatbot is gone or Your Business Brain is switched off.
 */
export async function searchForCaller(service: SupabaseClient, lineId: string, searchText: string): Promise<PageForCaller[]> {
	const receptionist = await findReceptionistOnLine(service, lineId);
	if (receptionist === null || !receptionist.isAnswering) return [];
	const { organisationId, chatbotId } = receptionist;
	const [chatbot] = await readChatbotsOfCompany(service, organisationId, chatbotId);
	const parts = chatbot?.parts ?? [];
	if (parts.length === 0) return [];
	const matches = (await searchBusinessBrainParts(service, organisationId, searchText, parts)) ?? [];
	const bestMatches = matches.slice(0, mostPagesRead);
	const pages = await Promise.all(bestMatches.map(({ pageId }) => readBusinessBrainPageWhole(service, organisationId, pageId)));
	return pages.filter((page) => page !== null).map(({ title, summary, body }) => ({ title, summary, body }));
}

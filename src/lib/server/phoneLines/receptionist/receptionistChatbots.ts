import type { SupabaseClient } from '@supabase/supabase-js';
import type { ReceptionistChatbot } from '$lib/data/phoneLines/receptionist/lineReceptionist';
import type { BusinessBrainChatbot } from '$lib/data/businessBrainChatbotRules';
import { readBusinessBrainChatbots } from '$lib/server/businessBrain/readBusinessBrainChatbots';
import { getSwitchedOnModules } from '$lib/server/organisations/getSwitchedOnModules';

const businessBrainModule = 'business_brain';

/** The company's chatbots, or the one named, while Your Business Brain is switched on for it; none while it is off. */
export async function readChatbotsOfCompany(supabase: SupabaseClient, organisationId: string, chatbotId: string | null): Promise<BusinessBrainChatbot[]> {
	const switchedOn = await getSwitchedOnModules(supabase, organisationId);
	if (!switchedOn.includes(businessBrainModule)) return [];
	return readBusinessBrainChatbots(supabase, organisationId, chatbotId);
}

/** Every chatbot the receptionists of these companies may answer from. */
export async function readReceptionistChatbots(supabase: SupabaseClient, organisationIds: string[]): Promise<ReceptionistChatbot[]> {
	const companies = [...new Set(organisationIds)];
	const chatbotsByCompany = await Promise.all(
		companies.map(async (organisationId) => {
			const chatbots = await readChatbotsOfCompany(supabase, organisationId, null);
			return chatbots.map(({ chatbotId, name }) => ({ chatbotId, name, organisationId }));
		})
	);
	return chatbotsByCompany.flat();
}

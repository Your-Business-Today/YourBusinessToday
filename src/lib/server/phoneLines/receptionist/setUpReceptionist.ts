import type { SupabaseClient } from '@supabase/supabase-js';
import { phoneLineRefusals } from '$lib/data/phoneLines/phoneLineRefusals';
import { isAnsweredOnVapi } from '$lib/data/phoneLines/ringingRules';
import { receptionistRefusals } from '$lib/data/phoneLines/receptionist/receptionistRefusals';
import { validateReceptionist } from '$lib/data/phoneLines/receptionist/receptionistRules';
import { getProjectsOfOrganisation } from '$lib/server/projects/getProjectsOfOrganisation';
import { findPhoneLineByCode } from '../calls/findPhoneLineByCode';
import { keepReceptionistAgent } from './keepReceptionistAgent';
import { readChatbotsOfCompany } from './receptionistChatbots';
import { findReceptionistOnLine, receptionistsTable } from './receptionistRecord';

/** Who sets a receptionist up, and the address of the site its agent searches. */
export type ReceptionistSetUp = { setUpBy: string; origin: string };

async function isProjectOfCompany(supabase: SupabaseClient, organisationId: string, projectId: string | null): Promise<boolean> {
	if (projectId === null) return true;
	const projects = await getProjectsOfOrganisation(supabase, organisationId);
	return projects.some(({ id }) => id === projectId);
}

/**
 * Sets the receptionist up on a line, or brings the one it has level with the line: its agent is made or updated on
 * ElevenLabs first, then held, answering from the chatbot chosen. Answers the sentence saying why when it cannot.
 */
export async function setUpReceptionist(
	supabase: SupabaseClient,
	given: Record<string, string>,
	{ setUpBy, origin }: ReceptionistSetUp
): Promise<{ lineCode: string; chatbotName: string } | string> {
	const asked = validateReceptionist(given);
	if (typeof asked === 'string') return asked;
	const line = await findPhoneLineByCode(supabase, asked.lineCode);
	if (line === null) return phoneLineRefusals.lineNotHeld;
	if (isAnsweredOnVapi(line.ringing)) return receptionistRefusals.lineAnsweredOnVapi;
	const [chatbot] = await readChatbotsOfCompany(supabase, line.organisationId, asked.chatbotId);
	if (chatbot === undefined) return receptionistRefusals.chatbotNotTheCompanys;
	const isProjectTheCompanys = await isProjectOfCompany(supabase, line.organisationId, asked.requestsProjectId);
	if (!isProjectTheCompanys) return receptionistRefusals.projectNotTheCompanys;
	const held = await findReceptionistOnLine(supabase, line.id);
	const agent = await keepReceptionistAgent(line, held?.agentId ?? null, origin);
	if (typeof agent === 'string') return agent;
	const row = {
		phone_line_id: line.id,
		organisation_id: line.organisationId,
		chatbot_id: chatbot.chatbotId,
		agent_id: agent.agentId,
		requests_project_id: asked.requestsProjectId,
		is_answering: true,
		set_up_by: setUpBy,
		set_up_at: new Date().toISOString()
	};
	const { error } = await supabase.from(receptionistsTable).upsert(row, { onConflict: 'phone_line_id' });
	if (error) throw error;
	return { lineCode: line.lineCode, chatbotName: chatbot.name };
}

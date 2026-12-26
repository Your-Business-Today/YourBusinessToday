import type { LineReceptionist } from '$lib/data/phoneLines/receptionist/lineReceptionist';

type Row = Record<string, unknown>;

/** The receptionist a line embeds, with the name of the chatbot it answers from. */
export const lineReceptionistColumns =
	'receptionist:phone_line_receptionists(organisation_id, chatbot_id, is_answering, chatbot:business_brain_chatbots(name))';

/** The receptionist embedded in a line's row, or null when it has none or it was set up for another company. */
export function parseLineReceptionist(value: unknown, lineOrganisationId: unknown): LineReceptionist | null {
	const row = (value ?? null) as Row | null;
	if (row === null || row.organisation_id !== lineOrganisationId) return null;
	const chatbot = (row.chatbot ?? {}) as Row;
	return { chatbotId: String(row.chatbot_id), chatbotName: String(chatbot.name ?? ''), isAnswering: row.is_answering === true };
}

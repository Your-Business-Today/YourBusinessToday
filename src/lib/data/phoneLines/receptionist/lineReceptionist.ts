/** The AI receptionist on a line, as the page and the connector show it: the chatbot whose pages it answers from, and whether it answers now. */
export type LineReceptionist = {
	chatbotId: string;
	chatbotName: string;
	isAnswering: boolean;
};

/** What setting a receptionist up takes: the line, and the company's chatbot it answers from. */
export type ReceptionistGiven = { lineCode: string; chatbotId: string };

/** A chatbot a line's receptionist may answer from. */
export type ReceptionistChatbot = { chatbotId: string; name: string; organisationId: string };

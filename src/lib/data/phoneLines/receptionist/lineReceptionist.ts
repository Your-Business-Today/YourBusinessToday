/** The AI receptionist on a line, as the page and the connector show it: the chatbot whose pages it answers from, and whether it answers now. */
export type LineReceptionist = {
	chatbotId: string;
	chatbotName: string;
	requestsProject: RequestsProject | null;
	isAnswering: boolean;
};

/** The project of the line's company that callers' requests are raised on. */
export type RequestsProject = { id: string; name: string };

/** One of a company's projects, as the receptionist's form offers it. */
export type ReceptionistProject = RequestsProject & { organisationId: string };

/** What setting a receptionist up takes: the line, the company's chatbot it answers from, and the project its requests go on, if any. */
export type ReceptionistGiven = { lineCode: string; chatbotId: string; requestsProjectId: string | null };

/** A chatbot a line's receptionist may answer from. */
export type ReceptionistChatbot = { chatbotId: string; name: string; organisationId: string };

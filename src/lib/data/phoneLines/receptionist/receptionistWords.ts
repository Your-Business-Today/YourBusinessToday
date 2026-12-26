import type { LineReceptionist } from './lineReceptionist';

const noReceptionist = 'None is set up.';

function requestsWords(project: LineReceptionist['requestsProject']): string {
	if (project === null) return 'Requests callers make land as to-dos.';
	return `Requests callers make are raised on ${project.name}.`;
}

/** Who answers a line's calls when its team does not, in a sentence for the page and the connector. */
export function receptionistWords(receptionist: LineReceptionist | null): string {
	if (receptionist === null) return noReceptionist;
	const chatbotName = receptionist.chatbotName || 'a chatbot that can no longer be read';
	if (!receptionist.isAnswering) return `Stopped: calls go to voicemail. It last answered from ${chatbotName}.`;
	return `Answers from the pages ${chatbotName} may read, while the company holds receptionist minutes. ${requestsWords(receptionist.requestsProject)}`;
}

import type { PickedFirmDirector } from './pickedFirmDirector';

/** The firm a staff member wants to add context to, and its directors as the page lists them. */
export type FirmForContext = { firmName: string; companyNumber: string; directors: PickedFirmDirector[] };

/**
 * What a staff member pastes into their own Claude, with screenshots of the firm's directors (LinkedIn profiles,
 * mutual connections, team pages), so it keeps them, reads the facts and connections, and says the warmest way in.
 */
export function pickedFirmContextPrompt(firm: FirmForContext): string {
	const directorLines = firm.directors.map(directorLine);
	return [
		`Using the Your Business Today connector, add what I know to ${firm.firmName} (company number ${firm.companyNumber}), a firm YBT picked to approach.`,
		'',
		'Its directors:',
		...(directorLines.length === 0 ? ['- none listed; find them with search_officers'] : directorLines),
		'',
		'I will drop screenshots in the upload box (show_chat_upload_box): profiles, mutual connections, team or web pages.',
		'Add any director not on the People register with add_officer_as_person. Keep each screenshot with record_capture on the person it shows,',
		'read profile facts into save_profile_facts and who they know into record_connections, showing me what you read before anything is saved.',
		'Then call read_network for each director and tell me the warmest way in, and anything I said here that should change the approach.',
		'',
		'What I know about them: [add your own context here]'
	].join('\n');
}

function directorLine({ name, officerId, held }: PickedFirmDirector): string {
	if (held === null) return `- ${name} (officer id ${officerId}, not on the People register yet)`;
	return `- ${name} (person ${held.personId})`;
}

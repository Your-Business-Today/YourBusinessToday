import { describeFirmCardText } from './describePipeline';
import type { FirmCard } from './firmCard';
import type { PickedFirmDirector } from '../pickedProspects/pickedFirmDirector';

type CardForPrompt = Omit<FirmCard, 'route'>;

/**
 * What Copy prompt puts on the clipboard for one firm: everything its card shows, and what to do with whatever the
 * person adds, so their own Claude works the firm through the connector and nothing on the site waits for a rerun.
 */
export function firmPromptOf(card: CardForPrompt): string {
	return [
		`Using the Your Business Today connector, help me work ${card.name} (company number ${card.companyNumber}) on the sales Pipeline.`,
		'',
		describeFirmCardText(card),
		'',
		'Its directors:',
		...peopleLines(card.people),
		'',
		...whatToDo(card),
		'',
		'What I know about them: [add your own context, links or screenshots here]'
	].join('\n');
}

function peopleLines(people: PickedFirmDirector[]): string[] {
	if (people.length === 0) return ['- none listed; find them with search_officers'];
	return people.map(({ name, officerId, held }) => (held === null ? `- ${name} (officer id ${officerId}, not on the People register yet)` : `- ${name} (person ${held.personId})`));
}

function rewriteStep({ approach, companyNumber }: CardForPrompt): string {
	if (approach === null) return `4. Write the email from the findings with draft_prospect_approach for ${companyNumber}, naming the finding behind each paragraph.`;
	return `4. Rewrite the email from the findings with redraft_prospect_approach (approachId ${approach.id}), naming the finding behind each paragraph.`;
}

function whatToDo(card: CardForPrompt): string[] {
	const rewrite = rewriteStep(card);
	return [
		`1. read_pipeline with companyNumber ${card.companyNumber} for the card as it stands now.`,
		'2. Take in what I add. For screenshots, open the upload box with show_chat_upload_box. Add any director not on the People register with add_officer_as_person, keep each screenshot with record_capture on the person it shows, read profile facts into save_profile_facts and who they know into record_connections, showing me what you read before anything is saved.',
		'3. Where a finding is wrong, thin or missing, keep a better one with save_prospect_finding, with the page it was read on.',
		rewrite,
		'5. Show me the email. Do not send it unless I ask: I press Send on the Pipeline, or you send it with send_prospect_approach when I say so.'
	];
}

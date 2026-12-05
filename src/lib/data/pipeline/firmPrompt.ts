import { describeFirmCardText } from './describePipeline';
import type { FirmCard } from './firmCard';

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
		...whatToDo(card),
		'',
		'What I know about them: [add your own context, links or screenshots here]'
	].join('\n');
}

function rewriteStep({ approach, companyNumber }: CardForPrompt): string {
	if (approach === null) return `4. Write the email from the findings with draft_prospect_approach for ${companyNumber}, naming the finding behind each paragraph.`;
	return `4. Read the discussion on the email and answer what was last said with post_approach_message. Where it asks for a change, or the findings do, rewrite the email with redraft_prospect_approach (approachId ${approach.id}), naming the finding behind each paragraph and saying in whatChanged what you changed.`;
}

function whatToDo(card: CardForPrompt): string[] {
	const rewrite = rewriteStep(card);
	return [
		`1. read_pipeline with companyNumber ${card.companyNumber} for the card as it stands now.`,
		'2. Read what was added by hand that is marked not read yet, and what I add below. For screenshots, open the upload box with show_chat_upload_box. Add any director not on the People register with add_officer_as_person, keep each screenshot with record_capture on the person it shows, read profile facts into save_profile_facts and who they know into record_connections, showing me what you read before anything is saved.',
		'3. Where a finding is wrong, thin or missing, keep a better one with save_prospect_finding, with the page it was read on.',
		rewrite,
		`5. Keep its summary with save_prospect_summary for ${card.companyNumber}, in the same points as every other firm, when it has none or the findings changed.`,
		`6. Once what was added is filed on the right person and the findings, mark it read with mark_prospect_context_read for ${card.companyNumber}.`,
		'7. Show me the email. Do not send it unless I ask: I press Send on the Pipeline, or you send it with send_prospect_approach when I say so.'
	];
}

import { describeFirmCardText } from './describePipeline';
import { googleSearchesOf } from './googleSearches';
import { researchTopicLabels, researchTopicSources } from '../prospectResearch/researchTopics';
import type { FirmCard } from './firmCard';

type CardForPrompt = Omit<FirmCard, 'route'>;

function stillToFind(card: CardForPrompt): string[] {
	const missing = card.research.filter(({ kept }) => kept === null);
	if (missing.length === 0) return ['All five are kept. Check each is specific to this firm and still true, and replace any that is thin.'];
	return ['Still to find:', ...missing.map(({ topic }) => `- ${researchTopicLabels[topic]} (${topic}): from ${researchTopicSources[topic]}`)];
}

function searchLines(card: CardForPrompt): string[] {
	return ['Searches to start from:', ...googleSearchesOf(card).map(({ label, href }) => `- ${label}: ${href}`)];
}

/**
 * What Copy research prompt puts on the clipboard for one firm: the card as it stands, the findings still to find and
 * where each is read, so the person's own Claude fills in the first pass in detail through the connector.
 */
export function researchPromptOf(card: CardForPrompt): string {
	return [
		`Using the Your Business Today connector, research ${card.name} (company number ${card.companyNumber}) in detail for the sales Pipeline.`,
		'',
		describeFirmCardText(card),
		'',
		...stillToFind(card),
		'',
		...searchLines(card),
		'',
		'1. Read their own website first, then Companies House (search_officers, the filed accounts) and the press.',
		`2. Keep each finding with save_prospect_finding for ${card.companyNumber}, a sentence or two specific to this firm, with the public page you read it on. A page behind a login is refused: anything you could only see there, ask me for a screenshot.`,
		'3. Read anything added by hand that is marked not read yet, and use it.',
		'4. Tell me what you found, finding by finding, and what you could not find. Do not write or send the email until I ask.',
		'',
		'What I know about them: [add your own context, links or screenshots here]'
	].join('\n');
}

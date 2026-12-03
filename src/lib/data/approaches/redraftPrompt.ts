import type { ProspectApproach } from './approach';

export const contextPlaceholder = '[add your own context here]';

/**
 * What a reviewer pastes into their own Claude to have one draft written again: the firm, the draft as it stands,
 * what YBT knows of the firm, a place for their own context, and the connector action that replaces the wording.
 */
export function redraftPromptFor(approach: ProspectApproach): string {
	const askedChange = approach.redraftNote === null ? '' : `\nAlready asked for on the Approaches page: ${approach.redraftNote}\n`;
	return [
		`Using the Your Business Today connector, redraft the approach email to ${approach.firmName} (company number ${approach.companyNumber}, to ${approach.toEmail}).`,
		`The draft's id is ${approach.id}. It waits in the open batch on the Approaches page.`,
		'',
		'The draft as it stands:',
		`Subject: ${approach.subject}`,
		'',
		approach.body,
		askedChange,
		`What I want changed, and what I know about them: ${contextPlaceholder}`,
		'',
		`Read the firm's five findings with read_prospect_research ${approach.companyNumber}, and keep any still missing with ` +
			'save_prospect_finding first. Then write it from the findings as describe_action for draft_prospect_approach says ' +
			'approach emails are written. Show me the new subject and body, and which finding each paragraph uses, and when I am ' +
			`happy call redraft_prospect_approach with approachId ${approach.id}, the subject, the body and paragraphFindings. It sends nothing.`
	].join('\n');
}

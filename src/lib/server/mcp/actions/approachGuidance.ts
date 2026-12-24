import { approachesPerDay } from '$lib/data/approaches/approachRules';
import type { SupabaseClient } from '@supabase/supabase-js';
import { salesSkillKeys } from '$lib/data/salesSkills/salesSkillKeys';
import { firstSalesSkillWording } from '$lib/server/salesSkills/firstWording/firstSalesSkillWording';
import { readSalesSkillWording } from '$lib/server/salesSkills/readSalesSkills';

const whenItRuns =
	'Run on a schedule after list_picked_prospects with readyToApproach true. For each firm, read_prospect_research ' +
	'before writing a word: the email is shaped by its five findings, each kept with the page it came from, and is ' +
	'refused until all five are kept. The findings decide what the email says and are never recited in it. Every ' +
	'specific thing the email says would change at the firm comes from a finding, and paragraphFindings names, ' +
	'paragraph by paragraph, the finding that shaped it (none for the greeting and the sign-off), whether or not a ' +
	'word of that finding is said; at least two different findings must shape the email, or one when it is given a testRound. Where the warmest way in ' +
	'names someone, say so.';

const linkedFirms =
	'Where read_prospect_research names linked companies, they are the same business under more than one company: ' +
	'write one email regarding them all, never one each. Read the research of each, name each company in the ' +
	'opening paragraph and the subject as its own pages do, and word the case for the business as a whole. Naming ' +
	'them together is enough: never say how we know they are one business. Draft it once, for one of them: the ' +
	'others are then covered and are not drafted for.';

const whatTheSiteAdds =
	'No attachments and no links, unless a person asks for a picture, which place_approach_picture puts on once the email is drafted: the site adds who we are and the opt-out line beneath every email, so never write one. This only ' +
	'drafts: the email waits at Ready to send on the Pipeline for Send, or for the weekday run when automatic sending ' +
	`is on, and no more go in a day than the sending address can take: ten a day in its first week, rising to ${approachesPerDay}.`;

type ApproachSkills = { voice: string; shape: string };

/** How a scheduled Claude writes the approach email to a firm YBT picked, in the sales skills' wording given. */
export function draftProspectApproachGuidanceFrom({ voice, shape }: ApproachSkills): string {
	return [whenItRuns, linkedFirms, voice, shape, whatTheSiteAdds].join(' ');
}

/** The guidance in the sales skills' first wording, as it stood before they moved into the database. */
export const draftProspectApproachGuidance = draftProspectApproachGuidanceFrom({
	voice: firstSalesSkillWording.approach_voice,
	shape: firstSalesSkillWording.approach_shape
});

/** The guidance in the sales skills' wording as saved now, which staff change on the Skills page or with save_approach_skill. */
export async function readDraftProspectApproachGuidance(supabase: SupabaseClient): Promise<string> {
	const [voice, shape] = await Promise.all([
		readSalesSkillWording(supabase, salesSkillKeys.approachVoice),
		readSalesSkillWording(supabase, salesSkillKeys.approachShape)
	]);
	return draftProspectApproachGuidanceFrom({ voice, shape });
}

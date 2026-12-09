import type { SupabaseClient } from '@supabase/supabase-js';
import { personNoteTitles } from '$lib/data/personNoteKind';
import { personApproachLimits } from '$lib/data/personApproachRules';
import { salesSkillKeys } from '$lib/data/salesSkills/salesSkillKeys';
import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';
import { firstSalesSkillWording } from '$lib/server/salesSkills/firstWording/firstSalesSkillWording';
import { readSalesSkillWording } from '$lib/server/salesSkills/readSalesSkills';
import { approachNetworkSentence } from './networkGuidance';

const { longestOpeningMessage, longestCallPlan } = personApproachLimits;

const whoWeWriteTo =
	'You draft the first approach from Your Business Today to a person at a company we would like to work for. ' +
	'Write from what read_person gives only: each company\'s researched profile and opening angles, their part in ' +
	'each company, their seniority, their links, and the notes and research our staff have saved. Where they hold ' +
	'several companies, speak to the whole business rather than one company. If the notes are thin, keep the ' +
	'message general and say so in the call plan. ';

const howItOpens =
	` Open with who ${salesMeetingHost.name} is and the message,` +
	' say what it would change in their business, in their own words for their work, and ' +
	'ask for a short conversation. Address the person by first name. ' +
	approachNetworkSentence;

const whatIsSaved =
	` The openingMessage is a short first email or message, in plain British English, no ` +
	`subject line, signed off as ${salesMeetingHost.name} (at most ${longestOpeningMessage} characters). ` +
	'The callPlan is short lines: the one-sentence reason for the call, three questions to ask, the likely ' +
	`objection and how to answer it, and the ask to close on (at most ${longestCallPlan} characters). Show the ` +
	'staff member the draft and save it only on their yes; they may edit it first. Saving adds it to the ' +
	`person's notes as a "${personNoteTitles.approach}" and records the draft on each of their companies; nothing already ` +
	'held is changed or removed.';

/** How a staff member's Claude drafts an approach and saves it on the person, in the voice skill's wording given. */
export function savePersonApproachGuidanceFrom(voice: string): string {
	return (
		'Read the person first with read_person; Your Business Today calls no AI model for the draft, you write ' +
		'it. ' +
		whoWeWriteTo +
		voice +
		howItOpens +
		whatIsSaved
	);
}

/** The guidance in the voice skill's first wording, as it stood before the skill moved into the database. */
export const savePersonApproachGuidance = savePersonApproachGuidanceFrom(firstSalesSkillWording.approach_voice);

/** The guidance in the voice skill's wording as saved now. */
export async function readSavePersonApproachGuidance(supabase: SupabaseClient): Promise<string> {
	return savePersonApproachGuidanceFrom(await readSalesSkillWording(supabase, salesSkillKeys.approachVoice));
}

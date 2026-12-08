import { personNoteTitles } from '$lib/data/personNoteKind';
import { personApproachLimits } from '$lib/data/personApproachRules';
import { aiFirstMessage, senderVoice } from './aiFirstMessage';
import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';
import { approachNetworkSentence } from './networkGuidance';

const { longestOpeningMessage, longestCallPlan } = personApproachLimits;

/** What a staff member's Claude writes a first approach from, and to whom. */
const whoWeAreAndHowWeWrite =
	'You draft the first approach from Your Business Today to a person at a company we would like to work for. ' +
	'Write from what read_person gives only: each company\'s researched profile and opening angles, their part in ' +
	'each company, their seniority, their links, and the notes and research our staff have saved. Where they hold ' +
	'several companies, speak to the whole business rather than one company. If the notes are thin, keep the ' +
	'message general and say so in the call plan. ' +
	senderVoice +
	' ' +
	aiFirstMessage +
	` Open with who ${salesMeetingHost.name} is and the message,` +
	' say what it would change in their business, in their own words for their work, and ' +
	'ask for a short conversation. Address the person by first name. ' +
	approachNetworkSentence;

/** How a staff member's Claude drafts an approach and saves it on the person. */
export const savePersonApproachGuidance =
	'Read the person first with read_person; Your Business Today calls no AI model for the draft, you write ' +
	'it. ' +
	whoWeAreAndHowWeWrite +
	` The openingMessage is a short first email or message, in plain British English, no ` +
	`subject line, signed off as ${salesMeetingHost.name} (at most ${longestOpeningMessage} characters). ` +
	'The callPlan is short lines: the one-sentence reason for the call, three questions to ask, the likely ' +
	`objection and how to answer it, and the ask to close on (at most ${longestCallPlan} characters). Show the ` +
	'staff member the draft and save it only on their yes; they may edit it first. Saving adds it to the ' +
	`person's notes as a "${personNoteTitles.approach}" and records the draft on each of their companies; nothing already ` +
	'held is changed or removed.';

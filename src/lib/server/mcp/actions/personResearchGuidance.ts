import { personNoteTitles } from '$lib/data/personNoteKind';
import { exampleLinkLabel } from '$lib/data/personResearchRules';

const publicBusinessPresenceOnly =
	"Find the person's public business presence only: their companies' websites, press coverage, " +
	'trade directories, awards, talks, projects and public bios. Read public pages only, nothing behind ' +
	'a login, and never LinkedIn, X, Facebook or Instagram: the server refuses those pages. LinkedIn ' +
	'comes in only as a screenshot the staff member supplies, kept with record_capture. Never record ' +
	'their private life, family, health or politics, or anything outside their business capacity, and ' +
	'never guess. Use what the register holds (their companies, officer id and links) to tell them apart ' +
	'from namesakes, and leave out any page you cannot be sure is about the same person.';

/** How a staff member's Claude reads a person before researching them or drafting the approach: it does both itself, so YBT calls no model. */
export const readPersonGuidance =
	'Asked to research this person, you do the research yourself, with your own web search and page ' +
	'reading; Your Business Today calls no AI model for it. ' +
	publicBusinessPresenceOnly +
	' Then save what you found with save_person_research. describe_action save_person_research says how. ' +
	'Asked to draft the first approach to them, write it yourself from what this gives, then save it with ' +
	'save_person_approach; describe_action save_person_approach says how.';

/** How a staff member's Claude saves what it found about a person. */
export const savePersonResearchGuidance =
	'Read the person first with read_person. ' +
	publicBusinessPresenceOnly +
	' Write the summary in plain British English: who they are in business, what they are known for and ' +
	'what they seem to be building. Give each role with the page it was read on, the pages worth keeping ' +
	`on their record as links with a short label such as "${exampleLinkLabel}" or "Interview, 2025", and every ` +
	'page you read as sources. Show the staff member what you found before you save it. Saving adds the ' +
	`summary as a "${personNoteTitles.research}" note, adds each link the person does not have yet, and records the ` +
	'research on each of their companies; nothing already held is changed or removed.';

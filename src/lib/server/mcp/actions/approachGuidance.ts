import { approachesPerDay } from '$lib/data/approaches/approachRules';
import { aiFirstMessage, senderVoice } from './aiFirstMessage';
import { genericGreeting } from '$lib/data/approaches/approachGreeting';
import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';

const sender = salesMeetingHost.name;
const [senderFirstName] = sender.split(' ');

const whenItRuns =
	'Run on a schedule after list_picked_prospects with readyToApproach true. For each firm, read_prospect_research ' +
	'before writing a word: the email is written from its five findings, each kept with the page it came from, and is ' +
	'refused until all five are kept. Every specific thing the email says about the firm comes from a finding, and ' +
	'paragraphFindings names, paragraph by paragraph, the finding each was written from (none for the greeting and the ' +
	'sign-off); at least two different findings must be used. Where the warmest way in names someone, ' +
	'say so.';

const linkedFirms =
	'Where read_prospect_research names linked companies, they are the same business under more than one company: ' +
	'write one email regarding them all, never one each. Read the research of each, name each company in the ' +
	'opening paragraph and the subject as its own pages do, and word the case for the business as a whole. Draft ' +
	'it once, for one of them: the others are then covered and are not drafted for.';

const scaleOfTheDetail =
	'read its size from the numbers finding first. A large firm, with many staff, several offices or divisions, or ' +
	'national and major schemes, is spoken to about its line of work as a whole and the challenges of running work ' +
	'of that kind at that size. Never list its flagship projects, schemes or clients: one project is a small part of ' +
	'a big firm and a list of them reads as copied. A small firm is named by its specific focus only where that ' +
	'really is its core business, such as a venue that hosts weddings. Either way, follow it with the work that ' +
	'usually sits behind it, inferred from what they publish and never as who does it. Never run off a list of ' +
	'its projects, sites or clients.';

const shapeOfTheEmail =
	'Name the firm everywhere by the name it trades under, as its customers know it from its own website and ' +
	'signage, such as "Elmfield House Dental". Never by its registered name with Ltd or Limited, and never by a ' +
	'building, house name or address line from Companies House, such as "Elmfield House". When its pages give no ' +
	'trading name, draft nothing and say so, for a person to find it. ' +
	'The email runs in this order. Greet the person its pages name as running it by first name only when the email ' +
	'goes to their own mailbox, their name in the address such as alex@ or alex.smith@. When it goes to a shared ' +
	`address such as sales@, info@, hello@ or enquiries@, or the pages name nobody, open with "${genericGreeting}" and no ` +
	`name: a name on a shared inbox is refused. Open with one paragraph: who ${senderFirstName} is, the message, and that he would love this firm ` +
	'to be the next. Show you understand the firm in the same paragraph, pitched to its scale: ' + scaleOfTheDetail +
	' Then the three parts of the case, ' +
	'one paragraph each, in this order: the race, the savings, the growth. Each is three to five short sentences of ' +
	'plain prose worded for this firm and its trade, never left general. Each opens with a strong sentence that ' +
	'carries its idea on its own, such as "An AI-first business costs less to run." Never open one with a heading or ' +
	'a one-word label such as "Efficiency." or "The savings:", nor with a filler that only leads in, such as "Then ' +
	'there are the savings." or "That is where the growth comes from." Close keen to ' +
	'start, in one paragraph: we start from how the firm really runs and build its own software on top of that. ' +
	'Becoming AI-first changes the whole business, so it is a partnership and never done one process at a time. ' +
	`${senderFirstName} would love to talk about whether we partner together to take the firm AI-first. The one ask is ` +
	'light: end by inviting a reply, such as "If that interests you, just reply to this email." He takes it from the ' +
	'reply, so never ask to come over, visit or meet, never name a place, a day or a week, and never push. Never offer to ' +
	'look at one process, nor to come back with what we would automate ' +
	`first. Sign it "${sender}" and "Your Business ` +
	'Today" on the line below. Never write as James or sign as James: every approach is from ' +
	`${sender}, who answers every reply. About 250 words. The subject names the firm and what it becomes, such as "Making ` +
	'Glenmore House an AI-first venue".';

const approvedPattern =
	'This one, to a wedding and events venue that is also a masonic centre, is the pattern. Take its shape and its ' +
	`voice, never its sentences: "Hi Faye,\n\nI'm ${senderFirstName} from Your Business Today. We are based in south ` +
	'London. We turn businesses into AI-first companies. I would love Glenmore House to be the next one. Glenmore ' +
	'House hosts weddings and lodge meetings under one roof. Venues like yours usually check, price and chase every ' +
	'enquiry by hand. That tends to mean a full diary held together by people.\n\n' +
	'Every business is now in a race to become AI-first. Over time the ones that get there lead their industry. ' +
	'Whoever does it first tends to win, because the gains of AI compound. They can also price below everyone else. ' +
	'I would like that to be Glenmore House among the venues around Surbiton.\n\nAn AI-first business costs less to run. Once ' +
	'everything runs through one harness, the enquiries, the diary and the quotes stop being held together by hand. ' +
	'Often some of the software you pay for can go. We already do this for a number of UK businesses. Each saves ' +
	'more than it spends with us, before staff costs are counted. On staff, the cost comes down to the people needed to keep a ' +
	'human in the loop.\n\nThe real prize is growth. The people you have now are freed from the typing ' +
	'and the chasing. They do what Glenmore House does today at a bigger scale. They do it to a higher standard too. ' +
	'More weddings and more lodge nights, run better, by the same team.\n\nWe start with how Glenmore House really ' +
	'runs. Then we build your own software on top of it. Becoming AI-first changes the whole business. It is not ' +
	'something done a little at a time. I would love to talk about whether we partner together to take Glenmore ' +
	`House AI-first. If that interests you, just reply to this email.\n\n${sender}\nYour Business Today"`;

const whatTheSiteAdds =
	'No attachments and no links: the site adds who we are and the opt-out line beneath every email. This only ' +
	'drafts: the email waits at Ready to send on the Pipeline for Send, or for the weekday run when automatic sending ' +
	`is on, and no more go in a day than the sending address can take: ten a day in its first week, rising to ${approachesPerDay}.`;

/** How a scheduled Claude writes the approach email to a firm YBT picked: the meeting host selling the AI-first message to that firm. */
export const draftProspectApproachGuidance = [whenItRuns, linkedFirms, senderVoice, aiFirstMessage, shapeOfTheEmail, approvedPattern, whatTheSiteAdds].join(' ');

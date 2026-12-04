import { approachesPerDay } from '$lib/data/approaches/approachRules';
import { aiFirstMessage, senderVoice } from './aiFirstMessage';
import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';

const sender = salesMeetingHost.name;
const [senderFirstName] = sender.split(' ');

const whenItRuns =
	'Run on a schedule after list_picked_prospects with readyToApproach true. For each firm, read_prospect_research ' +
	'before writing a word: the email is written from its five findings, each kept with the page it came from, and is ' +
	'refused until all five are kept. Every specific thing the email says about the firm comes from a finding, and ' +
	'paragraphFindings names, paragraph by paragraph, the finding each was written from (none for the greeting, how we ' +
	'do it and the sign-off); at least two different findings must be used. Where the warmest way in names someone, ' +
	'say so.';

const shapeOfTheEmail =
	'The email runs in this order. Greet the person its pages name as running it, by first name, or the firm when ' +
	`they name nobody. Say who ${senderFirstName} is and the message in two sentences, and that he would love this firm to be the ` +
	'next. Then show you have looked: two or three specific things from the findings, the rooms, the services, the ' +
	'way customers enquire, the numbers or the news. Then the work we expect sits behind them, said as a guess and never ' +
	'as who does it. Then the three benefits, a ' +
	'line each, every one worded for this firm and never left general. Then how we do it differently. Close keen to ' +
	'start, on one ask: a short visit or call to be shown how one piece of their work travels from start to finish, ' +
	`after which ${senderFirstName} comes back with what we would automate first. Sign it "${sender}" and "Your Business ` +
	'Today" on the line below. Never write as James or sign as James: every approach is from ' +
	`${sender}, who takes the meeting. About 250 words. The subject names the firm and what it becomes, such as "Making ` +
	'Glenmore House an AI-first venue".';

const approvedPattern =
	'This one, to a wedding and events venue that is also a masonic centre, is the pattern. Take its shape and its ' +
	`voice, never its sentences: "Hi Faye, I'm ${senderFirstName} from Your Business Today. We are just down the road in ` +
	'Sutton. We turn businesses into AI-first companies. I would love Glenmore House to be the next one. From your ' +
	'website you have a lot going on. Weddings and conferences in the Elizabethan Suite. The Sunday carvery. Two ' +
	'bars. Lodges and chapters using the temples. I expect most of it starts as an enquiry form or a phone call. My ' +
	'guess is someone then checks the dates, works out a quote per head and chases it. That is the kind of work we ' +
	'take away. Efficiency. An enquiry comes in. The date is checked. The quote is drafted. Nobody types it twice. ' +
	'Overheads. We look at where the hours and the software subscriptions go. Then we replace what we can with AI at ' +
	'a fraction of the cost. Sales and marketing. Every enquiry gets a quick answer. Every one is chased the same way. ' +
	'You finally see where your customers come from. We work differently from a software house. We start with how ' +
	'Glenmore House really runs. We build your own software on top of that. What you know about the venue lives in ' +
	'something you own. You change it by asking our connector to Claude. You watch it being built. I am keen to get ' +
	'started. Could I come to The Crescent for half an hour? You could show me how a wedding enquiry travels from the ' +
	'form to the day. I will come back with what we would automate first."';

const whatTheSiteAdds =
	'No attachments and no links: the site adds who we are and the opt-out line beneath every email. This only ' +
	'drafts: the email waits at Ready to send on the Pipeline for Send, or for the weekday run when automatic sending ' +
	`is on, and at most ${approachesPerDay} go in a day.`;

/** How a scheduled Claude writes the approach email to a firm YBT picked: the meeting host selling the AI-first message to that firm. */
export const draftProspectApproachGuidance = [whenItRuns, senderVoice, aiFirstMessage, shapeOfTheEmail, approvedPattern, whatTheSiteAdds].join(' ');

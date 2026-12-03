import { approachesPerDay } from '$lib/data/approaches/approachRules';
import { aiFirstMessage, jamesVoice } from './aiFirstMessage';

const whenItRuns =
	'Run on a schedule after list_picked_prospects with readyToApproach true. For each firm, read_prospect_research ' +
	'before writing a word: the email is written from its five findings, each kept with the page it came from, and is ' +
	'refused until all five are kept. Every specific thing the email says about the firm comes from a finding, and ' +
	'paragraphFindings names, paragraph by paragraph, the finding each was written from (none for the greeting, how we ' +
	'do it and the sign-off); at least two different findings must be used. Where the warmest way in names someone, ' +
	'say so.';

const shapeOfTheEmail =
	'The email runs in this order. Greet the person its pages name as running it, by first name, or the firm when ' +
	'they name nobody. Say who James is and the message in two sentences, and that he would love this firm to be the ' +
	'next. Then show you have looked: two or three specific things from the findings, the rooms, the services, the ' +
	'way customers enquire, the numbers or the news, and the work behind them that somebody does by hand today. Then the three benefits, a ' +
	'line each, every one worded for this firm and never left general. Then how we do it differently. Close keen to ' +
	'start, on one ask: a short visit or call to be shown how one piece of their work travels from start to finish, ' +
	'after which James comes back with what we would automate first. Sign it "James Beadle" and "Your Business ' +
	'Today" on the line below. About 250 words. The subject names the firm and what it becomes, such as "Making ' +
	'Glenmore House an AI-first venue".';

const approvedPattern =
	'James approved this one, to a wedding and events venue that is also a masonic centre, as the pattern. Take its ' +
	'shape and its voice, never its sentences: "Hi Faye, I\'m James and I run Your Business Today, just down the road ' +
	'in Sutton. We turn businesses into AI-first companies, and I would love Glenmore House to be the next one. You ' +
	'have a lot moving at once: weddings, events and conferences in the Elizabethan Suite and the Tudor Room, the ' +
	'Sunday carvery, two bars, and 90 lodges and 50 chapters using the temples and dining rooms. Each of those ' +
	'starts as an enquiry form, a phone call or a visit, and then somebody checks the dates, works out a quote per ' +
	'head, chases it, and carries it through to the kitchen and the invoice. That is the work we take away. ' +
	'Efficiency. An enquiry arrives, the date is checked, the quote is drafted and the follow up goes out, without ' +
	'anyone typing it twice. Overheads. We look at where your team\'s hours and your software subscriptions go, and ' +
	'replace what we can with AI at a fraction of the cost. Sales and marketing. Every enquiry is answered quickly ' +
	'and chased the same way every time, and "How did you find us?" finally tells you where to spend. We do it ' +
	'differently from a software house. We start with how Glenmore House really runs and build your own software on ' +
	'top of that, so what you know about running the venue lives in something you own. Then you change it by ' +
	'asking: through our connector to Claude you say what you want, and you watch it being built. I am keen to get ' +
	'started. Could I come to The Crescent for half an hour and have you show me how a wedding enquiry travels from ' +
	'the form to the day? I will come back with what we would automate first."';

const whatTheSiteAdds =
	'No attachments and no links: the site adds who we are and the opt-out line beneath every email. This only ' +
	'drafts: the email waits in the open batch for staff to review on the Approaches page, or for the daily run when ' +
	`automatic sending is on, and at most ${approachesPerDay} go in a day.`;

/** How a scheduled Claude writes the approach email to a firm YBT picked: James selling the AI-first message to that firm. */
export const draftProspectApproachGuidance = [whenItRuns, jamesVoice, aiFirstMessage, shapeOfTheEmail, approvedPattern, whatTheSiteAdds].join(' ');

import { genericGreeting } from '$lib/data/approaches/approachGreeting';
import { salesMeetingHost } from '$lib/data/preOnboarding/salesMeetingHost';

const sender = salesMeetingHost.name;
const [senderFirstName] = sender.split(' ');

const howTheFirmIsNamed =
	'Name the firm everywhere by the name it trades under, as its customers know it from its own website and ' +
	'signage, such as "Elmfield House Dental". Never by its registered name with Ltd or Limited, and never by a ' +
	'building, house name or address line from Companies House, such as "Elmfield House". When its pages give no ' +
	'trading name, draft nothing and say so, for a person to find it. Name it sparingly: in the subject, once in the ' +
	'opening and in the close. The rest of the time say you.';

const theGreeting =
	'The email runs in this order. Greet the person its pages name as running it by first name only when the email ' +
	'goes to their own mailbox, their name in the address such as alex@ or alex.smith@. When it goes to a shared ' +
	`address such as sales@, info@, hello@ or enquiries@, or the pages name nobody, open with "${genericGreeting}" and no ` +
	'name: a name on a shared inbox is refused.';

const theOpening =
	`Open with one paragraph: who ${senderFirstName} is, the message, and that he would love this firm to be the next. ` +
	'Then say, in the same paragraph, what that would mean here: the one or two pieces of its work that would change ' +
	'first, in the firm’s own words for them and said as what can happen. The how_it_runs finding says which they ' +
	'are. Never open by saying what the firm is or does, and never walk through how its work is done today. The ' +
	'sentence that turns to the firm is worded afresh in every email: "For you that starts with new sites and with ' +
	'support." is one way of many, and going straight to what changes is another.';

const sizeOfTheFirm =
	'Pitch it to the firm’s size, read from the numbers finding first. A large firm, with many staff, several offices ' +
	'or divisions, or national and major schemes, is told what changes in running work of its kind at that size, such ' +
	'as its tenders, its assurance and its reporting. Never list its flagship projects, schemes or clients: one ' +
	'project is a small part of a big firm and a list of them reads as copied. A small firm is told what changes in ' +
	'the one or two pieces of work at the heart of what it does.';

const theCase =
	'Then the three parts of the case, one paragraph each, in this order: the race, the savings, the growth. Each is ' +
	'three to five short sentences of plain prose. The race opens on what we believe of every business, then says ' +
	'what winning it means in this firm’s trade. The savings and the growth say what changes for this firm, in its ' +
	'own words for its work. That we would love it to be this firm is said once, in the opening, and not again. Each ' +
	'opens with a strong sentence that carries its idea on its own, such as "An AI-first business costs less to run." ' +
	'Never open one with a heading or a one-word label such as "Efficiency." or "The savings:", nor with a filler ' +
	'that only leads in, such as "Then there are the savings." or "That is where the growth comes from."';

const theClose =
	'Close keen to start, in one paragraph: we start from how the firm really runs and build its own software on top ' +
	'of that. Becoming AI-first changes the whole business, so it is a partnership and never done one process at a ' +
	`time. ${senderFirstName} would love to talk about whether we partner together to take the firm AI-first. The one ` +
	'ask is light: end by inviting a reply, such as "If that interests you, just reply to this email." He takes it ' +
	'from the reply, so never ask to come over, visit or meet, never name a place, a day or a week, and never push. ' +
	'Never offer to look at one process, nor to come back with what we would automate first.';

const theSignOff =
	`Sign it "${sender}" and "Your Business Today" on the line below. Never write as James or sign as James: every ` +
	`approach is from ${sender}, who answers every reply. About 250 words. The subject names the firm and what it ` +
	'becomes, such as "Making Glenmore House an AI-first venue".';

/** The order an approach email runs in, from the firm's name and the greeting to the sign-off, and what each part says. */
export const shapeOfTheEmail = [howTheFirmIsNamed, theGreeting, theOpening, sizeOfTheFirm, theCase, theClose, theSignOff].join(' ');

/** The one approach every other takes its shape and voice from, with what in it is fixed and what is written fresh. */
export const approvedPattern =
	'This one, to a wedding and events venue that is also a masonic centre, is the pattern. Take its shape and its ' +
	`voice, never its sentences: "Hi Faye,\n\nI'm ${senderFirstName} from Your Business Today. We are based in south ` +
	'London. We turn businesses into AI-first companies. I would love Glenmore House to be the next one. The place ' +
	'to begin would be the enquiry. A wedding enquiry can be checked against the diary, priced and answered straight ' +
	'away. Lodge meetings can sit in the same diary, so a wedding is never offered a date the lodge holds.\n\n' +
	'Every business is now in a race to become AI-first. Over time the ones that get there lead their industry. ' +
	'Whoever does it first tends to win, because the gains of AI compound. They can also price below everyone else. ' +
	'For a venue that means answering every couple first and offering a keener price for every date.\n\n' +
	'An AI-first business costs less to run. Once enquiries, the diary and quotes run through one harness, some of ' +
	'the software you pay for can often go. We already do this for a number of UK businesses. Each saves more than ' +
	'it spends with us, before staff costs are counted. On staff, the cost comes down to the people needed to keep a ' +
	'human in the loop.\n\nThe real prize is growth. The same team hosts more weddings and more lodge nights. Each ' +
	'one is run to a higher standard, because nobody is typing or chasing.\n\nWe start with how Glenmore House really ' +
	'runs. Then we build your own software on top of it. Becoming AI-first changes the whole business. It is not ' +
	'something done a little at a time. I would love to talk about whether we partner together to take Glenmore ' +
	`House AI-first. If that interests you, just reply to this email.\n\n${sender}\nYour Business Today" ` +
	'Nothing in it says what Glenmore House is, what it has won or how its work is done today. The sentences that ' +
	'carry the message, the proof and the close are much the same in every email. Every sentence about the firm’s ' +
	'own work is written fresh for it.';

import { salesMeetingHost } from '../preOnboarding/salesMeetingHost';
import { paragraphsOf } from './paragraphFindings';

/**
 * How an approach must read, checked before it is kept (James, 4 Dec 2026): short clear sentences, no ", and", no
 * dashes, and written as the meeting host, never as James. A draft that breaks one is refused, never mended. Each part
 * of the case is prose (James, 5 Dec 2026), so no paragraph opens with a label of up to three words. Becoming AI-first is a whole-business partnership,
 * so the close never offers to automate one thing first, and the email never counts our clients (James, 5 Dec 2026).
 * It never says where its research was read, such as "from your website" (James, 6 Dec 2026). A first draft's close invites a
 * reply and never asks to come over or meet, since the meeting host takes it from the reply (James, 8 Dec 2026); "next week" is
 * refused only beside a word for meeting, so a tip about the firm's own week still reads (Nigel's query, 16 Dec 2026).
 * A question asking what the reader would automate first is theirs to answer and not that offer, so it stands, and the
 * site's own line beneath every email is its only way to opt out (Nigel, 23 Dec 2026).
 * It never congratulates: news about the firm is the reason for what we would change, or is left out (James, 8 Dec 2026).
 */
export const approachStyle = { longestSentenceWords: 25, longestLabelWords: 3 } as const;

const commaAnd = /,\s+and\b/i;
const dash = /[–—]|\s-\s/;
const writtenAsJames = /\bJames\b/;
const sentenceEnd = /[.!?]\s+|\n+/;
const nothingDrafted = ' Nothing was drafted.';
const oneWordSentence = /^[^\s.:!?]+\.\s+\S/;
const roughFigure = /\b(around|about|roughly|approximately|nearly|almost|some)\s+£?\d/i;
const namedSource = /\b(web ?site|web ?pages?|your pages|linkedin|companies house|I (saw|read|noticed|came across))\b/i;
const guessing = /\b(my guess|I expect|I imagine|I suspect|I would guess|I'd guess)\b/i;
const congratulation = /\b(congratulat\w*|congrats|well done (on|for))\b/i;
const piecemealClose = /\b(automate first|automate one|what we would automate)\b/i;
const askedOfTheReader = /\byou(['’]d)?( (like|want|choose|rather))?( to)? automate first\b[^.!?\n]*\?/gi;
const ownOptOut = /\b(no thanks|unsubscribe|(won['’]t|will not|never) (email|write to|contact) you again)\b/i;
const visitAsk = /\b((could|can|may|might) (I|we) (come|visit|pop|drop|meet)|come (over|round|by|and see)|pop (in|over|round|by)|drop (in|by)|visit (you|your)|meet (you|in person|up)|in person|(meet|speak|talk|chat|call|visit|catch up)\b[^.!?\n]{0,40}\bnext week)\b/i;
const fewClients = /\b(the )?(two|2) businesses\b/i;
const fillerOpening = /^(then|also|next|plus|and|so|that is where)\b/i;
const shortLabel = new RegExp(`^(\\S+\\s+){0,${approachStyle.longestLabelWords - 1}}\\S+:\\s+\\S`);

function paragraphOpeningWithLabel(body: string): string | null {
	const labelled = paragraphsOf(body).find((paragraph) => oneWordSentence.test(paragraph) || shortLabel.test(paragraph));
	return labelled ?? null;
}

function longestSentenceIn(text: string): string | null {
	const sentences = text.split(sentenceEnd);
	const tooLong = sentences.find((sentence) => sentence.trim().split(/\s+/).length > approachStyle.longestSentenceWords);
	return tooLong ?? null;
}

/** Why a first draft does not read as it must, or null when it does: it never commits Nigel to a day or a meeting. */
export function approachStyleRefusal(subject: string, body: string): string | null {
	return meetingAskRefusal(`${subject}\n${body}`) ?? redraftStyleRefusal(subject, body);
}

function meetingAskRefusal(text: string): string | null {
	const visit = visitAsk.exec(text);
	if (visit === null) return null;
	return `The email asks to visit or meet: "${visit[0]}". Invite a reply instead, such as "If that interests you, just reply to this email."${nothingDrafted}`;
}

function piecemealOfferRefusal(text: string): string | null {
	const offer = piecemealClose.exec(text.replace(askedOfTheReader, ''));
	if (offer === null) return null;
	return `The email offers to automate one thing first: "${offer[0]}". Offer to talk about partnering to take the whole firm AI-first, or ask what they would automate first.${nothingDrafted}`;
}

function ownOptOutRefusal(text: string): string | null {
	const optOut = ownOptOut.exec(text);
	if (optOut === null) return null;
	return `The email says how to opt out: "${optOut[0]}". Leave it out: the site adds the one opt-out line beneath every email.${nothingDrafted}`;
}

/**
 * Why a rewrite does not read as it must, or null when it does. A rewrite is crafted with a person, who may know their
 * diary by then, so it may offer a day or a meeting; every other rule holds (James, 16 Dec 2026).
 */
export function redraftStyleRefusal(subject: string, body: string): string | null {
	const text = `${subject}\n${body}`;
	if (commaAnd.test(text)) return `The email uses ", and". Make it two short sentences instead.${nothingDrafted}`;
	if (dash.test(text)) return `The email uses a dash. Use a full stop instead.${nothingDrafted}`;
	if (writtenAsJames.test(text)) return `The email names James. Every approach is written and signed by ${salesMeetingHost.name}.${nothingDrafted}`;
	const labelled = paragraphOpeningWithLabel(body);
	if (labelled !== null) return `A paragraph opens with a label: "${labelled.slice(0, 40)}". Open it with a sentence that makes the point.${nothingDrafted}`;
	const filler = paragraphsOf(body).find((paragraph) => fillerOpening.test(paragraph));
	if (filler !== undefined) return `A paragraph opens with a filler: "${filler.slice(0, 40)}". Open it with a strong sentence that carries its idea.${nothingDrafted}`;
	const source = namedSource.exec(text);
	if (source !== null) return `The email says where it was read: "${source[0]}". Say what would change at the firm, never where it was read.${nothingDrafted}`;
	const guess = guessing.exec(text);
	if (guess !== null) return `The email guesses: "${guess[0]}". Keep the inference to ourselves and say with confidence what would change.${nothingDrafted}`;
	const praise = congratulation.exec(text);
	if (praise !== null) return `The email congratulates: "${praise[0]}". Give news as the reason for what would change, or leave it out.${nothingDrafted}`;
	const standingRefusal = piecemealOfferRefusal(text) ?? ownOptOutRefusal(text);
	if (standingRefusal !== null) return standingRefusal;
	const few = fewClients.exec(text);
	if (few !== null) return `The email says "${few[0]}", which reads as though we have only two clients. Say we already do this for a number of UK businesses.${nothingDrafted}`;
	const rough = roughFigure.exec(text);
	if (rough !== null) return `The email quotes a rough figure: "${rough[0]}". Say it in general terms, or give the exact figure on the record.${nothingDrafted}`;
	const longSentence = longestSentenceIn(body);
	if (longSentence === null) return null;
	return `This sentence is over ${approachStyle.longestSentenceWords} words: "${longSentence.trim()}". Split it.${nothingDrafted}`;
}

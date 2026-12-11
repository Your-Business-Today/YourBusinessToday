/** How every chaser is worded, handed to the person's Claude with what the chase covers, so each one reads the same way. */
export const chaserWordingRules = [
	'Write in plain British English, as the seller writing to a customer it wants to keep: polite, short and firm.',
	"Open with the customer's contact by first name when the books give one, else the customer's name.",
	'Name every invoice the chaser covers by its printed number, with the day it fell due and what is still owed, then the total.',
	'Match the tone to how late the oldest invoice is: up to 30 days a friendly reminder; 31 to 60 days firmer, asking for a day it will be paid; over 60 days ask for payment now and a call to settle it.',
	'Where a promise to pay was made and the day has passed, say so plainly and ask for a new day.',
	'Give how to pay exactly as the brief states it, and say their statement of account is attached.',
	'Make one ask: pay by a day you name, or reply with the day they will pay.',
	'Never threaten legal action, debt collection or interest unless the person tells you to.',
	'Sentences of 25 words or fewer; no dashes; no "I hope this finds you well".',
	"Sign off with the seller's name; replies go to the seller's own email."
] as const;

/** The subject every chaser takes unless the person asks for another. */
export function chaserSubjectOf(sellerName: string, invoiceNumbers: string[]): string {
	return `${sellerName}: payment due on ${invoiceNumbers.join(', ')}`;
}

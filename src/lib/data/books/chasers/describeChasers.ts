import { formatBritishDate } from '$lib/data/britishDate';
import { daysLate } from '$lib/data/books/agedDebts/ageBands';
import { formatPoundsAndPence, sumMoney } from '$lib/data/books/money';
import { chaseWords } from '$lib/data/books/chases/describeChases';
import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';
import type { ChaserBrief } from './chaserBrief';
import type { ChaserDraft, ListedChaserDraft } from './chaserDraft';
import { chaserSubjectOf, chaserWordingRules } from './chaserWordingRules';

const standingWords = (asAt: string) => (standing: InvoiceChaseStanding) =>
	`- ${standing.printedNumber} [invoiceId ${standing.invoiceId}]: ${formatPoundsAndPence(standing.owed)} owed, due ${formatBritishDate(standing.dueDate)} (${Math.max(daysLate(standing.dueDate, asAt), 0)} days late)${standing.isDueToChase ? ', due to chase' : ''}`;

function howToPayLines(brief: ChaserBrief): string[] {
	const { howToPay } = brief;
	const facts = howToPay.bankFacts.map((fact) => `${fact.label}: ${fact.value}`);
	return ['How to pay:', howToPay.instructions, ...facts, `Quote: ${howToPay.quote}`].filter((line) => line !== '');
}

/** The brief as the connector hands it: who, what is owed and chased, how to pay, the wording rules and what to do next. */
export function describeChaserBrief(brief: ChaserBrief): string {
	const { standings, chases, asAt } = brief;
	const chasable = standings.filter((standing) => standing.hold === null);
	const due = chasable.filter((standing) => standing.isDueToChase);
	const covered = due.length > 0 ? due : chasable;
	const heading = `Chaser from ${brief.sellerName} to ${brief.customerName} (contact ${brief.contactName || 'not named'}), to ${brief.sendTo || 'no email in the books: give sendTo'}, as at ${formatBritishDate(asAt)}.`;
	const owed = [`Unpaid and not held (${formatPoundsAndPence(sumMoney(chasable.map((standing) => standing.owed)))}):`, ...chasable.map(standingWords(asAt))];
	const chased = chases.length === 0 ? ['Never chased before.'] : ['Chased before, latest first:', ...chases.map(chaseWords)];
	const subject = `Subject unless the person asks for another: ${chaserSubjectOf(brief.sellerName, covered.map((standing) => standing.printedNumber))}`;
	const rules = ['Wording rules:', ...chaserWordingRules.map((rule) => `- ${rule}`)];
	const next = `Then draft_chaser with the invoiceIds it covers (those due to chase: ${covered.map((standing) => standing.invoiceId).join(', ')}), the subject, the body and a nextChaseOn, and show the person the draft. It sends only when they press Send.`;
	return [heading, ...owed, ...chased, ...howToPayLines(brief), `Their statement is attached when it sends: ${brief.statementAddress}`, subject, ...rules, next].join('\n');
}

const draftWords = (draft: ChaserDraft) =>
	`- [draftId ${draft.id}] to ${draft.sendTo}, drafted ${formatBritishDate(draft.draftedAt.slice(0, 10))} by ${draft.draftedByName || 'someone'}, covers ${draft.invoiceNumbers.join(', ')}\n  Subject: ${draft.subject}\n  ${draft.body.replace(/\n/g, '\n  ')}`;

const listedWords = (draft: ListedChaserDraft) => `${draftWords(draft)}\n  Customer: ${draft.customerName}`;

/** The chasers waiting to send, as the connector answers it. */
export function describeChaserDrafts(drafts: ListedChaserDraft[]): string {
	if (drafts.length === 0) return 'No chaser is waiting to send.';
	return [`Chasers waiting to send (${drafts.length}); each goes only when a person presses Send or says to send it:`, ...drafts.map(listedWords)].join('\n');
}

import type { EmailDelivery } from '$lib/data/emailDelivery';
import { describeChaserBrief, describeChaserDrafts } from '$lib/data/books/chasers/describeChasers';
import { chaserFields } from '$lib/server/books/chasers/chaserFields';
import { draftChaser } from '$lib/server/books/chasers/draftChaser';
import { readChaserBrief } from '$lib/server/books/chasers/readChaserBrief';
import { findChasersWaiting } from '$lib/server/books/chasers/readChaserDrafts';
import { sendChaser, type ChaserSendingOutcome } from '$lib/server/books/chasers/sendChaser';
import { withdrawChaser } from '$lib/server/books/chasers/withdrawChaser';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const { customerId, invoiceIds, nextChaseOn, sendTo, subject, body, draftId } = chaserFields;
const organisationId = booksOrganisationField;

const sendOnThePersonsWord =
	'Send a chaser only when the person says to, after reading it back to them: it emails the customer from the accounts mailbox in the seller’s name with their statement attached, and keeps the chase on the register.';

const outcomeSentences: Record<EmailDelivery, (outcome: ChaserSendingOutcome) => string> = {
	sent: (outcome) => `Sent the chaser to ${outcome.customerName} at ${outcome.sentTo}${outcome.copiedTo === null ? '' : `; a copy went to ${outcome.copiedTo}, where replies go`}. It is on the chase register.`,
	skipped: (outcome) => `Email is not set up here, so the chaser to ${outcome.sentTo} was not sent; it is still waiting.`,
	failed: (outcome) => `The chaser to ${outcome.sentTo} could not be sent; it is still waiting. Try again later.`
};

export const booksChaserActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_chaser_brief',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "hand over what a chaser to one customer covers: their unpaid invoices and chasing so far, how to pay, and the wording rules to write it to",
		guidance: 'Write the chaser to the wording rules from what the brief gives, then draft_chaser and show the person the draft.',
		inputSchema: objectSchema({ organisationId, customerId }, ['organisationId', 'customerId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => describeChaserBrief(await readChaserBrief(caller.supabase, organisation.id, input.customerId)))
	}),
	moduleAction('books', {
		name: 'draft_chaser',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'keep a chaser written for one customer, waiting for a person to send it; it sends nothing',
		guidance: 'Draft from read_chaser_brief, then show the person the subject and the words; it goes only when they press Send or tell you to send_chaser.',
		inputSchema: objectSchema({ organisationId, customerId, invoiceIds, sendTo, subject, body, nextChaseOn }, ['organisationId', 'customerId', 'invoiceIds', 'subject', 'body']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const kept = await draftChaser(caller.supabase, { organisationId: organisation.id, fields: input, accountId: caller.accountId });
				return `Kept the chaser to ${kept.customerName} at ${kept.sendTo}, waiting to send [draftId ${kept.draftId}].`;
			})
	}),
	moduleAction('books', {
		name: 'list_chaser_drafts',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'list the chasers waiting to send, with their words, latest first',
		guidance: 'Give the person each chaser as the answer names it.',
		inputSchema: objectSchema({ organisationId }, ['organisationId']),
		run: async (caller, _input, organisation) => describeChaserDrafts(await findChasersWaiting(caller.supabase, organisation.id))
	}),
	moduleAction('books', {
		name: 'send_chaser',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.accountsInTheSellersName, "email a drafted chaser to the customer with their statement attached, keeping it on the chase register"),
		guidance: sendOnThePersonsWord,
		inputSchema: objectSchema({ organisationId, draftId }, ['organisationId', 'draftId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.sending, async () => {
				const outcome = await sendChaser(caller.supabase, { organisationId: organisation.id, draftId: input.draftId, accountId: caller.accountId });
				return outcomeSentences[outcome.delivery](outcome);
			})
	}),
	moduleAction('books', {
		name: 'withdraw_chaser_draft',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'withdraw a chaser waiting to send, so it never goes; it stays on the record as withdrawn',
		guidance: 'Withdraw only as the person says.',
		inputSchema: objectSchema({ organisationId, draftId }, ['organisationId', 'draftId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.changing, async () => {
				await withdrawChaser(caller.supabase, { organisationId: organisation.id, draftId: input.draftId, accountId: caller.accountId });
				return 'Withdrew the chaser; it will not be sent.';
			})
	})
];

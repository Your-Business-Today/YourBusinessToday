import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { readSigning, remind, sendForSigning, withdraw } from './documentSigningRuns';
import { readSigningSchema, remindSignerSchema, sendForSigningSchema, withdrawSigningSchema } from './documentSigningSchemas';
import type { McpAction } from '../actionTypes';

const yesFirst = 'Run it only on the person’s yes, once they have seen who it goes to and what it says.';

/** The connector's half of sending a document to be signed: the same commands the document's page runs. */
export const documentSigningActions: McpAction[] = [
	{
		name: 'send_document_for_signature',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.theCompanysOwnAddressElseYourBusinessToday, 'send the version a document holds now to named people to sign, each by a one-time link that needs no login'),
		guidance: `${yesFirst} Replies go to the person sending. A deed, which needs a witness, is not signed this way.`,
		inputSchema: sendForSigningSchema,
		run: sendForSigning
	},
	{
		name: 'read_document_signing',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: 'every time a document was sent to be signed: who has opened, signed, declined or not answered',
		inputSchema: readSigningSchema,
		run: readSigning
	},
	{
		name: 'remind_document_signer',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: sendsEmailFrom(emailSenders.theCompanysOwnAddressElseYourBusinessToday, 'send a signer whose turn it is a fresh link, as a reminder; their earlier link stops working'),
		guidance: yesFirst,
		inputSchema: remindSignerSchema,
		run: remind
	},
	{
		name: 'withdraw_document_signing',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: 'withdraw a request to sign that is still open, so none of its links can be signed',
		guidance: 'Withdraw only on the person’s word. Nobody is emailed.',
		inputSchema: withdrawSigningSchema,
		run: withdraw
	}
];

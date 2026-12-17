import { describeHeldReplies } from '$lib/data/receivedReplies/heldReply';
import { objectSchema, readText, textField } from '../actionTypes';
import { placeHeldReply } from '$lib/server/receivedReplies/placeHeldReply';
import { readHeldReplies } from '$lib/server/receivedReplies/readHeldReplies';
import type { McpAction } from '../actionTypes';

const placeGuidance =
	'Read list_held_replies first for the reply’s id, and find the firm it answers with read_pipeline or read_sector. ' +
	'Only a firm an approach email of ours was sent to can take it. The firm then shows at Replied; whether it wants to ' +
	'hear more is still recorded with record_approach_reply. A person does the same from Held replies on the Pipeline.';

/** The replies the site received that moved no firm, and putting one on its firm: the Pipeline's Held replies through the connector. */
export const heldReplyActions: McpAction[] = [
	{
		name: 'list_held_replies',
		area: 'clients',
		audience: 'staff',
		isWrite: false,
		summary:
			'the replies the site received that moved no firm, each with its id, who sent it, when, its first line and why it is held: no approach matched, several firms matched, or an automatic reply',
		guidance: 'The same reading is behind Held replies on the Pipeline at /clients/pipeline.',
		inputSchema: objectSchema({}),
		run: async (caller) => describeHeldReplies(await readHeldReplies(caller.supabase))
	},
	{
		name: 'place_held_reply',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'put a held reply on the firm it answers, by the reply’s id and the firm’s company number, so the firm moves to Replied',
		guidance: placeGuidance,
		inputSchema: objectSchema(
			{ replyId: textField('The held reply’s id, as list_held_replies gives it'), companyNumber: textField('The company number of the firm it answers') },
			['replyId', 'companyNumber']
		),
		run: async (caller, input) => (await placeHeldReply(caller.supabase, readText(input, 'replyId'), readText(input, 'companyNumber'))).message
	}
];

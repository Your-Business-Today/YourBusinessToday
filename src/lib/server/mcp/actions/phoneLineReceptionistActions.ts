import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
import { setUpReceptionist } from '$lib/server/phoneLines/receptionist/setUpReceptionist';
import { stopReceptionist } from '$lib/server/phoneLines/receptionist/stopReceptionist';
import { objectSchema, textField, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import { givenFrom, phoneLineGuidance } from './phoneLineRuns';

const nothingChanged = 'Nothing was changed.';
const siteAddressNotKnown = `The address this call reached is not known, so the receptionist could not be told where to search. ${nothingChanged}`;

const receptionistGuidance =
	`${phoneLineGuidance} A line not held on Vapi can have an AI receptionist: an agent YBT keeps on ElevenLabs that opens with ` +
	"the line's greeting and answers only from the Business Brain pages one of the company's chatbots may read, saying so when it " +
	'does not know. Anyone who rings can hear what that chatbot may read, so confirm the chatbot with the person first. It answers ' +
	'only while the company holds receptionist minutes, and only once its secrets are set in Vercel (docs/phone-lines.md). ' +
	"It takes messages: each lands as a to-do for the person asked for, a lead, or a request, and read_company_phone_messages lists them. " +
	'One set up before it could take messages learns to when this is run again. ' +
	"A new greeting is said from the next call. Buying the line's number is a person's paid step, never done here.";

const lineCodeField = textField('The line code, such as 1012');

async function setUp(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const { accountId, siteOrigin } = caller;
	if (siteOrigin === undefined) return siteAddressNotKnown;
	const answered = await setUpReceptionist(caller.supabase, givenFrom(input), { setUpBy: accountId, origin: siteOrigin });
	if (typeof answered === 'string') return `${answered} ${nothingChanged}`;
	return `Line ${answered.lineCode} is answered from the pages ${answered.chatbotName} may read.`;
}

async function stop(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const stopped = await stopReceptionist(caller.supabase, givenFrom(input));
	if (typeof stopped === 'string') return `${stopped} ${nothingChanged}`;
	return `The receptionist on line ${stopped.lineCode} is stopped: its calls go to voicemail.`;
}

export const phoneLineReceptionistActions: McpAction[] = [
	{
		name: 'set_up_phone_line_receptionist',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: "have an AI receptionist answer a phone line from the pages one of the company's chatbots may read, or change which chatbot",
		guidance: receptionistGuidance,
		inputSchema: objectSchema(
			{
				[phoneLineFields.lineCode]: lineCodeField,
				[phoneLineFields.chatbotId]: textField("The company's chatbot, a chatbotId from list_business_brain_chatbots"),
				[phoneLineFields.requestsProjectId]: textField(
					"The company's project callers' requests are raised on as support tasks, a projectId; left out, none is held and requests land as to-dos"
				)
			},
			[phoneLineFields.lineCode, phoneLineFields.chatbotId]
		),
		run: setUp
	},
	{
		name: 'stop_phone_line_receptionist',
		area: 'clients',
		audience: 'admin',
		isWrite: true,
		summary: "stop a phone line's AI receptionist answering, so its calls go to voicemail",
		guidance: receptionistGuidance,
		inputSchema: objectSchema({ [phoneLineFields.lineCode]: lineCodeField }, [phoneLineFields.lineCode]),
		run: stop
	}
];

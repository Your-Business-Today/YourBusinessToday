import { formatUkDateTime } from '$lib/data/britishDate';
import { callLengthInWords, describeReceptionistMinutes, entryMinutesInWords } from '$lib/data/receptionistMinutes/describeReceptionistMinutes';
import {
	minuteEntryKindWords,
	receptionistMinuteLimits,
	type MinuteEntry,
	type ReceptionistMinutes
} from '$lib/data/receptionistMinutes/receptionistMinutes';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readReceptionistMinutes } from '$lib/server/receptionistMinutes/readReceptionistMinutes';
import { topUpReceptionistMinutes } from '$lib/server/receptionistMinutes/topUpReceptionistMinutes';
import { manageableOrganisation, notAnOrganisationManager } from '../organisationAccess';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import type { McpToolAnswer } from '../mcpContent';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { organisationIdField } from './organisationDetailsFields';

const minutesGuidance =
	"A company's receptionist minutes are bought by the line of its billing schedule that buys them, added when each " +
	'invoice is raised, and carried forward without end. Each call the voice agent answers takes its length in whole ' +
	'minutes. With none left the receptionist does not answer: calls ring the team, then go to voicemail, and no minute ' +
	'is ever billed beyond those bought. Give the figures as they read; never work one out yourself.';

const topUpGuidance =
	'Only on the word of Your Business Today staff, for minutes the company agreed to buy. The minutes are added at ' +
	"once and a draft invoice for them, at its schedule's price per minute, waits in Books to be issued as any other. Read the answer back.";

const noMinutesHeld = 'That company has no phone line and has never bought receptionist minutes.';

function describeEntry(entry: MinuteEntry): string {
	const length = callLengthInWords(entry.callSeconds);
	const call = length === '' ? '' : `, a call of ${length}`;
	return `- ${formatUkDateTime(entry.recordedAt)}: ${minuteEntryKindWords[entry.kind]}${call}, ${entryMinutesInWords(entry.minutes)}`;
}

function describeMinutes(minutes: ReceptionistMinutes): string {
	const words = describeReceptionistMinutes(minutes);
	const { entries } = minutes;
	const ledger = entries.length === 0 ? ['No minutes have been bought or used yet.'] : ['Latest entries:', ...entries.map(describeEntry)];
	return [`${minutes.organisationName}: ${words.headline}.`, words.buying, words.atNone, ...ledger].join('\n');
}

async function readMinutes(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	const minutes = await readReceptionistMinutes(supabaseServiceClient(), organisation);
	return minutes === null ? noMinutesHeld : describeMinutes(minutes);
}

async function topUpMinutes(caller: McpCaller, input: Record<string, unknown>): Promise<McpToolAnswer> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null || !caller.isStaff) return 'Only Your Business Today staff add receptionist minutes.';
	return answerOrRefusal(booksRefusalOpenings.saving, async () => {
		const service = supabaseServiceClient();
		const topUp = await topUpReceptionistMinutes(service, organisation, input, caller.accountId);
		const minutes = await readReceptionistMinutes(service, organisation);
		const now = minutes === null ? '' : `\n${describeMinutes(minutes)}`;
		return `Added ${topUp.minutes} minutes to ${organisation.name}. Draft invoice ${topUp.invoiceId} bills them in Books.${now}`;
	});
}

const { fewestMinutes, mostMinutes } = receptionistMinuteLimits;

export const receptionistMinutesActions: McpAction[] = [
	{
		name: 'read_receptionist_minutes',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary: "a company's receptionist minutes: how many are left, the billing schedule line that buys them, and its latest top-ups and calls",
		guidance: minutesGuidance,
		inputSchema: objectSchema({ organisationId: organisationIdField }, ['organisationId']),
		run: readMinutes
	},
	{
		name: 'top_up_receptionist_minutes',
		area: 'organisations',
		audience: 'staff',
		isWrite: true,
		summary: "add a one-off top-up of receptionist minutes to a company, invoiced on its own in Books at its schedule's price per minute",
		guidance: `${minutesGuidance} ${topUpGuidance}`,
		inputSchema: objectSchema(
			{
				organisationId: organisationIdField,
				minutes: { type: 'integer', description: `The whole minutes to add, ${fewestMinutes} to ${mostMinutes}` }
			},
			['organisationId', 'minutes']
		),
		run: topUpMinutes
	}
];

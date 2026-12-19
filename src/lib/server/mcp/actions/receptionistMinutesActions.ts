import { receptionistMinuteLimits } from '$lib/data/receptionistMinutes/receptionistMinutes';
import { describeMinutes } from './describeMinutesAnswer';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readReceptionistMinutes } from '$lib/server/receptionistMinutes/readReceptionistMinutes';
import { topUpReceptionistMinutes } from '$lib/server/receptionistMinutes/topUpReceptionistMinutes';
import { grantReceptionistMinutes } from '$lib/server/receptionistMinutes/grantReceptionistMinutes';
import { manageableOrganisation, notAnOrganisationManager } from '../organisationAccess';
import { objectSchema, readText, textField, type McpAction } from '../actionTypes';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { McpCaller } from '../resolveMcpCaller';
import type { McpToolAnswer } from '../mcpContent';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { organisationIdField } from './organisationDetailsFields';

const minutesGuidance =
	"A company's receptionist minutes are bought by the line of its billing schedule that buys them, added when each " +
	'invoice is raised, and carried forward without end. Each call the voice agent answers takes its length in whole ' +
	'minutes. With none left the receptionist does not answer: calls ring the team, then go to voicemail, and no minute ' +
	'is ever billed beyond those bought. Give the figures as they read; never work one out yourself.';

const buyingGuidance =
	"Only on the person's word, naming how many minutes. A manager of the company, or staff, buys them: they are added " +
	"at once and invoiced in Books at the price per minute of its billing schedule's minutes line. Read the answer back.";

const givingGuidance =
	'Only on the word of Your Business Today staff, with why the minutes are free. They are added at once and nothing ' +
	'is invoiced. Read the answer back.';

const noMinutesHeld = 'That company has no phone line and has never bought receptionist minutes.';

async function readMinutes(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	const minutes = await readReceptionistMinutes(supabaseServiceClient(), organisation);
	return minutes === null ? noMinutesHeld : describeMinutes(minutes);
}

async function minutesNow(organisation: Organisation): Promise<string> {
	const minutes = await readReceptionistMinutes(supabaseServiceClient(), organisation);
	return minutes === null ? '' : `\n${describeMinutes(minutes)}`;
}

async function buyMinutes(caller: McpCaller, input: Record<string, unknown>): Promise<McpToolAnswer> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null) return notAnOrganisationManager;
	return answerOrRefusal(booksRefusalOpenings.saving, async () => {
		const topUp = await topUpReceptionistMinutes(supabaseServiceClient(), organisation, input, caller.accountId);
		return `Bought ${topUp.minutes} minutes for ${organisation.name}, invoiced in Books.${await minutesNow(organisation)}`;
	});
}

async function giveMinutes(caller: McpCaller, input: Record<string, unknown>): Promise<McpToolAnswer> {
	const organisation = await manageableOrganisation(caller, readText(input, 'organisationId'));
	if (organisation === null || !caller.isStaff) return 'Only Your Business Today staff give receptionist minutes free.';
	return answerOrRefusal(booksRefusalOpenings.saving, async () => {
		const given = await grantReceptionistMinutes(supabaseServiceClient(), organisation, input, caller.accountId);
		return `Gave ${organisation.name} ${given} minutes free; nothing is invoiced.${await minutesNow(organisation)}`;
	});
}

const { fewestMinutes, mostMinutes, longestReason } = receptionistMinuteLimits;

const minutesField = { type: 'integer', description: `The whole minutes, ${fewestMinutes} to ${mostMinutes}` };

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
		name: 'buy_receptionist_minutes',
		area: 'organisations',
		audience: 'everyone',
		isWrite: true,
		summary: "buy a one-off top-up of receptionist minutes for a company you manage, invoiced in Books at its price per minute",
		guidance: `${minutesGuidance} ${buyingGuidance}`,
		inputSchema: objectSchema({ organisationId: organisationIdField, minutes: minutesField }, ['organisationId', 'minutes']),
		run: buyMinutes
	},
	{
		name: 'give_receptionist_minutes',
		area: 'organisations',
		audience: 'staff',
		isWrite: true,
		summary: 'give a company receptionist minutes free, with why: nothing is invoiced',
		guidance: `${minutesGuidance} ${givingGuidance}`,
		inputSchema: objectSchema(
			{ organisationId: organisationIdField, minutes: minutesField, reason: textField(`Why they are free, at most ${longestReason} characters`) },
			['organisationId', 'minutes', 'reason']
		),
		run: giveMinutes
	}
];

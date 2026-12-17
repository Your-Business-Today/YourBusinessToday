import { dailyPaceField, dailyPaceLimits } from '$lib/data/approaches/sendingPace';
import { describeLineUp, whenLinedUpGoes } from '$lib/data/approaches/describeLineUp';
import { lineUpTickedFirms, standDownFirm } from '$lib/server/approachLineUp/lineUpApproaches';
import { mostRowsShown } from '$lib/data/pipeline/pipelineView';
import { objectSchema, readText, readTextList, textField } from '../actionTypes';
import { sendOnFields } from '$lib/data/approaches/sendOnDay';
import { setDailyPace } from '$lib/server/approaches/setDailyPace';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const companyNumbersField = {
	type: 'array',
	items: { type: 'string' },
	description: `The company numbers of the firms whose emails at Ready to send are lined up, as read_pipeline gives them; at most ${mostRowsShown}, all or none`
};
const companyNumberField = textField('The firm’s company number, as read_pipeline gives it');
const sendOnDateField = textField('The UK day the emails may go from, as YYYY-MM-DD; leave it out for the next sending');
const sendOnTimeField = textField('The UK time on that day, as HH:MM; leave it out for the first sending hour, 9am');
const dailyPaceInput = textField(`The most emails a day the hourly sending keeps to, a whole number from ${dailyPaceLimits.fewest} to ${dailyPaceLimits.most}; empty to send up to the day's limit`);
const notAList = 'companyNumbers must be a list of company numbers, so nothing was lined up.';
const onlyOnTheirWord = 'Only on the person’s word in this conversation, naming the firms and the day: each email lined up goes out by itself, and an email that has gone cannot be called back. A rewrite stands an email down again.';

/** The Pipeline's Line up, Stand down and pace through the connector, through the same server functions as the page. */
export const approachLineUpActions: McpAction[] = [
	{
		name: 'line_up_approaches',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: `lines up the emails at Ready to send for the firms named, as the Pipeline's Line up the ticked does, to go at the next sending or held until a UK day and time. ${whenLinedUpGoes}`,
		guidance: onlyOnTheirWord,
		inputSchema: objectSchema({ companyNumbers: companyNumbersField, [sendOnFields.date]: sendOnDateField, [sendOnFields.time]: sendOnTimeField }, ['companyNumbers']),
		run: async (caller, input) => lineUp(caller, input)
	},
	{
		name: 'stand_down_approach',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'takes the email ready for a firm back out of the hourly sendings, as the Pipeline\'s Stand down does; it stays at Ready to send, and loses any day it was given',
		inputSchema: objectSchema({ companyNumber: companyNumberField }, ['companyNumber']),
		run: async (caller, input) => standDown(caller, input)
	},
	{
		name: 'set_approach_pace',
		area: 'clients',
		audience: 'staff',
		isWrite: true,
		summary: 'sets the most approach emails a day the hourly sending keeps to, below the day\'s limit, as the Pipeline\'s pace does; empty takes the pace away',
		guidance: 'On the person’s word, with the number they give.',
		inputSchema: objectSchema({ [dailyPaceField]: dailyPaceInput }, [dailyPaceField]),
		run: async (_caller, input) => (await setDailyPace(readText(input, dailyPaceField))).message
	}
];

async function lineUp(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const companyNumbers = readTextList(input, 'companyNumbers');
	if (companyNumbers === null) return notAList;
	const sendOn = { date: readText(input, sendOnFields.date), time: readText(input, sendOnFields.time) };
	const outcome = await lineUpTickedFirms(caller.supabase, companyNumbers, caller.accountId, sendOn);
	return typeof outcome === 'string' ? outcome : describeLineUp(outcome);
}

async function standDown(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const outcome = await standDownFirm(caller.supabase, readText(input, 'companyNumber'));
	return typeof outcome === 'string' ? outcome : describeLineUp(outcome);
}

import { automationLevels } from '$lib/data/savings/officeTasks';
import { clientIdField, describeVisitorStanding, withPortalVisitor } from '../portalVisitorAccess';
import { figureFormats, type FigureFormat } from '$lib/data/savings/savingsFormat';
import { objectSchema } from '../actionTypes';
import { readSavingsOfClient } from '$lib/server/portal/leadView/readSavingsOfClient';
import type { Figure } from '$lib/data/savings/figure';
import type { McpAction } from '../actionTypes';
import type { OfficeTaskRow, SavingsScreen } from '$lib/data/savings/savingsScreen';
import type { PortalVisitor } from '$lib/portal/portalVisitor';

export const noSavingsYet = 'No savings are worked out yet: they come from the answers your business gives before its first meeting with us.';
const assumptionNote = '* marks a figure that rests on an assumption, because an answer was left blank.';

/** A client contact's savings, read as the workflow map page of their portal shows them. */
export const portalSavingsActions: McpAction[] = [
	{
		name: 'read_my_savings',
		area: 'support',
		audience: 'everyone',
		isWrite: false,
		summary:
			'for a client contact: the savings on software, people and time worked out from the answers your business gave, ' +
			'the same figures as the savings screen of your meeting',
		inputSchema: objectSchema({ clientId: clientIdField }),
		run: async (caller, input) => withPortalVisitor(caller, input, readMySavings)
	}
];

async function readMySavings(visitor: PortalVisitor): Promise<string> {
	const standing = describeVisitorStanding(visitor);
	const screen = await readSavingsOfClient(visitor.clientId);
	if (screen === null) return `${standing} ${noSavingsYet}`;
	return [standing, '', ...taskLines(screen.tasks), '', ...givesBackLines(screen), '', assumptionNote].join('\n');
}

function written(figure: Figure, format: FigureFormat): string {
	const hasAssumption = figure.basis.some((source) => source.isAssumption);
	return `${figureFormats[format](figure.amount)}${hasAssumption ? ' *' : ''}`;
}

function taskLines(tasks: OfficeTaskRow[]): string[] {
	return ['## Your business today and automated', ...tasks.map(taskLine)];
}

function taskLine(task: OfficeTaskRow): string {
	const level = automationLevels[task.level];
	const { hoursAWeek, hoursBackAWeek } = task;
	if (hoursAWeek === null || hoursBackAWeek === null) return `- ${task.label}: ${level}.`;
	return `- ${task.label}: ${level}. Today ${written(hoursAWeek, 'hours')} a week, given back ${written(hoursBackAWeek, 'hours')} a week.`;
}

function givesBackLines(screen: SavingsScreen): string[] {
	return [
		'## What it gives back',
		`- Hours given back a year: ${written(screen.hoursBackAYear, 'hours')}`,
		`- What an hour of that work costs: ${written(screen.hourlyCost, 'poundsAnHour')}`,
		`- Yearly value of the hours: ${written(screen.yearlyValue, 'pounds')}`,
		`- Subscriptions replaced, a year: ${written(screen.subscriptionsReplaced, 'pounds')}`,
		`- Your Business Today's fee, a year: ${written(screen.ybtFee, 'pounds')}`,
		`- Net a year, after the fee: ${written(screen.net, 'pounds')}`
	];
}

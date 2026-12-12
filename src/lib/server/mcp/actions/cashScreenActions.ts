import { cashScreenTurnSource } from '$lib/server/watch/cashScreenTurnSource';
import { companiesHouseNotConfigured } from '$lib/server/register/watchRegister';
import { defaultLeastCash, readCashScreenNarrowing } from '$lib/data/cashScreenRules';
import { howToCarryOn, noSuchScreen } from '$lib/data/cashScreenAnswer';
import { getCashScreen, startCashScreen } from '$lib/server/cashScreens/cashScreenWriter';
import { getPatch } from '$lib/server/patches/getPatch';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { noSuchPatch } from './describePatch';
import { objectSchema, readText, textField } from '../actionTypes';
import { startFromConnector } from '$lib/server/backgroundRuns/startFromConnector';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const alreadyFinished = 'That screen is finished: read it with read_cash_screen.';
export const screenIdField = textField('The screen id, as start_cash_screen or list_cash_screens gave it');
const carryingOn = { what: 'The next turn of the screen', readItWith: 'read_cash_screen' };

/** Screening a territory for cash: starting a screen and carrying it on; cashScreenReadingActions reads what screens there are and what one found. */
export const cashScreenActions: McpAction[] = [
	{
		name: 'start_cash_screen',
		area: 'patches',
		audience: 'staff',
		isWrite: true,
		summary: "screen a territory's companies for cash at bank, in the background: each comes back as passes, passes through a connected company, maybe or fails",
		guidance:
			`Hubs and dormant companies are left out. Each company's latest accounts are read, and when its own cash falls short, who is behind it and their accounts. ` +
			`The least cash is ${defaultLeastCash} unless you give another, in whole pounds. Call list_cash_screens first: a screen already run for the same trade and cash is read, not run again. ` +
			`A screen with no sector and no SIC code is carried on only by you: the nightly run reads whole districts in the reading order on the Territories page. ${howToCarryOn}`,
		inputSchema: objectSchema(
			{
				patchId: textField('The territory id, as given by list_patches'),
				sector: textField('Only companies in this postcode sector, such as SM1 4'),
				sicCode: textField('Only companies whose SIC code starts with this, such as 41 or 41202'),
				leastCash: textField(`The least cash at bank a company needs, in whole pounds, digits only; ${defaultLeastCash} when left out`)
			},
			['patchId']
		),
		run: async (caller, input) => startScreen(caller, input)
	},
	{
		name: 'carry_on_cash_screen',
		area: 'patches',
		audience: 'staff',
		isWrite: true,
		summary: 'screen the next companies of a cash screen now, in the background for up to four minutes, and say how the turn before went',
		guidance:
			'It answers in seconds and the turn runs in the background; a call while a turn runs starts nothing. ' +
			'Call it again every few minutes until it answers that the screen is finished, then read_cash_screen. Companies House allows about fifty companies every five minutes, whoever asks, ' +
			'so a screen of hundreds takes the best part of an hour: narrow a screen by SIC code or sector to keep it short. When the answer says how long Companies House makes it wait, call again after that.',
		inputSchema: objectSchema({ screenId: screenIdField }, ['screenId']),
		run: async (caller, input) => carryOn(caller, readText(input, 'screenId'))
	}
];

async function startScreen(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const patch = await getPatch(caller.supabase, readText(input, 'patchId'));
	if (patch === null) return noSuchPatch;
	if (!isCompaniesHouseConfigured()) return companiesHouseNotConfigured;
	const narrowing = readCashScreenNarrowing(readText(input, 'sector'), readText(input, 'sicCode'), readText(input, 'leastCash'));
	if (typeof narrowing === 'string') return narrowing;
	const screen = await startCashScreen(caller.supabase, patch.id, narrowing, caller.accountId);
	return `Started screen ${screen.id} of ${patch.name}. ${howToCarryOn}`;
}

async function carryOn(caller: McpCaller, screenId: string): Promise<string> {
	const screen = await getCashScreen(caller.supabase, screenId);
	if (screen === null) return noSuchScreen;
	if (screen.finishedAt !== null) return alreadyFinished;
	if (!isCompaniesHouseConfigured()) return companiesHouseNotConfigured;
	return startFromConnector(caller, cashScreenTurnSource(screen).name, carryingOn);
}

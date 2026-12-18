import { parsedJsonOrNull } from '$lib/data/jsonText';
import { tradeReadySaveRules } from '$lib/data/tradeReady/account/tradeReadySaveRules';
import { formatShortDate } from '$lib/data/tradeReady/tradeReadyFormatting';
import { languages } from '$lib/data/tradeReady/wording/languages';
import { readTradeReadyAccount } from '$lib/server/tradeReady/readTradeReadyAccount';
import { saveTradeReadyFor } from '$lib/server/tradeReady/saveTradeReady';
import { setTradeReadyRemindersFor } from '$lib/server/tradeReady/setTradeReadyReminders';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const languageField = textField(`The language Trade Ready is read in: one of ${languages.join(', ')}`);
const askedForRemindersField = { type: 'boolean', description: 'True only when the person has said yes to reminders in so many words; false turns them off' };
const askedForRemindersRefusal = 'hasAskedForReminders must be true or false. Nothing was recorded.';
const nothingSaved = 'Nothing is saved to Trade Ready on this account yet.';

export const tradeReadyActions: McpAction[] = [
	{
		name: 'get_trade_ready_save',
		area: 'account',
		audience: 'everyone',
		isWrite: false,
		summary: 'Your Trade Ready save as the account page shows it: what your phone held when it last saved, its language, when, and whether reminders are on',
		inputSchema: objectSchema({}),
		run: async (caller) => describeSave(caller)
	},
	{
		name: 'save_trade_ready',
		area: 'account',
		audience: 'everyone',
		isWrite: true,
		summary: 'save Trade Ready to your account, replacing the last save, as the account page does',
		inputSchema: objectSchema(
			{ saved: textField(`What Trade Ready holds, as JSON text of one object, at most ${tradeReadySaveRules.savedMostCharacters} characters`), language: languageField },
			['saved', 'language']
		),
		run: async (caller, input) => saveFromConnector(caller, input)
	},
	{
		name: 'set_trade_ready_reminders',
		area: 'account',
		audience: 'everyone',
		isWrite: true,
		summary: 'turn Trade Ready reminder emails on or off, recording the words agreed to, as the account page does',
		inputSchema: objectSchema({ hasAskedForReminders: askedForRemindersField, language: languageField }, ['hasAskedForReminders', 'language']),
		run: async (caller, input) => setRemindersFromConnector(caller, input)
	}
];

async function describeSave(caller: McpCaller): Promise<string> {
	const { save, hasAskedForReminders } = await readTradeReadyAccount(caller.supabase, caller.accountId, caller.email);
	const reminders = `Reminders: ${hasAskedForReminders ? 'on' : 'off'}`;
	if (save === null) return [nothingSaved, reminders].join('\n');
	const { saved, language, savedAt } = save;
	return [`Saved ${formatShortDate(savedAt.slice(0, 10))} in ${language}`, reminders, '', JSON.stringify(saved)].join('\n');
}

async function saveFromConnector(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const saved = parsedJsonOrNull(readText(input, 'saved'));
	const refusal = await saveTradeReadyFor(caller.supabase, caller.accountId, saved, readText(input, 'language'));
	return refusal ?? 'Trade Ready is saved to your account.';
}

async function setRemindersFromConnector(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const { hasAskedForReminders } = input;
	if (typeof hasAskedForReminders !== 'boolean') return askedForRemindersRefusal;
	const refusal = await setTradeReadyRemindersFor(caller.supabase, caller.accountId, hasAskedForReminders, readText(input, 'language'));
	if (refusal !== null) return refusal;
	return hasAskedForReminders ? 'Reminders are on.' : 'Reminders are off.';
}

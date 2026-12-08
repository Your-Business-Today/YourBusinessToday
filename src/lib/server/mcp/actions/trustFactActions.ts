import { heldTrustFacts, type HeldTrustFact } from '$lib/data/trustAndSecurity/trustFact';
import { everyTrustFactKey, trustFactDescriptions } from '$lib/data/trustAndSecurity/trustFactKeys';
import { trustFactFields } from '$lib/data/trustAndSecurity/trustFactRules';
import { ukClockAt } from '$lib/data/ukClock';
import { readTrustFacts } from '$lib/server/trustFacts/readTrustFacts';
import { recordTrustFact } from '$lib/server/trustFacts/recordTrustFact';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const trustFactGuidance =
	'The trust and security page at /security reads these facts from our records, each with the day it was last checked. ' +
	'A fact a day past its lapse date comes off the page by itself, and whoever recorded it gets a to-do to check it again. ' +
	'Record a fact only from its evidence, such as the register entry, never from memory. Recording it again replaces it. ' +
	`The facts: ${everyTrustFactKey.map((key) => `${key} (${trustFactDescriptions[key]})`).join('; ')}.`;

export const trustFactActions: McpAction[] = [
	{
		name: 'read_trust_facts',
		area: 'support',
		audience: 'staff',
		isWrite: false,
		summary:
			'the facts the trust and security page reads from our records, with when each was checked and whether it has lapsed',
		guidance: trustFactGuidance,
		inputSchema: objectSchema({}),
		run: readFacts
	},
	{
		name: 'record_trust_fact',
		area: 'support',
		audience: 'admin',
		isWrite: true,
		summary:
			'record one fact the trust and security page shows, with the day it was checked, its evidence and when it lapses',
		guidance: trustFactGuidance,
		inputSchema: objectSchema(
			{
				[trustFactFields.key]: textField(`One of: ${everyTrustFactKey.join(', ')}`),
				[trustFactFields.statement]: textField('What the page says, in a sentence, at most 400 characters'),
				[trustFactFields.evidenceAddress]: textField('The https:// address that proves it, such as the register entry'),
				[trustFactFields.lastCheckedOn]: textField('The day it was last checked, as YYYY-MM-DD'),
				[trustFactFields.lapsesOn]: textField(
					'The day it stops being true, as YYYY-MM-DD; leave out when it does not lapse'
				)
			},
			[trustFactFields.key, trustFactFields.statement, trustFactFields.lastCheckedOn]
		),
		run: recordFact
	}
];

async function readFacts(caller: McpCaller): Promise<string> {
	const today = ukClockAt(new Date()).date;
	const facts = heldTrustFacts(await readTrustFacts(caller.supabase), today);
	const recordedKeys = new Set(facts.map((fact) => fact.key));
	const missing = everyTrustFactKey.filter((key) => !recordedKeys.has(key));
	const lines = facts.map(describeFact);
	const missingLine =
		missing.length === 0 ? [] : [`Not recorded yet, shown as still to confirm: ${missing.join(', ')}.`];
	return [...lines, ...missingLine].join('\n') || 'No fact is recorded yet.';
}

function describeFact(fact: HeldTrustFact): string {
	const lapse = fact.lapsesOn === null ? 'does not lapse' : `lapses ${fact.lapsesOn}`;
	const standing = fact.hasLapsed ? ' LAPSED, off the page' : '';
	const evidence = fact.evidenceAddress === null ? '' : `, evidence ${fact.evidenceAddress}`;
	return `- ${fact.key}: ${fact.statement} (checked ${fact.lastCheckedOn}, ${lapse}${evidence})${standing}`;
}

async function recordFact(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const given = Object.fromEntries(Object.values(trustFactFields).map((field) => [field, readText(input, field)]));
	const recorded = await recordTrustFact(caller.supabase, given, caller.accountId);
	if (typeof recorded === 'string') return `${recorded} Nothing was recorded.`;
	return `Recorded ${recorded.key}: ${recorded.statement} It shows on /security from now on.`;
}

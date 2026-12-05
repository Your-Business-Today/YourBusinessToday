import { accountNameLookup } from '$lib/data/accountNames';
import { createPatch, patchOutcomes, refusalFor } from '$lib/server/patches/createPatch';
import { describePatchInFull, describePatchList, noSuchPatch } from './describePatch';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { getPatch } from '$lib/server/patches/getPatch';
import { listPatchesWithCentres } from '$lib/server/patches/listPatchesWithCentres';
import { freeDistrictsOf, suggestDistricts } from '$lib/server/patches/suggestDistricts';
import { parseRadiusMiles, radiusOrder } from '$lib/data/mapRadii';
import { readPatchSeed, validatePatch } from '$lib/data/patchRules';
import { objectSchema, readText, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';

const radiusField = textField(`How far around the place to take districts, in miles: ${radiusOrder.join(', ')} — 3 when left out`);
const postcodesUnreachable = 'The postcode service could not be reached just now — try again in a moment.';

export const patchActions: McpAction[] = [
	{
		name: 'list_patches',
		area: 'patches',
		audience: 'staff',
		isWrite: false,
		summary: 'every territory being worked: its postcode districts and who works it',
		inputSchema: objectSchema({}),
		run: async (caller) => describePatchList(await listPatchesWithCentres(caller.supabase))
	},
	{
		name: 'create_patch',
		area: 'patches',
		audience: 'staff',
		isWrite: true,
		summary: 'save an area you work as a named territory over its postcode districts',
		guidance:
			'A territory is the ground one person works, so name it for the place (Kingston, Guildford). ' +
			'Give its postcode districts, such as "KT1 to KT3, TW10". To start from a place instead, give a town or ' +
			'postcode and a radius: the districts within it that no territory holds are taken. ' +
			'A district sits in one territory only, so one another territory holds is refused by name.',
		inputSchema: objectSchema(
			{
				name: textField('What the territory is called, such as Kingston'),
				districts: textField('Its postcode districts, such as KT1 to KT3, TW10 — leave out to take them from a place and a radius'),
				centrePostcode: textField('A town or full postcode to take the districts around, when districts is left out'),
				radiusMiles: radiusField
			},
			['name']
		),
		run: async (caller, input) => savePatch(caller, input)
	},
	{
		name: 'read_patch',
		area: 'patches',
		audience: 'staff',
		isWrite: false,
		summary: 'one territory in full: its postcode districts, SIC codes and who works it',
		inputSchema: objectSchema({ patchId: textField('The territory id, as given by list_patches') }, ['patchId']),
		run: async (caller, input) => describeOnePatch(caller, input)
	}
];

async function savePatch(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const districts = readText(input, 'districts') || (await districtsAround(caller, input).catch(() => null));
	if (districts === null) return postcodesUnreachable;
	const seed = readPatchSeed({ name: readText(input, 'name'), districts });
	const refusal = validatePatch(seed);
	if (refusal !== null) return refusal;
	const outcome = await createPatch(caller.supabase, seed, caller.accountId).catch(() => null);
	if (outcome === null) return postcodesUnreachable;
	if (outcome.kind !== patchOutcomes.created) return refusalFor(outcome, seed) ?? noSuchPatch;
	const patch = await getPatch(caller.supabase, outcome.patchId);
	if (patch === null) return noSuchPatch;
	return `${patch.name} is saved as a territory over ${patch.outcodes.join(', ')} — id ${patch.id}.`;
}

/** The districts within the radius of the place named that no territory holds yet, as a list to read; empty when the place is unknown. */
async function districtsAround(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const place = readText(input, 'centrePostcode');
	if (place === '') return '';
	const suggestion = await suggestDistricts(caller.supabase, { place, radiusMiles: parseRadiusMiles(readText(input, 'radiusMiles')) });
	return suggestion === null ? '' : freeDistrictsOf(suggestion).join(', ');
}

async function describeOnePatch(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const patch = await getPatch(caller.supabase, readText(input, 'patchId'));
	if (patch === null) return noSuchPatch;
	const owners = await getAccountsById(caller.supabase, patch.ownerAccountId === null ? [] : [patch.ownerAccountId]);
	const ownerName = patch.ownerAccountId === null ? 'nobody' : accountNameLookup(owners)(patch.ownerAccountId);
	return describePatchInFull(patch, ownerName);
}

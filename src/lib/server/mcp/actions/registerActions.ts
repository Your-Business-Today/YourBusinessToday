import { companiesHouseNotConfigured } from '$lib/server/register/watchRegister';
import { daysAgo } from '$lib/data/days';
import { geocodeRegisterSourceName } from '$lib/server/watch/geocodeRegisterSource';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import { objectSchema, readText, textField } from '../actionTypes';
import { patchCompaniesSource } from '$lib/server/watch/patchCompaniesSource';
import { startFromConnector } from '$lib/server/backgroundRuns/startFromConnector';
import { validateFeedSince } from '$lib/data/areaFeedChoices';
import { watchOutcode } from '$lib/server/register/watchOutcode';
import { withPatch } from '$lib/server/patches/withPatch';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import type { Patch } from '$lib/server/patches/patchRecord';

const oneDay = 1;
const geocoding = { what: 'Geocoding the register postcodes', readItWith: 'read_patch_companies' };
const pulling = { what: 'Pulling the territory’s companies', readItWith: 'read_patch_companies' };

export const registerActions: McpAction[] = [
	{
		name: 'geocode_register_postcodes',
		area: 'patches',
		audience: 'staff',
		isWrite: true,
		summary: 'place on the map the register postcodes the territories have not located yet, in the background for up to four minutes, and say how many the run before left',
		guidance:
			'It answers in seconds and the geocoding runs in the background; a call while it runs starts nothing. ' +
			'Call it again every few minutes until the run before says every postcode is located; it looks postcodes up a hundred at a time through postcodes.io. ' +
			'A postcode that service does not know is left out for a month, then asked about again, so the count does reach nothing.',
		inputSchema: objectSchema({}),
		run: async (caller) => startFromConnector(caller, geocodeRegisterSourceName, geocoding)
	},
	{
		name: 'run_patch_watch',
		area: 'patches',
		audience: 'admin',
		isWrite: true,
		summary: 'ask Companies House now for the companies incorporated, dissolved or in trouble in one territory since a day, as the nightly watch does',
		inputSchema: objectSchema({ patchId: textField('The territory id'), since: textField('The day to check from, as YYYY-MM-DD; yesterday when left out') }, ['patchId']),
		run: async (caller, input) => withPatch(caller, input, (patch) => watchNow(caller, patch, readText(input, 'since')))
	},
	{
		name: 'pull_patch_companies',
		area: 'patches',
		audience: 'staff',
		isWrite: true,
		summary: "pull every active company registered in a territory's outcodes from Companies House onto the register, in the background, carrying on from the last run",
		guidance:
			'It answers in seconds and the pull runs in the background for up to five minutes; a call while it runs starts nothing. ' +
			'Call it again every few minutes until the run before says every outcode is pulled; each call carries on at the outcode after the last one finished. Then geocode_register_postcodes until nothing remains, and read_patch_companies lists them.',
		inputSchema: objectSchema({ patchId: textField('The territory id, as given by list_patches') }, ['patchId']),
		run: async (caller, input) => withPatch(caller, input, (patch) => pullNow(caller, patch))
	}
];

async function pullNow(caller: McpCaller, patch: Patch): Promise<string> {
	if (!isCompaniesHouseConfigured()) return companiesHouseNotConfigured;
	return startFromConnector(caller, patchCompaniesSource(patch).name, pulling);
}

async function watchNow(caller: McpCaller, patch: Patch, since: string): Promise<string> {
	if (!isCompaniesHouseConfigured()) return companiesHouseNotConfigured;
	const refusal = validateFeedSince(since === '' ? null : since);
	if (refusal !== null) return refusal;
	const day = since === '' ? daysAgo(oneDay) : since;
	const { outcodes, sicCodes } = patch;
	let written = 0;
	for (const outcode of outcodes) written += await watchOutcode(caller.supabase, outcode, sicCodes, day);
	return `${written} companies seen across ${outcodes.length} outcodes since ${day}; the feed carries the incorporations and dissolutions.`;
}

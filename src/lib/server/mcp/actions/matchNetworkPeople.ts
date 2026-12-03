import { networkConnectionLimits } from '$lib/data/networkConnectionRules';
import { factList, isRefusal, requiredFactText } from '$lib/data/factFieldReading';
import { findNamesakes } from '$lib/server/network/networkPeople';
import { getPlacesOfPerson } from '$lib/server/network/getPlacesOfPeople';
import { trimmedText } from '$lib/data/trimmedText';
import type { McpCaller } from '../resolveMcpCaller';

type NameToMatch = { name: string; organisation: string };

/** For each name a screenshot gives, the people on the register it could be, or that it is someone new. */
export async function matchNetworkPeople(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const names = readNames(input);
	if (typeof names === 'string') return names;
	const answers: string[] = [];
	for (const name of names) answers.push(await describeMatches(caller, name));
	return answers.join('\n\n');
}

function readNames(input: Record<string, unknown>): NameToMatch[] | string {
	const items = factList(input.names, 'names', networkConnectionLimits.mostNamesToMatch);
	if (isRefusal(items)) return items.refusal;
	const names: NameToMatch[] = [];
	for (const [index, item] of items.entries()) {
		const given = (item ?? {}) as Record<string, unknown>;
		const name = requiredFactText(given.name, `names[${index}].name`, networkConnectionLimits.longestPersonName);
		if (isRefusal(name)) return name.refusal;
		names.push({ name, organisation: trimmedText(given.organisation) });
	}
	return names;
}

async function describeMatches(caller: McpCaller, wanted: NameToMatch): Promise<string> {
	const namesakes = await findNamesakes(caller.supabase, wanted.name);
	if (namesakes.length === 0) return `${wanted.name}: nobody on the People register has this name, so they are new (newPersonName).`;
	const lines = [`${wanted.name}: ${namesakes.length} on the People register with this name — ask the staff member which, if any, it is:`];
	for (const namesake of namesakes) {
		const places = await getPlacesOfPerson(caller.supabase, namesake.id);
		lines.push(`- person ${namesake.id}: ${describePlaces(places)}${sameOrganisationNote(places, wanted)}`);
	}
	return lines.join('\n');
}

function describePlaces(places: string[]): string {
	if (places.length === 0) return 'no organisation known';
	return places.join(', ');
}

function sameOrganisationNote(places: string[], wanted: NameToMatch): string {
	if (wanted.organisation === '') return '';
	const organisation = wanted.organisation.toLowerCase();
	const isAtIt = places.some((place) => place.toLowerCase().includes(organisation));
	if (!isAtIt) return '';
	return ` — at ${wanted.organisation}, as the screenshot says`;
}

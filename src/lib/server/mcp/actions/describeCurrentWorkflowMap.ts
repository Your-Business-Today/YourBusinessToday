import { currentMapOf } from '$lib/data/workflowMap/currentMap';
import { describeMapContents, tallySentence } from './describeWorkflowMap';
import type { OrganisationWorkflowMaps } from '$lib/data/workflowMap/organisationWorkflowMaps';

const workedOutNote =
	'Worked out on every read and never filed: the AI-first map, with each station still only planned shown as the Before has it done. ' +
	'It changes when the AI-first map is filed again with a station gone live.';

export function noCurrentMapYet(organisationName: string): string {
	return `No Current map of ${organisationName} yet: it is worked out once an AI-first map (stage after) is filed.`;
}

/** The Current map as Markdown a Claude can work from, with the versions it was worked out from. */
export function describeCurrentWorkflowMap(organisationName: string, maps: OrganisationWorkflowMaps, productNames: Map<string, string>): string {
	const { before, after } = maps;
	const current = currentMapOf(maps);
	if (current === null || after === null) return noCurrentMapYet(organisationName);
	const beforeVersion = before === null ? 'no Before' : `Before version ${before.versionNumber}`;
	const header = `## Current: workflow map of ${organisationName}, from AI-first version ${after.versionNumber} and ${beforeVersion}`;
	const contents = describeMapContents(current, { productNames, standings: null, confirmation: null });
	return [header, `${tallySentence(current)} ${workedOutNote}`, contents].join('\n\n');
}

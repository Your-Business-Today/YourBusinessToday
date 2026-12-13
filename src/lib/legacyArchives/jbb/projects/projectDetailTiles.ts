import { formatBritishDate } from '$lib/data/britishDate';
import { organisationNames, wordsFor } from './archivedProjectWords';
import type { ArchivedProject } from './archivedProject';

/** One tile of a project's Details pane: what it is, and what the portal kept for it. */
export type DetailTile = { label: string; value: string };

const notSet = 'Not set';
const notMapped = 'Not mapped';
const keptTrue = 'true';
const legalHoldWords = { on: 'On hold', off: 'Off' };

/** The Details pane's tiles, in the order the portal's settings drew them. */
export function projectDetailTilesOf(project: ArchivedProject): DetailTile[] {
	const { fields } = project;
	return [
		{ label: 'Stage', value: project.stageName },
		{ label: 'Entity', value: wordsFor(organisationNames, fields.Organisation ?? '') },
		{ label: 'Project Manager', value: orWhenBlank(fields.ProjectManagerEmail, notSet) },
		{ label: 'Client', value: orWhenBlank(project.clientName, notSet) },
		{ label: 'Site manager', value: orWhenBlank(joinedKept([fields.SiteManagerName, fields.SiteManagerEmail], ' · '), notSet) },
		{ label: 'Site address', value: orWhenBlank(joinedKept([fields.AddressLine, fields.Town, fields.Postcode], ', '), notSet) },
		{ label: 'Xero site', value: orWhenBlank(fields.XeroSiteName, notSet) },
		{ label: 'Xero contact', value: orWhenBlank(fields.XeroContactName, notMapped) },
		{ label: 'Legal hold', value: fields.IsOnLegalHold === keptTrue ? legalHoldWords.on : legalHoldWords.off }
	];
}

/** When the project was set up in the portal, or nothing when the export kept no date. */
export function createdOnOf(project: ArchivedProject): string {
	const { fields } = project;
	const createdAt = fields.CreatedAt ?? '';
	return createdAt === '' ? '' : formatBritishDate(createdAt);
}

function joinedKept(values: (string | undefined)[], separator: string): string {
	return values.filter((value) => (value ?? '') !== '').join(separator);
}

function orWhenBlank(value: string | undefined, blankWords: string): string {
	const kept = value ?? '';
	return kept === '' ? blankWords : kept;
}

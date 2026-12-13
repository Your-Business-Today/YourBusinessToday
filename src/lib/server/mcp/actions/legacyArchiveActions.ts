import { finishArchive, grantUploads, loadRows, recordArrivals, startArchive } from './legacyArchiveRuns';
import { legacyArchiveActionNames, scriptPlace } from './describeLegacyArchive';
import { oneLegacyArchiveSchema, startLegacyArchiveSchema } from './legacyArchiveSchemas';
import type { McpAction } from '../actionTypes';

const projectsArea = 'projects';
const everyone = 'everyone';

const keptWhole =
	'The archive keeps a shut-down system’s export exactly as exported and only reads: nothing in it is converted, ' +
	'and once finished nothing adds to it, changes it or deletes from it.';

/** The connector actions that take a portal's export into a project's legacy archive, piece by piece, and finish it whole. */
export const legacyArchiveActions: McpAction[] = [
	{
		name: legacyArchiveActionNames.start,
		area: projectsArea,
		audience: everyone,
		isWrite: true,
		summary: 'begin keeping a shut-down system’s whole export on a project: its tables, files and SQL backup',
		guidance:
			`${keptWhole} Unzip the export on the person’s own machine, read its README.md for its reference and when it was built, ` +
			`and run the script in ${scriptPlace} there. Starting the same export again finds the archive already begun and adds nothing.`,
		inputSchema: startLegacyArchiveSchema,
		run: startArchive
	},
	{
		name: legacyArchiveActionNames.grant,
		area: projectsArea,
		audience: everyone,
		isWrite: true,
		summary: 'lay out an archive’s pieces from its manifest and grant upload links for the ones not yet arrived, many at a time',
		guidance: 'The answer is one link to the list of upload links, for the script’s send command; never fetch the list into the conversation.',
		inputSchema: oneLegacyArchiveSchema,
		run: grantUploads
	},
	{
		name: legacyArchiveActionNames.record,
		area: projectsArea,
		audience: everyone,
		isWrite: true,
		summary: 'record the pieces of an archive that have arrived at the size the export declares',
		inputSchema: oneLegacyArchiveSchema,
		run: recordArrivals
	},
	{
		name: legacyArchiveActionNames.finish,
		area: projectsArea,
		audience: everyone,
		isWrite: true,
		summary: 'finish an archive once everything the export declares has arrived, or name what is still missing',
		guidance: 'Refused while any table, file or SQL file has not arrived, naming them; once finished the archive reads complete.',
		inputSchema: oneLegacyArchiveSchema,
		run: finishArchive
	},
	{
		name: legacyArchiveActionNames.load,
		area: projectsArea,
		audience: everyone,
		isWrite: true,
		summary: 'load the rows of a finished archive’s tables from their CSVs, so the project’s Legacy data tab can page, sort and search them',
		guidance:
			'Each call loads for about a minute, a table at a time, and carries on where the last stopped without loading a row twice: ' +
			'call it again while it names tables still waiting. The rows are kept as the CSVs give them; nothing in them is converted.',
		inputSchema: oneLegacyArchiveSchema,
		run: loadRows
	}
];

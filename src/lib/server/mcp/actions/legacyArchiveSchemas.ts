import { LegacyArchiveLimits } from '$lib/legacyArchives/legacyArchiveLimits';
import { objectSchema, textField } from '../actionTypes';

const { longestSourceSystem, longestExportReference } = LegacyArchiveLimits;

const archiveIdField = textField('The archive id, as start_legacy_archive gives it');

export const startLegacyArchiveSchema = objectSchema(
	{
		projectId: textField('The project the archive is kept on, as list_projects gives it'),
		sourceSystem: textField(`The system the export came from, such as Jewel Bespoke Build portal, at most ${longestSourceSystem} characters`),
		exportReference: textField(`The export's own reference or name, as its README.md gives it, at most ${longestExportReference} characters`),
		exportBuiltAt: textField('When the export was built, as an ISO date and time such as 2026-12-03T14:05:00Z')
	},
	['projectId', 'sourceSystem', 'exportReference', 'exportBuiltAt']
);

export const oneLegacyArchiveSchema = objectSchema({ archiveId: archiveIdField }, ['archiveId']);

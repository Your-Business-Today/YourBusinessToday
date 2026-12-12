import { exportedSentence } from '$lib/data/organisationExport/exportedSentence';
import { exportOrganisationData } from './exportOrganisationData';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { WatchSource } from '$lib/server/watch/watchSource';

export const organisationExportSourcePrefix = 'organisation_export:';
const keySeparator = ':';

/** The name a person's export of an organisation runs under: one person's export is never started twice at once. */
export function organisationExportSourceName(organisationId: string, exportedBy: string): string {
	return `${organisationExportSourcePrefix}${organisationId}${keySeparator}${exportedBy}`;
}

/** The organisation and the person a run's key names, in that order. */
export function splitOrganisationExportKey(key: string): { organisationId: string; exportedBy: string } {
	const [organisationId = '', exportedBy = ''] = key.split(keySeparator);
	return { organisationId, exportedBy };
}

/** Everything the organisation keeps, exported in the background for the manager who asked, so the page answers at once. */
export function organisationExportSource(organisation: Organisation, exportedBy: string): WatchSource {
	return {
		name: organisationExportSourceName(organisation.id, exportedBy),
		summary: `exports everything ${organisation.name} keeps, for the manager who asked`,
		run: async (supabase) => {
			const finished = await exportOrganisationData(supabase, organisation, exportedBy);
			return { rowsWritten: finished.rowCount, resumeMarker: '', note: exportedSentence(organisation.name, finished), isFinished: true };
		}
	};
}

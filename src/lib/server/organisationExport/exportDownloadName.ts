const exportedOnDateLength = 10;

/** What an export's zips download as: the organisation's name and the day it was exported. */
export function exportDownloadName(organisationName: string, exportedAt: string): string {
	return `${organisationName}-data-${exportedAt.slice(0, exportedOnDateLength)}`;
}

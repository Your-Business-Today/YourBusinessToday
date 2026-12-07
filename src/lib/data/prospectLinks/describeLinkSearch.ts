/** One group of linked firms, each by its number and the register's name. */
export type NamedGroup = { companyNumber: string; name: string }[];

/** What a search for linked firms did: how many firms' directors it read, how many wait, and every group as it stands. */
export type LinkSearch = { isCompaniesHouseReadable: boolean; countRead: number; countSkippedForRedFlags: number; countStillToRead: number; groups: NamedGroup[] };

function readingLine({ isCompaniesHouseReadable, countRead, countStillToRead }: LinkSearch): string {
	if (!isCompaniesHouseReadable) return 'Companies House cannot be read from this site just now, so no directors were read: the links below come from the emails kept.';
	if (countStillToRead > 0) return `Read the directors of ${countRead} firm(s) from Companies House; ${countStillToRead} still to read: call find_linked_prospects again.`;
	return `Read the directors of ${countRead} firm(s) from Companies House; every picked firm's directors are read.`;
}

function skippedLine({ countSkippedForRedFlags }: LinkSearch): string[] {
	if (countSkippedForRedFlags === 0) return [];
	return [`Skipped ${countSkippedForRedFlags} firm(s) for red flags on Companies House (a strike-off notice, years of accounts filed in one day, or directors coming and going): each card says which.`];
}

function groupLine(group: NamedGroup): string {
	return `- ${group.map(({ name, companyNumber }) => `${name} (${companyNumber})`).join(', ')}`;
}

/** The search as a Claude reads it: what was read, then each group of firms taken to be one business. */
export function describeLinkSearch(search: LinkSearch): string {
	const { groups } = search;
	const heading = groups.length === 0 ? 'No picked firms are linked.' : `${groups.length} group(s) of linked firms, each written to in one email:`;
	const howToChange = 'read_pipeline with a companyNumber says why a firm is linked; unlink_prospects when two are not the same business.';
	return [readingLine(search), ...skippedLine(search), '', heading, ...groups.map(groupLine), '', howToChange].join('\n');
}

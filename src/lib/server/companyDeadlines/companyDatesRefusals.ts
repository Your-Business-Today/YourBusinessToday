/** Why an organisation's dates could not be read, in the words the page and the connector both give. */
export const companyDatesRefusals = {
	noCompanyNumber: (organisationName: string) =>
		`${organisationName} has no company number on its details, so there are no Companies House dates to read. Add it on the organisation's page.`,
	noKey: 'Companies House is not configured on this site, so the dates cannot be read until its key is set.',
	unknownCompany: (companyNumber: string) => `Companies House has no company numbered ${companyNumber}. Check the number on the organisation's details.`,
	refusedRead: (status: number) => `Companies House answered with status ${status}, so the dates were not read. They are read again on the next daily run.`
};

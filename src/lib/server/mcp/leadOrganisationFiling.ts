export const leadClientField = 'clientId';

/** The lead a first filing is for, on every filing that opens a lead's organisation by itself. */
export const leadToFileForField = {
	type: 'string',
	description:
		'In place of organisationId, for a lead that has no organisation yet: the lead, as list_clients gives its id. ' +
		'Its organisation is opened in its name by this filing, with Your Business Brain on and nobody invited.'
};

/** The first things filed for a business: each takes a lead by clientId and opens its organisation with no press. */
export const filingsThatOpenALeadsOrganisation: ReadonlySet<string> = new Set([
	'file_business_brain_page',
	'file_business_brain_pages',
	'file_business_brain_domain',
	'file_workflow_map'
]);

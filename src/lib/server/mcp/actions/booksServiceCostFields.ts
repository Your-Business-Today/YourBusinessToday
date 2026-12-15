import { serviceKeys } from '$lib/data/books/serviceCosts/registerServices';
import { serviceCostSources } from '$lib/data/books/serviceCosts/serviceCostRules';
import { textField } from '../actionTypes';

export const serviceField = { type: 'string', enum: serviceKeys, description: 'The service on the register, as read_service_costs names it' };

export const payerOrganisationField = textField('The company, by its id as read_service_costs or list_organisations gives it');

export const serviceMonthField = textField('Leave out for last month, or the month to read, written as 2026-11');

export const serviceCostFields = {
	service: serviceField,
	payerOrganisationId: textField('The company that paid the bill, by its id as read_service_costs or list_organisations gives it'),
	billedOn: textField('The date on the bill, written as 2026-11-30'),
	amount: { type: 'number', description: 'The bill in pounds as its company keeps it, above zero and to at most two places, such as 56.25' },
	source: {
		type: 'string',
		enum: serviceCostSources,
		description: "Where it was read: jewel_property_serve_xero or jewel_pfp_xero from that portal's connector, typed for one a person gave"
	},
	billReference: textField("Leave out, or the bill's number as its company's books give it, such as D4RY3AW3-0006")
};

export const serviceCostGuidance =
	"The services register (the YourBusinessToday project's 'Services register' document) is filled from what these read. " +
	"YBT's own costs are read from YBT's books, never recorded. Jewel Property Serve's and Jewel PFP's bills are read through each portal's own " +
	'connector, read only, and recorded here; Jewel Enterprises and Jewel Bespoke Build bills are typed in. read_agent_skill with the key ' +
	'service_costs_from_bills gives the whole monthly run.';

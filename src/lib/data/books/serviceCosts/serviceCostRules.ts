import { serviceKeys, type ServiceKey } from './registerServices';

/** Where a kept cost was read from (migration 0465 holds the same list); YBT's own costs are read from its books, never kept. */
export const serviceCostSources = ['jewel_property_serve_xero', 'jewel_pfp_xero', 'typed'] as const;
export type ServiceCostSource = (typeof serviceCostSources)[number];

export const serviceCostSourceLabels: Record<ServiceCostSource, string> = {
	jewel_property_serve_xero: "Jewel Property Serve's Xero",
	jewel_pfp_xero: "Jewel PFP's Xero",
	typed: 'Typed in'
};

export const serviceCostLimits = { longestBillReference: 100 } as const;

/** A bill from a service's supplier, as another company paid it. */
export type ServiceCost = {
	service: ServiceKey;
	payerOrganisationId: string;
	billedOn: string;
	amount: number;
	source: ServiceCostSource;
	billReference: string;
};

export const serviceCostRefusals = {
	serviceNotKnown: `service is one of ${serviceKeys.join(', ')}.`,
	sourceNotKnown: `source is one of ${serviceCostSources.join(', ')}.`,
	referenceTooLong: `billReference is at most ${serviceCostLimits.longestBillReference} characters.`,
	amountNothing: 'amount is above zero.',
	payerNotReached: 'payerOrganisationId is not an organisation you reach; list_organisations lists them.'
} as const;

export function isServiceCostSource(candidate: string): candidate is ServiceCostSource {
	return (serviceCostSources as readonly string[]).includes(candidate);
}

import { sumMoney } from '$lib/data/books/money';
import { registerServices, type RegisterService, type ServiceKey } from './registerServices';

/** One bill on the register: the company that paid it, when, how much, and where it was read from. */
export type ServiceCostEntry = {
	service: ServiceKey;
	payerOrganisationId: string;
	billedOn: string;
	amount: number;
	readFrom: string;
	billReference: string;
};

/** A service's line on the register for a month: its bills, who paid them, who should, and whether the two differ. */
export type ServiceCostLine = {
	service: ServiceKey;
	title: string;
	costs: ServiceCostEntry[];
	hasBills: boolean;
	total: number;
	paidBy: string[];
	shouldPay: string | null;
	isPaidByWrongCompany: boolean;
};

/** What the register is made from: the month's bills, who should pay each service, and each company's name by its id. */
export type ServiceCostReadings = { costs: ServiceCostEntry[]; shouldPayBy: Map<ServiceKey, string>; companyNames: Map<string, string> };

const unnamedCompany = 'a company you cannot reach';

function lineOf(service: RegisterService, { costs, shouldPayBy, companyNames }: ServiceCostReadings): ServiceCostLine {
	const nameOf = (organisationId: string) => companyNames.get(organisationId) ?? unnamedCompany;
	const own = costs.filter((cost) => cost.service === service.key);
	const payerIds = [...new Set(own.map((cost) => cost.payerOrganisationId))];
	const shouldPayId = shouldPayBy.get(service.key) ?? null;
	const isPaidByWrongCompany = shouldPayId !== null && payerIds.some((payerId) => payerId !== shouldPayId);
	return {
		service: service.key,
		title: service.title,
		costs: own,
		hasBills: own.length > 0,
		total: sumMoney(own.map((cost) => cost.amount)),
		paidBy: payerIds.map(nameOf),
		shouldPay: shouldPayId === null ? null : nameOf(shouldPayId),
		isPaidByWrongCompany
	};
}

/** Every service on the register, in its order, with the month's bills and any paid by a company other than the one that should. */
export function serviceCostLinesOf(readings: ServiceCostReadings): ServiceCostLine[] {
	return registerServices.map((service) => lineOf(service, readings));
}

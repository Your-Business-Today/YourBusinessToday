import { shiftMonth, monthOfDay, validateMonthKey } from '$lib/data/books/monthKey';
import { readServiceCost, readServiceKey } from '$lib/data/books/serviceCosts/serviceCostInput';
import { serviceCostRefusals } from '$lib/data/books/serviceCosts/serviceCostRules';
import { serviceTitles } from '$lib/data/books/serviceCosts/registerServices';
import { describeServiceCosts } from '$lib/data/books/serviceCosts/describeServiceCosts';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { ukToday } from '$lib/data/ukClock';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { readServiceCosts } from '$lib/server/books/serviceCosts/readServiceCosts';
import { keepServiceCost } from '$lib/server/books/serviceCosts/serviceCostRecords';
import { keepServicePayer } from '$lib/server/books/serviceCosts/servicePayers';
import { reachedCompanyName } from '$lib/server/books/serviceCosts/reachedCompanies';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readText, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { payerOrganisationField, serviceCostFields, serviceCostGuidance, serviceField, serviceMonthField } from './booksServiceCostFields';

const monthBefore = -1;

const monthAsked = (input: Record<string, unknown>) => readText(input, 'month') || shiftMonth(monthOfDay(ukToday()), monthBefore);

export const booksServiceCostActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_service_costs',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "read a month of the services register: each service's bills, the company that paid each, who should pay, and every one paid by the wrong company",
		guidance: serviceCostGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, month: serviceMonthField }, ['organisationId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const month = monthAsked(input);
				refuseWhen(validateMonthKey('month', month));
				const register = await readServiceCosts(caller.supabase, organisation.id, month);
				const companyNames = new Map(register.companies.map((company) => [company.id, company.name]));
				return describeServiceCosts(month, register.lines, companyNames);
			})
	}),
	moduleAction('books', {
		name: 'record_service_cost',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "keep one bill from a service's supplier on the services register, with the company that paid it; the same bill recorded again replaces it",
		guidance: `${serviceCostGuidance} Record each bill exactly as its company's books hold it; never guess an amount or a company.`,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, ...serviceCostFields }, ['organisationId', 'service', 'payerOrganisationId', 'billedOn', 'amount', 'source']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const kept = readServiceCost(input);
				if (typeof kept === 'string') throw new BooksRefusal(kept);
				const payerName = await reachedCompanyName(caller.supabase, kept.payerOrganisationId);
				await keepServiceCost(caller.supabase, organisation.id, kept, caller.accountId);
				return `Kept ${serviceTitles[kept.service]}'s bill of ${formatPoundsAndPence(kept.amount)} on ${kept.billedOn}, paid by ${payerName}.`;
			})
	}),
	moduleAction('books', {
		name: 'set_service_payer',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: 'set which company should pay for a service on the services register, so a bill paid by any other is flagged',
		guidance: `${serviceCostGuidance} Set it only as the person decides it.`,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, service: serviceField, payerOrganisationId: payerOrganisationField }, ['organisationId', 'service', 'payerOrganisationId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const service = readServiceKey(input);
				if (service === null) throw new BooksRefusal(serviceCostRefusals.serviceNotKnown);
				const payerOrganisationId = readText(input, 'payerOrganisationId');
				const payerName = await reachedCompanyName(caller.supabase, payerOrganisationId);
				await keepServicePayer(caller.supabase, organisation.id, service, payerOrganisationId, caller.accountId);
				return `${payerName} should pay for ${serviceTitles[service]}.`;
			})
	})
];

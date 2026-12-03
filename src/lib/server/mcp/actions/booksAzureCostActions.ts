import { describeAzureClientCosts } from '$lib/data/books/azure/describeAzureClientCosts';
import { describeMonth, monthOfDay, validateMonthKey } from '$lib/data/books/monthKey';
import { ukClockAt } from '$lib/data/ukClock';
import { azureAccessNotSetUp } from '$lib/server/azureCosts/azureCostAccess';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { readAzureClientCosts } from '$lib/server/books/readAzureClientCosts';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { azureCostGuidance, azureMonthField } from './booksAzureCostFields';
import { booksAzureCostWriteActions } from './booksAzureCostWriteActions';
import type { McpAction } from '../actionTypes';

const thisMonth = (): string => monthOfDay(ukClockAt(new Date()).date);

export const booksAzureCostActions: McpAction[] = [
	moduleAction('books', {
		name: 'read_azure_client_costs',
		area: 'books',
		audience: 'staff',
		isWrite: false,
		summary: "read a month's Azure running cost by client, live from Azure, the lines adding up to the bill",
		guidance: azureCostGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, month: azureMonthField }, ['organisationId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const month = (input.month as string | undefined) ?? thisMonth();
				refuseWhen(validateMonthKey('month', month));
				const costs = await readAzureClientCosts(caller.supabase, organisation.id, month);
				if (costs === null) return azureAccessNotSetUp;
				return describeAzureClientCosts(describeMonth(month), costs);
			})
	}),
	...booksAzureCostWriteActions
];

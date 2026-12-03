import { describeAzureClientCosts } from '$lib/data/books/azure/describeAzureClientCosts';
import { describeMonth, validateMonthKey } from '$lib/data/books/monthKey';
import { refuseWhen, BooksRefusal } from '$lib/server/books/booksRefusal';
import { findAzureCostShares, setAzureCostCentre } from '$lib/server/books/azureCostShare';
import { setAzureCostSource } from '$lib/server/books/azureCostSources';
import { recordAzureClientCosts } from '$lib/server/books/recordAzureClientCosts';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { azureCostCentreField, azureCostGuidance, azureMatchKindField, azureMatchValueField, azureMonthField } from './booksAzureCostFields';
import type { McpAction } from '../actionTypes';

const noAzureCostCentre = 'No cost centre keeps the Azure bill yet; set_azure_cost_centre names the one its bank rule keeps Microsoft’s lines in.';

export const booksAzureCostWriteActions: McpAction[] = [
	moduleAction('books', {
		name: 'set_azure_cost_centre',
		area: 'books',
		audience: 'staff',
		isWrite: true,
		summary: 'name the cost centre the Microsoft Azure bill is kept in, so each month of it is split among the clients by their Azure cost',
		guidance: `${azureCostGuidance} The cost centre is shared a month to a line and split by usage; the daily azure_client_costs run reads the usage.`,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, costCentreId: azureCostCentreField }, ['organisationId', 'costCentreId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const share = await setAzureCostCentre(caller.supabase, organisation.id, input.costCentreId);
				return `Cost centre ${share.costCentreId} keeps the Azure bill, split each month by each client's Azure cost.`;
			})
	}),
	moduleAction('books', {
		name: 'set_azure_cost_source',
		area: 'books',
		audience: 'staff',
		isWrite: true,
		summary: "keep the Azure cost under a client tag value, an untagged resource group or no tag at all in a client's cost centre",
		guidance: `${azureCostGuidance} Point it at the cost centre the client's billing schedule lines are kept in, so its margin reads in one place.`,
		inputSchema: objectSchema(
			{ organisationId: booksOrganisationField, matchKind: azureMatchKindField, matchValue: azureMatchValueField, costCentreId: azureCostCentreField },
			['organisationId', 'matchKind', 'costCentreId']
		),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const { matchKind, matchValue, costCentreId } = input;
				const kept = await setAzureCostSource(caller.supabase, organisation.id, { matchKind, matchValue, costCentreId });
				return `Azure cost under ${kept.matchKind} ${kept.matchValue} is kept in cost centre ${costCentreId} from the next reading.`;
			})
	}),
	moduleAction('books', {
		name: 'record_azure_client_costs',
		area: 'books',
		audience: 'staff',
		isWrite: true,
		summary: "read a month's Azure cost by client and keep it as each client's share of the Azure bill, now rather than at the daily run",
		guidance: azureCostGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField, month: azureMonthField }, ['organisationId', 'month']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				refuseWhen(validateMonthKey('month', input.month));
				const [share] = await findAzureCostShares(caller.supabase, organisation.id);
				if (share === undefined) throw new BooksRefusal(noAzureCostCentre);
				const recorded = await recordAzureClientCosts(caller.supabase, share, input.month as string);
				const kept = describeAzureClientCosts(describeMonth(input.month as string), recorded.costs);
				return [`Kept as each client's share of the Azure bill:`, kept, ...recorded.notes].join('\n');
			})
	})
];

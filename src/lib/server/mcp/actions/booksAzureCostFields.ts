import { AzureCostMatchKinds, AzureCostSourceLimits } from '$lib/data/books/azure/azureCostSourceRules';
import { textField } from '../actionTypes';

export const azureMonthField = textField('The month to read, written as 2026-11');

export const azureCostCentreField = textField('The cost centre, by its id as list_cost_centres gives it');

export const azureMatchKindField = {
	type: 'string',
	enum: Object.values(AzureCostMatchKinds),
	description: 'tag: resources tagged client=<value>; resource_group: an untagged resource group; untagged: whatever no tag or mapped group names'
};

export const azureMatchValueField = {
	type: 'string',
	maxLength: AzureCostSourceLimits.longestMatchValue,
	description: 'The tag value or resource group name; leave out for untagged'
};

export const azureCostGuidance =
	'Azure costs are read from Azure Cost Management through a read-only app registration and never shown to a client: no Azure figure goes on an invoice ' +
	'or anywhere a client contact reads. Each resource is kept against the client its `client` tag names; a resource group with no tag can be mapped to a ' +
	"client's cost centre with set_azure_cost_source; whatever is left is shown as not tagged to a client, never dropped.";

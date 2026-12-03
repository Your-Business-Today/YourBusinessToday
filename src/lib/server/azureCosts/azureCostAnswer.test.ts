import { describe, expect, it } from 'vitest';
import { rowsOfAnswer } from './azureCostAnswer';
import { subscriptionsOf } from './azureCostAccess';

describe('an Azure cost answer', () => {
	it('reads each row by its columns’ names, an untagged row with an empty tag', () => {
		const answer = {
			properties: {
				columns: [{ name: 'Cost' }, { name: 'ResourceGroupName' }, { name: 'TagKey' }, { name: 'TagValue' }, { name: 'Currency' }],
				rows: [
					[12.5, 'rg-pfp', 'client', 'jewel-pfp', 'GBP'],
					[1.25, 'rg-shared', '', '', 'GBP']
				]
			}
		};
		expect(rowsOfAnswer(answer)).toEqual([
			{ cost: 12.5, clientTag: 'jewel-pfp', resourceGroup: 'rg-pfp', currency: 'GBP' },
			{ cost: 1.25, clientTag: '', resourceGroup: 'rg-shared', currency: 'GBP' }
		]);
	});

	it('reads an answer with no rows as none', () => {
		expect(rowsOfAnswer({})).toEqual([]);
	});
});

describe('the subscriptions setting', () => {
	it('takes ids in the home tenant and tenant/subscription for another', () => {
		expect(subscriptionsOf(' sub-ybt , jewel-tenant/sub-jewel,', 'ybt-tenant')).toEqual([
			{ tenantId: 'ybt-tenant', subscriptionId: 'sub-ybt' },
			{ tenantId: 'jewel-tenant', subscriptionId: 'sub-jewel' }
		]);
	});
});

import { describe, expect, it } from 'vitest';
import { splitAzureCostsByClient, type AzureCostRow, type AzureCostSource } from './azureClientCosts';
import { AzureCostMatchKinds, azureCostSourceRefusal } from './azureCostSourceRules';

const pounds = 'GBP';

const row = (cost: number, clientTag: string, resourceGroup: string): AzureCostRow => ({ cost, clientTag, resourceGroup, currency: pounds });

const pfpSource: AzureCostSource = { matchKind: AzureCostMatchKinds.tag, matchValue: 'jewel-pfp', costCentreId: 'centre-pfp', costCentreName: 'Jewel PFP' };

describe('the month’s Azure cost split by client', () => {
	it('gives two tagged clients and one untagged resource three lines that add up to the total', () => {
		const rows = [row(120.405, 'Jewel-PFP', 'rg-pfp'), row(10.1, 'jewel-pfp', 'rg-pfp-db'), row(55.5, 'jewel-ps', 'rg-ps'), row(4.44, '', 'rg-shared')];
		const split = splitAzureCostsByClient(rows, [pfpSource], pounds);
		expect(split.lines.map((line) => [line.label, line.cost, line.costCentreId])).toEqual([
			['Jewel PFP', 130.51, 'centre-pfp'],
			['jewel-ps', 55.5, null],
			['Not tagged to a client', 4.44, null]
		]);
		expect(split.total).toBe(190.45);
	});

	it('keeps a resource group mapped to a client against it when the resources carry no tag', () => {
		const groupSource: AzureCostSource = {
			matchKind: AzureCostMatchKinds.resourceGroup,
			matchValue: 'rg-jpms-prod',
			costCentreId: 'centre-bb',
			costCentreName: 'Jewel BB'
		};
		const split = splitAzureCostsByClient([row(80, '', 'RG-JPMS-PROD'), row(3, '', 'rg-other')], [groupSource], pounds);
		expect(split.lines.map((line) => [line.label, line.cost])).toEqual([
			['Jewel BB', 80],
			['Not tagged to a client', 3]
		]);
	});

	it('reads an empty month as no lines and nothing spent', () => {
		expect(splitAzureCostsByClient([], [], pounds)).toEqual({ lines: [], total: 0, currency: pounds });
	});
});

describe('where a client’s Azure cost is found', () => {
	it('takes a tag or resource group by name and the untagged cost with no name', () => {
		expect(azureCostSourceRefusal('tag', 'jewel-pfp')).toBeNull();
		expect(azureCostSourceRefusal('untagged', undefined)).toBeNull();
		expect(azureCostSourceRefusal('resource_group', ' ')).toContain('matchValue');
		expect(azureCostSourceRefusal('subscription', 'x')).toContain('matchKind');
		expect(azureCostSourceRefusal('tag', 'x'.repeat(257))).toContain('256');
	});
});

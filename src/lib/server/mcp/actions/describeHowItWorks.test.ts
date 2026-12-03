import { describe, expect, it } from 'vitest';
import { howItWorksLine } from './describeHowItWorks';

const portal = { id: 'portal-id', repositoryUrl: 'https://github.com/example/portal', defaultBranch: 'main' };

describe('where a Claude asked how a product works finds the answer', () => {
	it("points at the latest code through the doors onto the product's repository", () => {
		expect(howItWorksLine(portal)).toBe(
			'Asked how it works, answer from its latest code, the head of main: ' +
				'list_product_repository_folder and read_product_repository_file with projectId portal-id read it.'
		);
	});

	it('says nothing when no repository is recorded', () => {
		expect(howItWorksLine({ ...portal, repositoryUrl: '' })).toBe('');
	});
});

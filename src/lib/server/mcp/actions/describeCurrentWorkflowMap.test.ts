import { describe, expect, it } from 'vitest';
import { juneAfter, juneBefore } from '$lib/components/organisations/workflowMap/tests/juneBeforeAndAfter';
import { describeCurrentWorkflowMap } from './describeCurrentWorkflowMap';

const noProductNames = new Map<string, string>();

describe('the Current map through the connector', () => {
	it('says it is worked out, from which versions, and carries no client marks', () => {
		const maps = { before: juneBefore(), after: juneAfter(), productNames: {} };
		const markdown = describeCurrentWorkflowMap('Jewel Bespoke Build', maps, noProductNames);
		expect(markdown).toContain('## Current: workflow map of Jewel Bespoke Build, from AI-first version');
		expect(markdown).toContain('Worked out on every read and never filed');
		expect(markdown).not.toContain("Client's mark");
	});

	it('says there is none until an AI-first map is filed', () => {
		const maps = { before: juneBefore(), after: null, productNames: {} };
		expect(describeCurrentWorkflowMap('Jewel Bespoke Build', maps, noProductNames)).toContain('No Current map of Jewel Bespoke Build yet');
	});
});

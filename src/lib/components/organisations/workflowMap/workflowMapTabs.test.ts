import { describe, expect, it } from 'vitest';
import { juneAfter, juneBefore, productNames } from './tests/juneBeforeAndAfter';
import { workflowMapTabsOf } from './workflowMapTabs';

const before = juneBefore();
const after = juneAfter();

describe('the page’s one row of tabs', () => {
	const keysOf = (tabs: { key: string }[] | null) => tabs?.map((tab) => tab.key) ?? null;

	it('shows Questions with its count last, even beside a single map', () => {
		const tabs = workflowMapTabsOf({ before, after: null, productNames }, 0, 5);
		expect(keysOf(tabs)).toEqual(['before', 'workflows', 'questions']);
		expect(tabs?.[2]).toMatchObject({ label: 'Questions', count: 5 });
		const allTabs = ['before', 'current', 'after', 'workflows', 'changes', 'products', 'people', 'questions'];
		expect(keysOf(workflowMapTabsOf({ before, after, productNames }, 6, 0))).toEqual(allTabs);
	});

	it('shows Workflows with how many are named as soon as one map is filed, and no row before that', () => {
		const tabs = workflowMapTabsOf({ before, after: null, productNames }, 0, null);
		expect(keysOf(tabs)).toEqual(['before', 'workflows']);
		expect(tabs?.[1]).toMatchObject({ label: 'Workflows', count: before.workflows.length });
		expect(workflowMapTabsOf({ before: null, after: null, productNames }, 0, null)).toBeNull();
	});

	it('shows Products and People in the loop with their counts once an After is filed, before Questions', () => {
		const tabs = workflowMapTabsOf({ before: null, after, productNames }, 0, null);
		expect(keysOf(tabs)).toEqual(['current', 'after', 'workflows', 'products', 'people']);
		expect(tabs?.[0]).toMatchObject({ label: 'Current' });
		expect(tabs?.[1]).toMatchObject({ label: 'AI-first' });
		expect(tabs?.[3]).toMatchObject({ label: 'Products' });
		expect(tabs?.[4]).toMatchObject({ label: 'People in the loop' });
		const comparing = ['before', 'current', 'after', 'workflows', 'changes', 'products', 'people'];
		expect(keysOf(workflowMapTabsOf({ before, after, productNames }, 6, null))).toEqual(comparing);
	});
});

import { describe, expect, it } from 'vitest';
import { sharedFixNeedsBug, sharedFixNeedsType, sharedFixNotSubtask, sharedFixRefusal, siblingFixDetails } from './sharedFault';
import { sharedFixLines } from '$lib/server/mcp/actions/describeSharedFix';

const portal = { projectType: 'customer_portal' };
const fix = { title: 'FIX: the side bar hides the last item', parentTaskId: null };

describe('a shared FIX', () => {
	it('is a top level bug on a project with a type', () => {
		expect(sharedFixRefusal(portal, fix)).toBeNull();
		expect(sharedFixRefusal(portal, { ...fix, title: 'A director sees the cashflow' })).toBe(sharedFixNeedsBug);
		expect(sharedFixRefusal(portal, { ...fix, parentTaskId: 'parent' })).toBe(sharedFixNotSubtask);
		expect(sharedFixRefusal({ projectType: null }, fix)).toBe(sharedFixNeedsType);
	});

	it('carries the fault as raised, then the repository this copy is fixed in', () => {
		const details = siblingFixDetails('The last item is cut off.', { name: 'ConservAqua Portal', repositoryUrl: 'https://github.com/example/conservaqua' }, 'Customer portal');
		expect(details).toBe(
			"The last item is cut off.\n\nShared fault: the same FIX was raised on every customer portal at once. This one is fixed in ConservAqua Portal's own repository: https://github.com/example/conservaqua."
		);
	});

	it('names its siblings in read_task, each with where it stands', () => {
		const siblings = [{ taskId: 'fix-2', title: fix.title, status: 'in_progress', projectId: 'p2', projectName: 'Jewel Property Serve Portal' }];
		expect(sharedFixLines(siblings)).toEqual([
			'Shared fault: the same FIX on the other products of its type:',
			'- Jewel Property Serve Portal: In progress (task id: fix-2)'
		]);
		expect(sharedFixLines([])).toEqual([]);
	});
});

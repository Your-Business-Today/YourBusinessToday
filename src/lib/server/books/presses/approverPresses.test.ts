import { describe, expect, it } from 'vitest';
import { approverPresses } from './approverPresses';
import { pressParityOf } from './pressParity.fixture';

describe('the Approvals press on the site', () => {
	it('runs the connector action that writes and takes every field it sends', () => {
		const form = new FormData();
		form.append('recordKind', 'invoice');
		form.append('approverRole', 'manager');
		const parity = pressParityOf(approverPresses.setApprover, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});
});

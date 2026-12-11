import { describe, expect, it } from 'vitest';
import { approvalPresses } from './approvalPresses';
import { pressParityOf } from './pressParity.fixture';

const anyId = '00000000-0000-4000-8000-000000000339';

function formHoldingEverything(): FormData {
	const form = new FormData();
	['invoiceId', 'scheduleId'].forEach((name) => form.append(name, anyId));
	form.append('reason', 'The rate is last year’s.');
	return form;
}

describe('every approval press on the site', () => {
	const form = formHoldingEverything();

	it.each(Object.entries(approvalPresses))('%s runs a connector action that writes and takes every field it sends', (_, press) => {
		const parity = pressParityOf(press, form);
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});
});

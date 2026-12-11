import { describe, expect, it } from 'vitest';
import { finalisingPresses } from './finalisingPresses';
import { pressParityOf } from './pressParity.fixture';

describe('finalising a period from the Reports page', () => {
	const form = new FormData();
	form.append('periodKind', 'quarter');
	form.append('lastMonth', '2026-09');

	it('runs the connector action that writes and takes every field it sends', () => {
		const parity = pressParityOf(finalisingPresses.finalisePeriod, form, {});
		expect(parity.isWrite).toBe(true);
		expect(parity.namesNotTaken).toEqual([]);
	});

	it('sends the kind and the last month as chosen', () => {
		expect(finalisingPresses.finalisePeriod.fieldsOf(form)).toEqual({ periodKind: 'quarter', lastMonth: '2026-09' });
	});
});

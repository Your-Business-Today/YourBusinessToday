import { describe, expect, it } from 'vitest';
import { activeRegisterItemsOf, dueStandingOf } from './registerItems';
import { registerKindAskedFor } from './registerKinds';

const exportBuiltAt = '2026-12-10T09:00:00Z';

describe('the archived company registers', () => {
	it('flags a date lapsed or due inside 30 days of the export, as the portal flagged it', () => {
		expect(dueStandingOf('2026-12-01T00:00:00Z', exportBuiltAt)).toEqual({ text: '1 Dec 2026 · lapsed', isFlagged: true });
		expect(dueStandingOf('2026-12-20T00:00:00Z', exportBuiltAt)).toEqual({ text: '20 Dec 2026 · 10 d', isFlagged: true });
		expect(dueStandingOf('2027-06-01T00:00:00Z', exportBuiltAt).isFlagged).toBe(false);
		expect(dueStandingOf('', exportBuiltAt)).toEqual({ text: '—', isFlagged: false });
	});

	it('lists only the active rows, with a nought cost as a dash', () => {
		const items = activeRegisterItemsOf(
			[
				{ RegisterItemId: 'a', Kind: '0', Name: 'Kept', Cost: '1480', IsActive: 'True' },
				{ RegisterItemId: 'b', Kind: '0', Name: 'Gone', Cost: '0', IsActive: 'false' },
				{ RegisterItemId: 'c', Kind: '2', Name: 'Van', Cost: '0', IsActive: 'true' }
			],
			exportBuiltAt
		);
		expect(items.map(({ name }) => name)).toEqual(['Kept', 'Van']);
		expect(items.map(({ costText }) => costText)).toEqual(['£1,480', '—']);
	});

	it('opens the register the address names, Insurances otherwise', () => {
		expect(registerKindAskedFor(new URL('https://example.test/registers?kind=vans')).label).toBe('Vans');
		expect(registerKindAskedFor(new URL('https://example.test/registers?kind=boats')).label).toBe('Insurances');
	});
});

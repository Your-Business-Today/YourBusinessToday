import { describe, expect, it } from 'vitest';
import { azureAgainstFee, monthlyFeeOf } from './azureCostAgainstFee';
import type { BillingScheduleSettings } from '../billingSchedule';

const line = (unitPrice: number) => ({ description: 'Run it', quantity: 1, unitPrice, incomeAccountId: 'income', costCentreId: 'centre', vatRate: 'none' as const, vatPercent: 0 });

const schedule = (settings: Partial<BillingScheduleSettings>, unitPrice: number) => ({
	title: 'Managed Solution',
	frequency: 'monthly' as const,
	nextInvoiceDate: '2026-12-01',
	covers: 'in_advance' as const,
	paymentTermsDays: null,
	sendsByItself: true,
	notes: '',
	isPaused: false,
	endsOn: null,
	...settings,
	lines: [line(unitPrice)]
});

describe('a client’s Azure cost against its fee', () => {
	it('spreads each running schedule over the months it covers and leaves paused ones out', () => {
		const schedules = [schedule({}, 2500), schedule({ frequency: 'quarterly' }, 300), schedule({ isPaused: true }, 999)];
		expect(monthlyFeeOf(schedules)).toBe(2600);
	});

	it('flags the cost once it reaches half the fee', () => {
		expect(azureAgainstFee(1250, 2500)).toEqual({ percentOfFee: 50, isHalfOrMore: true });
		expect(azureAgainstFee(400, 2500)).toEqual({ percentOfFee: 16, isHalfOrMore: false });
	});

	it('flags any cost when nothing is charged', () => {
		expect(azureAgainstFee(10, 0)).toEqual({ percentOfFee: null, isHalfOrMore: true });
	});
});

import { describe, expect, it } from 'vitest';
import { payFieldName, payFilingFormInput } from './payFormInput';

describe('payFilingFormInput', () => {
	it("gathers each person's figures and leaves out anyone left blank", () => {
		const formData = new FormData();
		formData.set('payPeriodId', 'period');
		formData.set('note', '');
		formData.set(payFieldName('priya', 'gross'), '3000');
		formData.set(payFieldName('priya', 'net'), '2329.06');
		formData.set(payFieldName('sam', 'gross'), '');
		expect(payFilingFormInput(formData)).toEqual({
			payPeriodId: 'period',
			note: '',
			lines: [{ staffMemberId: 'priya', gross: '3000', net: '2329.06' }]
		});
	});
});

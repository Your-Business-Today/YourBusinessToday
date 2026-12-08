import { describe, expect, it } from 'vitest';
import { pipelineStages } from './pipelineStages';
import { steppingAt } from './pipelineStepping';

const rows = ['01111111', '02222222', '03333333'].map((companyNumber) => ({ companyNumber, name: companyNumber, stage: pipelineStages.readyToSend, line: '', pickedFrom: '', fit: null, ranking: null }));

describe('stepping through the firms at a stage', () => {
	it('knows the firms either side of the open one and where it sits', () => {
		expect(steppingAt(rows, '02222222', null)).toEqual({ companyNumber: '02222222', position: 2, total: 3, previous: rows[0], next: rows[2] });
	});

	it('has nothing before the first firm and nothing after the last', () => {
		expect(steppingAt(rows, '01111111', null)?.previous).toBeNull();
		expect(steppingAt(rows, '03333333', null)?.next).toBeNull();
	});

	it('keeps the neighbours of a firm sent while it was open, so the arrows carry on from it', () => {
		const before = steppingAt(rows, '02222222', null);
		const afterSending = rows.filter((row) => row.companyNumber !== '02222222');
		expect(steppingAt(afterSending, '02222222', before)).toEqual({ companyNumber: '02222222', position: null, total: 2, previous: rows[0], next: rows[2] });
	});

	it('does not step from a firm the list never held', () => {
		expect(steppingAt(rows, '09999999', null)).toBeNull();
	});
});

import { describe, expect, it } from 'vitest';
import { areasToFixFirst } from './areasToFixFirst';

describe('the area to fix first', () => {
	it('is the area scored highest', () => {
		expect(areasToFixFirst({ financeScore: '2', salesScore: '5 Keeps me up at night', teamScore: '3' })).toEqual(['Sales']);
	});

	it('names every area that ties at the top', () => {
		expect(areasToFixFirst({ financeScore: '4', operationsScore: '4' })).toEqual(['Finance', 'Operations']);
	});

	it('is none when nothing was scored or only "Not sure" was', () => {
		expect(areasToFixFirst({ financeScore: 'Not sure' })).toEqual([]);
	});
});

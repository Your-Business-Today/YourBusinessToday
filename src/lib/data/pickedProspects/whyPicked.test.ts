import { describe, expect, it } from 'vitest';
import { unknownGround, whyPicked } from './whyPicked';

const figures = { cash: 250_000, averageEmployees: 22, accountsMadeUpTo: '2026-03-31', pickedAt: '2026-12-03T06:45:10Z' };

describe('why a firm was picked', () => {
	it('says the day, the territory and district, and the figures it was picked on', () => {
		const line = whyPicked({ ...figures, ground: { outcode: 'KT1', territoryName: 'Kingston' } });
		expect(line).toBe('Picked 3 Dec 2026 from Kingston, KT1: £250k cash at bank and 22 staff on its accounts to 31 Mar 2026.');
	});

	it('names the district alone when no territory holds it', () => {
		expect(whyPicked({ ...figures, ground: { outcode: 'GU1', territoryName: '' } })).toContain('Picked 3 Dec 2026 from GU1: ');
	});

	it('leaves the ground out for a firm the register does not place', () => {
		expect(whyPicked({ ...figures, ground: unknownGround })).toContain('Picked 3 Dec 2026: £250k');
	});
});

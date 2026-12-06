import { describe, expect, it } from 'vitest';
import { nameOnRegisterOr } from './nameOnRegister';

describe('a firm as people know it', () => {
	it('is its name on the register', () => {
		expect(nameOnRegisterOr({ name: 'WHITFIELD CIVIL ENGINEERING LIMITED' }, '06413795')).toBe('WHITFIELD CIVIL ENGINEERING LIMITED');
	});

	it('is its company number when the register has no name for it', () => {
		expect(nameOnRegisterOr(undefined, '06413795')).toBe('06413795');
		expect(nameOnRegisterOr({ name: '  ' }, '06413795')).toBe('06413795');
	});
});

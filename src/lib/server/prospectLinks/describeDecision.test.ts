import { describe, expect, it } from 'vitest';
import { describeDecision } from './decideLink';

const pair = { companyNumber: '06413795', otherCompanyNumber: '02607182', names: ['WHITFIELD CIVIL ENGINEERING LIMITED', 'FIRE SYSTEMS LIMITED'] };

describe('what a link decision says it did', () => {
	it('names both firms as people know them, not by their company numbers', () => {
		expect(describeDecision(pair, true)).toMatch(/^Linked WHITFIELD CIVIL ENGINEERING LIMITED and FIRE SYSTEMS LIMITED:/);
		expect(describeDecision(pair, false)).toMatch(/^Unlinked WHITFIELD CIVIL ENGINEERING LIMITED and FIRE SYSTEMS LIMITED:/);
	});
});

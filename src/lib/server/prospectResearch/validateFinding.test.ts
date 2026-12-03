import { describe, expect, it } from 'vitest';
import { readFinding } from './validateFinding';

const fields = { companyNumber: '1234567', topic: 'what_they_do', finding: 'Weddings and events.', sourceUrl: 'https://glenmore.example/about' };

describe('reading a finding', () => {
	it('keeps a finding with its page, the number in register form', () => {
		expect(readFinding(fields)).toEqual({ ...fields, companyNumber: '01234567' });
	});

	it('refuses a topic that is not one of the five', () => {
		expect(readFinding({ ...fields, topic: 'gossip' })).toContain('topic is one of');
	});

	it('refuses an empty or too long finding', () => {
		expect(readFinding({ ...fields, finding: '' })).toContain('finding is needed');
		expect(readFinding({ ...fields, finding: 'x'.repeat(1201) })).toContain('at most 1200');
	});

	it('refuses a page behind a login', () => {
		expect(readFinding({ ...fields, sourceUrl: 'https://www.linkedin.com/company/glenmore' })).toContain('behind a login');
	});

	it('refuses a source that is not a web page', () => {
		expect(readFinding({ ...fields, sourceUrl: 'their brochure' })).toContain('public web page');
	});
});

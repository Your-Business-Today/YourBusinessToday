import { describe, expect, it } from 'vitest';
import { securityTextOn } from './securityText';

describe('security.txt', () => {
	it('names the address to write to, and expires half a year after it is read', () => {
		const text = securityTextOn(new Date('2026-12-24T09:00:00.000Z'));
		expect(text).toContain('Contact: mailto:consulting@yourbusiness.today\n');
		expect(text).toContain('Expires: 2027-06-22T09:00:00.000Z\n');
		expect(text).toContain('Canonical: https://yourbusiness.today/.well-known/security.txt\n');
	});
});

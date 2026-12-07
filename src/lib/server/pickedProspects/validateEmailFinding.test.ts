import { describe, expect, it } from 'vitest';
import { readEmailFinding } from './validateEmailFinding';

const contactPage = 'https://brightwell-joinery.co.uk/contact';

describe('an email found for a picked firm', () => {
	it('keeps the address in lower case with the page it was read on', () => {
		expect(readEmailFinding('Office@Brightwell-Joinery.co.uk', contactPage)).toEqual({ email: 'office@brightwell-joinery.co.uk', emailSourceUrl: contactPage });
	});

	it('keeps no address with the page looked at, when none was found', () => {
		expect(readEmailFinding('', contactPage)).toEqual({ email: '', emailSourceUrl: contactPage });
	});

	it('refuses what is not an email address, naming the field', () => {
		expect(readEmailFinding('office at brightwell', contactPage)).toContain('email:');
	});

	it('refuses a page that is not public, and one behind a login', () => {
		expect(readEmailFinding('office@brightwell-joinery.co.uk', 'brightwell-joinery.co.uk')).toContain('sourceUrl');
		expect(readEmailFinding('office@brightwell-joinery.co.uk', 'https://www.linkedin.com/company/brightwell')).toContain('behind a login');
	});

	it('refuses an address at a free mailbox provider, since a firm with no domain of its own is not approached', () => {
		expect(readEmailFinding('infomadadeli@gmail.com', contactPage)).toContain('free mailbox provider');
	});

	it('refuses an address longer than its column holds', () => {
		const longAddress = `${'a'.repeat(250)}@b.co`;
		expect(readEmailFinding(longAddress, contactPage)).toContain('longer than an email address can be');
	});
});

import { describe, expect, it } from 'vitest';
import { fraudPreventionHeadersOf } from './fraudPreventionHeaders';
import { madeUpFacts } from './hmrcFacts.fixture';

describe('the fraud prevention headers of a web app that calls HMRC from its server', () => {
	const headers = fraudPreventionHeadersOf(madeUpFacts);

	it.each([
		['Gov-Client-Connection-Method', 'WEB_APP_VIA_SERVER'],
		['Gov-Client-Browser-Do-Not-Track', 'false'],
		['Gov-Client-Device-ID', 'beec798b-b366-47fa-b1f8-92cede14a1ce'],
		['Gov-Client-Public-IP', '198.51.100.7'],
		['Gov-Client-Public-IP-Timestamp', '2026-12-17T02:10:05.123Z'],
		['Gov-Client-Screens', 'width=1920&height=1080&scaling-factor=2&colour-depth=24'],
		['Gov-Client-Timezone', 'UTC+00:00'],
		['Gov-Client-User-IDs', 'your-business-today=6c7a6d9c-e489-4302-a04f-d185b4553cb2'],
		['Gov-Client-Window-Size', 'width=1256&height=803'],
		['Gov-Vendor-Product-Name', 'Your%20Business%20Today'],
		['Gov-Vendor-Version', 'your-business-today=b677c8b0'],
		['Gov-Vendor-Public-IP', '203.0.113.6'],
		['Gov-Vendor-Forwarded', 'by=203.0.113.6&for=198.51.100.7']
	])('sends %s as HMRC writes it', (name, value) => {
		expect(headers[name]).toBe(value);
	});

	it('leaves out the vendor address headers when YBT could not read its own address', () => {
		const connection = { ...madeUpFacts.connection, vendorPublicIp: null };
		const withoutVendorAddress = fraudPreventionHeadersOf({ ...madeUpFacts, connection });
		expect(Object.keys(withoutVendorAddress)).not.toContain('Gov-Vendor-Forwarded');
	});
});

import type { BrowserFacts } from './browserFacts';
import type { FraudPreventionFacts } from './fraudPreventionHeaders';

export const madeUpBrowser: BrowserFacts = {
	deviceId: 'beec798b-b366-47fa-b1f8-92cede14a1ce',
	userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 Safari/605.1.15',
	timezone: 'UTC+00:00',
	screenWidth: 1920,
	screenHeight: 1080,
	scalingFactor: 2,
	colourDepth: 24,
	windowWidth: 1256,
	windowHeight: 803,
	isDoNotTrackOn: false
};

export const madeUpFacts: FraudPreventionFacts = {
	browser: madeUpBrowser,
	connection: { clientPublicIp: '198.51.100.7', collectedAt: '2026-12-17T02:10:05.123Z', vendorPublicIp: '203.0.113.6' },
	accountId: '6c7a6d9c-e489-4302-a04f-d185b4553cb2',
	vendorVersion: 'b677c8b0'
};

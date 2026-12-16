import { describe, expect, it } from 'vitest';
import { factsInForce, type TrustFact } from './trustFact';
import { trustFactKeys } from './trustFactKeys';
import { trustAndSecurityPageFor } from './trustAndSecurityPage';

const today = '2026-12-08';

const certificate: TrustFact = {
	key: trustFactKeys.cyberEssentials,
	statement: 'Certified, certificate 1234-5678',
	evidenceAddress: 'https://iasme.co.uk/certificate/1234-5678',
	lastCheckedOn: '2026-12-01',
	lapsesOn: '2027-11-22'
};

const lapsedRestoreTest: TrustFact = {
	key: trustFactKeys.lastRestoreTest,
	statement: 'Last restore tested on 1 June 2026',
	evidenceAddress: null,
	lastCheckedOn: '2026-06-01',
	lapsesOn: '2026-12-07'
};

function pageText(facts: TrustFact[]): string {
	const page = trustAndSecurityPageFor(factsInForce(facts, today), []);
	return JSON.stringify(page.sections);
}

describe('the facts the trust and security page reads', () => {
	it('shows a fact in force with the day it was last checked and links its evidence', () => {
		const text = pageText([certificate]);
		expect(text).toContain('Certified, certificate 1234-5678 (last checked 1 Dec 2026)');
		expect(text).toContain(certificate.evidenceAddress);
	});

	it('takes a lapsed fact off the page and shows it as still to confirm', () => {
		const lapsedCertificate = { ...certificate, lapsesOn: '2026-12-07' };
		const text = pageText([lapsedCertificate]);
		expect(text).not.toContain(lapsedCertificate.statement);
		expect(text).toContain('[To confirm: certificate number and level');
	});

	it('claims no restore test once the last one recorded has lapsed', () => {
		const text = pageText([lapsedRestoreTest]);
		expect(text).not.toContain(lapsedRestoreTest.statement);
		expect(text).toContain('Restore tests: none is on record.');
	});

	it('keeps a fact on the last day before it lapses', () => {
		expect(factsInForce([{ ...certificate, lapsesOn: today }], today).has(certificate.key)).toBe(true);
	});
});

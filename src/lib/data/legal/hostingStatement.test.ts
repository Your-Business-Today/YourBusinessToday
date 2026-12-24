import { describe, expect, it } from 'vitest';
import { companyInformation } from '$lib/data/companyInformation';
import { privacyStatement } from '$lib/data/privacyStatement';
import { trustAndSecurityPageFor } from '$lib/data/trustAndSecurity/trustAndSecurityPage';
import type { LegalDocument } from '$lib/data/legalDocument';
import { portalHosting, siteHosting } from './hostingStatement';

const textOf = (legalDocument: LegalDocument) => legalDocument.sections.flatMap((section) => [...section.paragraphs, ...(section.listItems ?? [])]).join('\n');

const publicPages = [
	{ name: 'the company page', text: textOf(companyInformation) },
	{ name: 'the privacy statement', text: textOf(privacyStatement) },
	{ name: 'the trust and security page', text: textOf(trustAndSecurityPageFor(new Map(), [])) }
];

const claimsWeHoldEveryPortal = [/our own Microsoft Azure/i, /Azure subscription held by YBT/i];
const claimsPortalDataIsInTheUnitedKingdom = [/we host in the United Kingdom/i, /portal is in the UK/i, /UK or European regions/i, /United Kingdom or European regions/i];
const claimEveryPortalIsInIreland = /North Europe region,? \(?in Ireland|North Europe region \(Ireland\)(?! or)/i;
const claimsARestoreWasTested = [/at least every six months, each one recorded/i];

describe('where the site and the portals run, said the same on every public page', () => {
	it.each(publicPages)('$name says where yourbusiness.today and the client portals run', ({ text }) => {
		expect(text).toContain(siteHosting);
		expect(text).toContain(portalHosting);
	});

	it.each(publicPages)('$name never says every portal runs in an Azure YBT holds, since some run in the client’s own', ({ text }) => {
		for (const claim of claimsWeHoldEveryPortal) expect(text).not.toMatch(claim);
	});

	it.each(publicPages)('$name says a portal runs in Ireland or in London, never that all of them are in one, as ConservAqua’s is in UK South', ({ text }) => {
		expect(text).toContain('North Europe region (Ireland) or its UK South region (London)');
		expect(text).not.toMatch(claimEveryPortalIsInIreland);
		for (const claim of claimsPortalDataIsInTheUnitedKingdom) expect(text).not.toMatch(claim);
	});

	it.each(publicPages)('$name claims no restore test, since none has been run', ({ text }) => {
		for (const claim of claimsARestoreWasTested) expect(text).not.toMatch(claim);
	});

	it('the privacy statement names Microsoft Azure among the providers that process data for us', () => {
		const providers = privacyStatement.sections.find((section) => section.heading === 'Who processes it for us');
		expect(providers?.listItems?.some((item) => item.startsWith('Microsoft Azure'))).toBe(true);
	});
});

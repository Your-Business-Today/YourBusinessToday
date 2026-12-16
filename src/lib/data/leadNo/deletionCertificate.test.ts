import { describe, expect, it } from 'vitest';
import { draftDeletionCertificate } from './deletionCertificate';
import { parseLeadMaterialCounts } from './leadMaterial';
import { leadNoRoutes } from './leadNoRules';

const leadNo = { route: leadNoRoutes.quoteDeclined, decidedOn: '2026-12-10', deleteBy: '2027-01-09' };

describe('the certificate of deletion', () => {
	it('names the lead, how it said No and what was deleted', () => {
		const counts = parseLeadMaterialCounts({ brainPages: 12, workflowMaps: 2, preOnboardingAnswers: 1 });
		const certificate = draftDeletionCertificate({ clientName: 'Elm Row Ltd', leadNo, counts, deletedOn: '2026-12-16' });
		expect(certificate).toContain('Certificate of deletion: Elm Row Ltd');
		expect(certificate).toContain('declined its quote on 10 Dec 2026');
		expect(certificate).toContain('Deleted: 12 pages of its business brain; 2 versions of its workflow maps; 1 sets of its pre-onboarding answers.');
		expect(certificate).toContain('due by 9 Jan 2027');
	});

	it('says so when the lead held nothing of its own', () => {
		const certificate = draftDeletionCertificate({ clientName: 'Elm Row Ltd', leadNo, counts: parseLeadMaterialCounts({}), deletedOn: '2026-12-16' });
		expect(certificate).toContain('Nothing of its own was held');
	});
});

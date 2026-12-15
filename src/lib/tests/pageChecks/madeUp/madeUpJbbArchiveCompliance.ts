import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { madeUpJbbArchiveId } from './madeUpJbbArchive';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const certificateContainer = 'compliance-documents';
const keptMoment = (day: string) => `${day}T00:00:00.0000000+00:00`;

const madeUpCompany = (id: string, name: string, more: Record<string, string> = {}) => ({
	SubcontractorId: id,
	CompanyName: name,
	ContactName: 'Made-up Contact',
	Category: '1',
	IsProspect: 'false',
	...more
});

const madeUpDocument = (id: string, companyId: string, kind: string, expiresOn: string, more: Record<string, string> = {}) => ({
	ComplianceDocumentId: id,
	SubcontractorId: companyId,
	Kind: kind,
	FileName: `${id}.pdf`,
	ExpiresAt: expiresOn === '' ? '' : keptMoment(expiresOn),
	UploadedAt: keptMoment('2026-01-05'),
	BlobPath: '',
	Version: '1',
	SupersededAt: '',
	PublicLiabilityCover: '',
	...more
});

export const keptCertificatePath = 'mu-co-ash/mu-doc-ash-pl/mu-doc-ash-pl.pdf';

const madeUpForm = (id: string, folder: string, name: string, answers: Record<string, string>, more: Record<string, string>) => ({
	FormSubmissionId: id,
	FormSlug: 'emergency',
	FormFolderId: folder,
	SubmitterName: name,
	IsVerifiedLink: 'true',
	AnswersJson: JSON.stringify(answers),
	SubmittedAt: keptMoment('2026-10-01'),
	DestroyedAt: '',
	...more
});

export const madeUpComplianceTables: MadeUpExport = {
	Subcontractors: [
		madeUpCompany('mu-co-ash', 'Made-up Ash Roofing'),
		madeUpCompany('mu-co-oak', 'Made-up Oak Groundworks'),
		madeUpCompany('mu-co-elm', 'Made-up Elm Glazing'),
		madeUpCompany('mu-co-fir', 'Made-up Fir Prospects', { IsProspect: 'true' })
	],
	ComplianceDocuments: [
		madeUpDocument('mu-doc-ash-pl', 'mu-co-ash', 'Public Liability Insurance', '2026-12-20', {
			BlobPath: keptCertificatePath,
			PublicLiabilityCover: '2500000.0000'
		}),
		madeUpDocument('mu-doc-ash-old', 'mu-co-ash', 'Public Liability Insurance', '2025-12-20', { SupersededAt: keptMoment('2026-01-05') }),
		madeUpDocument('mu-doc-oak-pl', 'mu-co-oak', 'Public Liability Insurance', '2026-11-30', { PublicLiabilityCover: '5000000.0000' }),
		madeUpDocument('mu-doc-oak-cscs', 'mu-co-oak', 'CSCS card', '2028-03-01')
	],
	Trades: [
		{ TradeId: 'mu-trade-roof', Name: 'Roofing' },
		{ TradeId: 'mu-trade-ground', Name: 'Groundworks' }
	],
	SubcontractorTrades: [
		{ SubcontractorTradeId: 'mu-st-1', SubcontractorId: 'mu-co-ash', TradeId: 'mu-trade-roof' },
		{ SubcontractorTradeId: 'mu-st-2', SubcontractorId: 'mu-co-oak', TradeId: 'mu-trade-ground' }
	],
	WorkOrders: [
		{ WorkOrderId: 'mu-wo-1', ProjectId: alderRowId, SubcontractorId: 'mu-co-oak', Status: '1' },
		{ WorkOrderId: 'mu-wo-2', ProjectId: alderRowId, SubcontractorId: 'mu-co-elm', Status: '1' },
		{ WorkOrderId: 'mu-wo-3', ProjectId: 'mu-project-cedar', SubcontractorId: 'mu-co-ash', Status: '1' }
	],
	FormSubmissions: [
		madeUpForm('mu-form-1', 'mu-folder-sam', 'Made-up Sam Field', { ec_name: 'Robin Field', relationship: 'Sister', ec_phone: '07000 000001' }, {}),
		madeUpForm('mu-form-2', 'mu-folder-sam', 'Made-up Sam Field', { ec_name: 'Old Contact' }, { SubmittedAt: keptMoment('2026-03-01') }),
		madeUpForm('mu-form-3', '', 'Made-up Alex Brook', { ec_name: 'Jo Brook', relationship: 'Partner', ec_email: 'jo@made-up.example' }, {
			IsVerifiedLink: 'false'
		})
	]
};

const storedCertificate: MadeUpRow = {
	id: '99999999-9999-4999-8999-000000000701',
	archive_id: madeUpJbbArchiveId,
	container: certificateContainer,
	file_path: keptCertificatePath,
	folder_path: keptCertificatePath.slice(0, keptCertificatePath.lastIndexOf('/')),
	byte_count: 4096,
	sha256: '7'.repeat(64),
	arrived_at: '2026-12-03T15:20:00Z'
};

/** A made-up export of three companies' documents, the work orders that put them on site, and emergency contact forms. */
export function jbbArchiveComplianceHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...madeUpComplianceTables }, [storedCertificate]);
}

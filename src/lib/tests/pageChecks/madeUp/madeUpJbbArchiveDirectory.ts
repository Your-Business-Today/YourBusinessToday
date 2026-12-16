import { jbbArchiveHoldingOf, type MadeUpExport } from './madeUpJbbArchiveExport';
import { keptCertificatePath, madeUpComplianceTables } from './madeUpJbbArchiveCompliance';
import { madeUpJbbArchiveId } from './madeUpJbbArchive';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

export const ashRoofingId = 'mu-co-ash';

const madeUpFirm = (id: string, name: string, category: string, more: Record<string, string> = {}) => ({
	SubcontractorId: id,
	CompanyName: name,
	Category: category,
	ContactName: 'Made-up Contact',
	ContactEmail: 'contact@made-up.example',
	Town: 'Madeupton',
	County: 'Shire',
	PaymentTermsDays: '30',
	IsProspect: 'false',
	...more
});

const madeUpDirectoryTables: MadeUpExport = {
	Subcontractors: [
		madeUpFirm(ashRoofingId, 'Made-up Ash Roofing', '0', {
			AddressLine: '1 Made-up Lane',
			Postcode: 'MU1 1AA',
			ContactPhone: '01000 000000',
			CisStatus: 'Gross',
			CisVerificationNumber: 'V0000000000',
			CisVerifiedOn: '2026-10-09T00:00:00.0000000+00:00',
			VatNumber: 'GB000000000'
		}),
		madeUpFirm('mu-co-oak', 'Made-up Oak Groundworks', '0'),
		madeUpFirm('mu-co-elm', 'Made-up Elm Glazing', '3', { Town: '', County: '' }),
		madeUpFirm('mu-co-fir', 'Made-up Fir Prospects', '0', { IsProspect: 'true' })
	],
	CompanyContacts: [{ CompanyContactId: 'mu-cc-1', SubcontractorId: ashRoofingId, Name: 'Made-up Robin Slate', Email: 'robin@made-up.example', Phone: '07000 000002' }],
	Clients: [
		{ ClientId: 'mu-client-1', Name: 'Made-up Birch Homes', PrimaryContactName: 'Made-up Pat Birch', PrimaryContactEmail: 'pat@made-up.example' },
		{ ClientId: 'mu-client-2', Name: 'Made-up Cedar Lettings', PrimaryContactName: '', PrimaryContactEmail: '' }
	],
	Architects: [{ ArchitectId: 'mu-arch-1', Name: 'Made-up Rowan Architects', ContactName: 'Made-up Lee Rowan', ContactEmail: 'lee@made-up.example' }],
	PartyContacts: [
		{ PartyContactId: 'mu-pc-1', PartyId: 'mu-client-1', PartyKind: '0', Name: 'Made-up Pat Birch', Email: 'pat@made-up.example', IsPrimary: 'true', DefaultRouting: '1', JobTitle: '' },
		{ PartyContactId: 'mu-pc-2', PartyId: 'mu-client-1', PartyKind: '0', Name: 'Made-up Kim Birch', Email: 'kim@made-up.example', IsPrimary: 'false', DefaultRouting: '2', JobTitle: 'Finance' },
		{ PartyContactId: 'mu-pc-3', PartyId: 'mu-arch-1', PartyKind: '1', Name: 'Made-up Lee Rowan', Email: 'lee@made-up.example', IsPrimary: 'true', DefaultRouting: '1', JobTitle: '' }
	]
};

const storedCertificate: MadeUpRow = {
	id: '99999999-9999-4999-8999-000000000702',
	archive_id: madeUpJbbArchiveId,
	container: 'compliance-documents',
	file_path: keptCertificatePath,
	folder_path: keptCertificatePath.slice(0, keptCertificatePath.lastIndexOf('/')),
	byte_count: 4096,
	sha256: '8'.repeat(64),
	arrived_at: '2026-12-03T15:20:00Z'
};

/** A made-up export of the directory: firms of several types with their documents and contacts, two clients and an architect. */
export function jbbArchiveDirectoryHolding(): MadeUpData {
	const { ComplianceDocuments, Trades, SubcontractorTrades } = madeUpComplianceTables;
	return jbbArchiveHoldingOf({ ComplianceDocuments, Trades, SubcontractorTrades, ...madeUpDirectoryTables }, [storedCertificate]);
}

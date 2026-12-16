import { describe, expect, it } from 'vitest';
import { partiesOf, PartyKinds } from './archivedParty';
import { firmDocumentsOf } from './firmDocuments';
import { cisVerificationOf, firmDetailsOf } from './firmDetails';
import { archivedFirmOf } from './archivedFirm';

describe('clients and architects', () => {
	const contactRows: Record<string, string>[] = [
		{ PartyContactId: 'c2', PartyId: 'p1', PartyKind: '0', Name: 'Zed', Email: 'z@x', IsPrimary: 'false', DefaultRouting: '3' },
		{ PartyContactId: 'c1', PartyId: 'p1', PartyKind: '0', Name: 'Pat', Email: 'p@x', IsPrimary: 'true', DefaultRouting: '1' },
		{ PartyContactId: 'c3', PartyId: 'p1', PartyKind: '1', Name: 'Not a client contact', IsPrimary: 'false', DefaultRouting: '0' }
	];

	it("keeps each party's own contacts of its kind, primary first, with how documents reached them", () => {
		const [client] = partiesOf(PartyKinds.client, [{ ClientId: 'p1', Name: 'Birch', PrimaryContactName: 'Pat' }], contactRows);
		expect(client.contacts.map(({ name, routing }) => `${name} ${routing}`)).toEqual(['Pat To', 'Zed BCC']);
		expect(client.contactName).toBe('Pat');
	});

	it('reads A–Z by name', () => {
		const rows = [{ ArchitectId: 'b', Name: 'Quarry' }, { ArchitectId: 'a', Name: 'MVL' }];
		expect(partiesOf(PartyKinds.architect, rows, []).map(({ name }) => name)).toEqual(['MVL', 'Quarry']);
	});
});

describe("a firm's page", () => {
	it('splits current documents from replaced ones, newest version first, opening stored files', () => {
		const rows: Record<string, string>[] = [
			{ ComplianceDocumentId: 'old', Kind: 'PL', Version: '1', SupersededAt: '2026-01-05T00:00:00Z', BlobPath: 'a/old.pdf' },
			{ ComplianceDocumentId: 'new', Kind: 'PL', Version: '2', ExpiresAt: '2026-12-01T00:00:00Z', BlobPath: 'a/new.pdf' }
		];
		const documents = firmDocumentsOf(rows, '2026-12-10', new Map([['a/new.pdf', 'file-1']]));
		expect(documents.current.map(({ documentId, status, fileId }) => [documentId, status, fileId])).toEqual([['new', 'expired', 'file-1']]);
		expect(documents.replaced.map(({ replacedOn }) => replacedOn)).toEqual(['2026-01-05']);
	});

	it('says what was not recorded and leaves out the facts only shown when held', () => {
		const firm = archivedFirmOf({ SubcontractorId: 'x', Category: '6', PaymentTermsDays: '30', Postcode: 'MU1 1AA' }, []);
		expect(firmDetailsOf(firm)).toEqual([
			{ label: 'Address', value: 'MU1 1AA' },
			{ label: 'Phone', value: 'Not recorded' },
			{ label: 'Payment terms', value: '30 days' },
			{ label: 'CIS status', value: 'Not recorded' },
			{ label: 'Category', value: 'Overhead' }
		]);
		expect(cisVerificationOf(firm)).toEqual([]);
	});
});

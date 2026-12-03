import { describe, expect, it } from 'vitest';
import { documentHoldingsOf, type ReachableDocument } from './reachableDocuments';
import { documentOwnerKinds, type DocumentOwner } from './documentOwner';

const harbour: DocumentOwner = { kind: documentOwnerKinds.organisation, id: 'harbour' };
const quayside: DocumentOwner = { kind: documentOwnerKinds.organisation, id: 'quayside' };
const portal: DocumentOwner = { kind: documentOwnerKinds.project, id: 'portal' };

function reachable(id: string, owner: DocumentOwner, ownerName: string): ReachableDocument {
	return {
		id,
		owner,
		ownerName,
		title: id,
		summary: '',
		section: 'General',
		position: 0,
		status: 'approved',
		flow: 'output',
		versionNumber: 1,
		filename: `${id}.md`,
		mimeType: 'text/markdown',
		byteCount: 1,
		isWritten: true,
		storagePath: null,
		addedBy: null,
		recordedAt: '2026-12-03T00:00:00Z'
	};
}

describe('documentHoldingsOf', () => {
	it('gathers each owner’s documents, organisations before products, and leaves out the page’s own owner', () => {
		const documents = [
			reachable('guide', portal, 'Aqua Portal'),
			reachable('agreement', quayside, 'Quayside'),
			reachable('own', harbour, 'Harbour'),
			reachable('handover', portal, 'Aqua Portal')
		];
		const holdings = documentHoldingsOf(documents, harbour);
		expect(holdings.map((holding) => holding.ownerName)).toEqual(['Quayside', 'Aqua Portal']);
		expect(holdings[1].documents.map((document) => document.id)).toEqual(['guide', 'handover']);
	});

	it('lists nothing when every document is the page’s own', () => {
		expect(documentHoldingsOf([reachable('own', harbour, 'Harbour')], harbour)).toEqual([]);
	});
});

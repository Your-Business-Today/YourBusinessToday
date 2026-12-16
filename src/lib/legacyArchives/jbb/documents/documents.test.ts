import { describe, expect, it } from 'vitest';
import { archivedDocumentOf, documentsInRegisterOrder } from './archivedDocument';
import { archivedRevisionOf } from './archivedRevision';
import { statusBadgesOf } from './documentBadges';
import { documentExtractionOf } from './documentExtraction';
import { folderPathOf, registerSectionsOf } from './documentFolders';
import { documentPagerOf } from './documentPager';

const revision = (id: string, fields: Record<string, string>) => archivedRevisionOf({ DrawingRevisionId: id, DrawingId: 'd', ApprovalStatus: '0', ...fields });
const document = (id: string, fields: Record<string, string>, revisions = [revision(`${id}-r`, { DrawingId: id })]) =>
	archivedDocumentOf({ DrawingId: id, ProjectId: 'p', DrawingCode: '', Title: '', ...fields }, revisions);

describe('the document register archive', () => {
	it('names a document by its title, else its latest file, else its code', () => {
		const byFile = document('a', {}, [revision('old', { DrawingId: 'a', FileName: 'old.pdf', ReceivedAt: '2026-09-01' }), revision('new', { DrawingId: 'a', FileName: 'new.pdf', ReceivedAt: '2026-10-01' })]);
		expect(byFile.name).toBe('new.pdf');
		expect(byFile.isNamedByFile).toBe(true);
		expect(document('b', { Title: 'Plan', DrawingCode: 'A-1' }).name).toBe('Plan');
		expect(document('c', { DrawingCode: 'A-2' }, []).name).toBe('A-2');
		expect(document('e', {}, []).name).toBe('Untitled document');
	});

	it('says the latest approved revision only when one was approved', () => {
		const approved = document('a', { CurrentApprovedRevisionLabel: 'C' }, [revision('r', { DrawingId: 'a', ApprovalStatus: '1' })]);
		const unlabelled = document('b', {}, [revision('r', { DrawingId: 'b', ApprovalStatus: '1' })]);
		const pending = document('c', { CurrentApprovedRevisionLabel: 'C' }, [revision('r', { DrawingId: 'c' }), revision('s', { DrawingId: 'c', ApprovalStatus: '2' })]);
		expect(approved.approvedText).toBe('Rev C');
		expect(statusBadgesOf(approved).map(({ label }) => label)).toEqual(['Approved']);
		expect(unlabelled.approvedText).toBe('Approved');
		expect(pending.approvedText).toBeNull();
		expect(statusBadgesOf(pending).map(({ label }) => label)).toEqual(['1 pending', '1 archived']);
	});

	it('orders coded documents by code before the uncoded by title', () => {
		const ordered = documentsInRegisterOrder([document('x', { Title: 'Beta' }), document('y', { DrawingCode: 'b-2' }), document('z', { DrawingCode: 'A-10' })]);
		expect(ordered.map(({ documentId }) => documentId)).toEqual(['z', 'y', 'x']);
	});

	it('draws every folder depth first and A to Z, then Ungrouped', () => {
		const folders = [
			{ folderId: 's', name: 'Structural', parentId: '' },
			{ folderId: 'p', name: 'Planning', parentId: 'a' },
			{ folderId: 'a', name: 'Architect', parentId: '' }
		];
		const sections = registerSectionsOf(folders, [document('d1', { DrawingFolderId: 'p' }), document('d2', { DrawingFolderId: 'gone' })]);
		expect(sections.map(({ name, depth, subtreeCount }) => [name, depth, subtreeCount])).toEqual([
			['Architect', 0, 1],
			['Planning', 1, 1],
			['Structural', 0, 0],
			['Ungrouped', 0, 1]
		]);
		expect(folderPathOf(folders, 'p')).toBe('Architect / Planning');
	});

	it('pages through the register in its order', () => {
		const documents = [document('a', {}), document('b', {}), document('c', {})];
		const pager = documentPagerOf(documents, 'b');
		expect(pager.positionText).toBe('2 of 3');
		expect(pager.previousHref).toBe(documents[0].href);
		expect(pager.nextHref).toBe(documents[2].href);
	});

	it('reads the latest finished extraction of a revision with its rows', () => {
		const extraction = documentExtractionOf('r', {
			extractions: [
				{ DrawingExtractionId: 'old', DrawingRevisionId: 'r', Status: '2', CompletedAt: '2026-09-01' },
				{ DrawingExtractionId: 'new', DrawingRevisionId: 'r', Status: '2', CompletedAt: '2026-10-01', PageCount: '1' },
				{ DrawingExtractionId: 'failed', DrawingRevisionId: 'r', Status: '3', CompletedAt: '2026-11-01' }
			],
			dimensions: [
				{ DrawingDimensionId: 'small', DrawingExtractionId: 'new', ValueMm: '900' },
				{ DrawingDimensionId: 'large', DrawingExtractionId: 'new', ValueMm: '4200' },
				{ DrawingDimensionId: 'stale', DrawingExtractionId: 'old', ValueMm: '1' }
			],
			callouts: [],
			shapes: [{ DrawingShapeId: 's', DrawingExtractionId: 'new', IsRectangle: 'false', HasCurves: 'true', PointCount: '6' }]
		});
		expect(extraction?.dimensions.map(({ figure }) => figure)).toEqual(['4,200', '900']);
		expect(extraction?.shapes[0].kind).toBe('6-point, curved');
		expect(extraction?.summary).toContain('1 page(s)');
		expect(documentExtractionOf('other', { extractions: [], dimensions: [], callouts: [], shapes: [] })).toBeNull();
	});
});

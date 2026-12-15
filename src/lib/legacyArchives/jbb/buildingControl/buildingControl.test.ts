import { describe, expect, it } from 'vitest';
import { activeCaseOf, archivedBuildingControlCaseOf, caseSublineOf } from './buildingControlCase';
import { archivedBuildingControlFileOf, caseFilesOf, fileSizeTextOf, inspectionFilesOf } from './buildingControlFiles';
import { archivedInspectionOf, filesTextOf, inspectionsInStageOrder } from './buildingControlInspections';

const file = (fields: Record<string, string>) => archivedBuildingControlFileOf({ BuildingControlAttachmentId: 'f', Kind: '0', ...fields });
const inspection = (fields: Record<string, string>) => archivedInspectionOf({ BuildingControlInspectionId: 'i', ProjectId: 'p', Number: '1', Status: '3', ...fields });

describe('the building control archive', () => {
	it('shows the highest numbered case, and none when there is none', () => {
		const cases = ['1', '3', '2'].map((number) => archivedBuildingControlCaseOf({ Number: number, Regime: '0', BodyReference: 'X1' }));
		const active = activeCaseOf(cases);
		expect(active?.reference).toBe('BC-0003');
		expect(caseSublineOf(active!)).toBe('Local authority · Ref X1 · BC-0003');
		expect(activeCaseOf([])).toBeNull();
	});

	it('writes a file size as the portal did', () => {
		expect(fileSizeTextOf('2516582')).toBe('2.4 MB');
		expect(fileSizeTextOf('317952')).toBe('310.5 KB');
		expect(fileSizeTextOf('812')).toBe('812 B');
		expect(fileSizeTextOf('')).toBe('Unknown size');
	});

	it('puts each file on its case or its stage and counts a stage files', () => {
		const files = [file({ BuildingControlCaseId: 'c', Kind: '2' }), file({ BuildingControlInspectionId: 'i' }), file({ BuildingControlInspectionId: 'i', Kind: '3' })];
		expect(caseFilesOf(files, 'c')).toHaveLength(1);
		expect(filesTextOf(inspectionFilesOf(files, 'i'))).toBe('1 photo, 1 doc');
		expect(filesTextOf([])).toBe('—');
	});

	it('lists stages in their display order', () => {
		const ordered = inspectionsInStageOrder([inspection({ Number: '1', DisplayOrder: '2' }), inspection({ Number: '2', DisplayOrder: '1' })]);
		expect(ordered.map(({ reference }) => reference)).toEqual(['BCI-0002', 'BCI-0001']);
		expect(ordered[0].statusName).toBe('Passed');
	});
});

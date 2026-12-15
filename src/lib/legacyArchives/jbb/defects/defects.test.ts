import { describe, expect, it } from 'vitest';
import { archivedDefectOf, defectsInRegisterOrder } from './archivedDefect';
import { defectFactsOf } from './defectFacts';
import { defectRowOf, suppliersOf } from './defectSuppliers';

const defect = (fields: Record<string, string>) => archivedDefectOf({ DefectId: 'd', ProjectId: 'p', Number: '1', Status: '0', ...fields });

describe('the defects archive', () => {
	it('reads a defect as the portal showed it', () => {
		const read = defect({ Number: '12', Status: '3' });
		expect(read.reference).toBe('DEF-0012');
		expect(read.statusName).toBe('Verified');
		expect(read.statusTone).toBe('positive');
	});

	it('lists defects newest raised first', () => {
		const ordered = defectsInRegisterOrder([defect({ Number: '1', RaisedAt: '2026-10-01' }), defect({ Number: '2', RaisedAt: '2026-10-05' })]);
		expect(ordered.map(({ reference }) => reference)).toEqual(['DEF-0002', 'DEF-0001']);
	});

	it('names the supplier and when it was sent, or says it was not', () => {
		const suppliers = suppliersOf([{ SubcontractorId: 's', CompanyName: 'Tiling Ltd' }]);
		const sent = defectRowOf(defect({ SubcontractorId: 's', SentToSupplierAt: '2026-10-03T09:00:00' }), suppliers);
		expect(sent.supplierName).toBe('Tiling Ltd');
		expect(sent.sentText).not.toBe('Not sent');
		const unsent = defectRowOf(defect({}), suppliers);
		expect(unsent.supplierName).toBe('Not assigned');
		expect(unsent.sentText).toBe('Not sent');
	});

	it('shows Resolved only once the defect was resolved', () => {
		const labelsOf = (read: ReturnType<typeof defect>) => defectFactsOf(read, null).map(({ label }) => label);
		expect(labelsOf(defect({}))).not.toContain('Resolved');
		expect(labelsOf(defect({ ResolvedAt: '2026-10-09' }))).toContain('Resolved');
	});
});

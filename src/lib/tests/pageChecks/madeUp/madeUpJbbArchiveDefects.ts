import { jbbArchiveHoldingOf } from './madeUpJbbArchiveExport';
import { alderRowId, projectTables } from './madeUpJbbArchiveProjects';
import type { MadeUpData } from '../standIn/madeUpData';

const keptDate = (day: string) => `${day}T09:00:00.0000000+00:00`;

/** The made-up defect the defects page links to. */
export const madeUpDefectId = 'mu-defect-1';

const madeUpDefect = (defectId: string, number: string, more: Record<string, string>) => ({
	DefectId: defectId,
	ProjectId: alderRowId,
	Number: number,
	Description: '',
	Location: '',
	AssignedToEmail: '',
	Status: '0',
	RaisedAt: keptDate('2026-10-02'),
	ResolvedAt: '',
	SubcontractorId: '',
	SentToSupplierAt: '',
	SentToSupplierByEmail: '',
	ProgressUpdateId: '',
	RaisedByEmail: 'site@made-up.example',
	...more
});

const defectTables = {
	Defects: [
		madeUpDefect(madeUpDefectId, '1', {
			Description: 'Made-up cracked tile by the back door.',
			Location: 'Made-up kitchen',
			SubcontractorId: 'mu-company-tiler',
			SentToSupplierAt: keptDate('2026-10-03'),
			SentToSupplierByEmail: 'office@made-up.example'
		}),
		madeUpDefect('mu-defect-2', '2', {
			Description: 'Made-up sticking door.',
			Location: 'Made-up landing',
			Status: '3',
			RaisedAt: keptDate('2026-10-04'),
			ResolvedAt: keptDate('2026-10-09')
		})
	],
	Subcontractors: [
		{ SubcontractorId: 'mu-company-tiler', CompanyName: 'Made-up Tiling Ltd', ContactName: 'Made-up tiler', ContactEmail: 'tiler@made-up.example' }
	]
};

/** The archive's project keeping a made-up export with two defects, one sent to its supplier. */
export function jbbArchiveDefectsHolding(): MadeUpData {
	return jbbArchiveHoldingOf({ ...projectTables, ...defectTables });
}
